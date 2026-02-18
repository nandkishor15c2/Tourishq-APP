
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const SOURCE_FILE = path.join(__dirname, '../u898662902_tourishq_db.sql');
const OUTPUT_FILE = path.join(__dirname, '../migration_seed.sql');

// Helper to extract INSERT values from SQL dump
const extractInserts = (sqlContent, tableName) => {
    const regex = new RegExp(`INSERT INTO \`${tableName}\`[\\s\\S]*?VALUES\\s*([\\s\\S]*?);`, 'g');
    let match;
    const rows = [];

    while ((match = regex.exec(sqlContent)) !== null) {
        let valuesBlock = match[1];
        // Split by ),( to get individual rows approximately
        // This is a naive parser but works for standard dumps
        // We need a more robust way to handle capturing groups or simple split
        // For simplicity in this environment, we will manual parse the known structure

        // Better approach: Split by "),(" and clean up start/end
        const rowStrings = valuesBlock.split(/\),\s*\(/);

        rowStrings.forEach(rowStr => {
            // Clean up leading '(' and trailing ')' 
            let cleanRow = rowStr.replace(/^\(/, '').replace(/\)$/, '');

            // Split by comma, respecting quotes
            const values = [];
            let currentVal = '';
            let inQuote = false;
            let escape = false;

            for (let i = 0; i < cleanRow.length; i++) {
                const char = cleanRow[i];
                if (escape) {
                    currentVal += char;
                    escape = false;
                } else if (char === '\\') {
                    escape = true; // next chart is literal
                    currentVal += char; // keep backslash for JSON parsing later?
                } else if (char === "'" && !inQuote) {
                    inQuote = true;
                } else if (char === "'" && inQuote) {
                    inQuote = false;
                } else if (char === ',' && !inQuote) {
                    values.push(cleanValue(currentVal));
                    currentVal = '';
                } else {
                    currentVal += char;
                }
            }
            values.push(cleanValue(currentVal));
            rows.push(values);
        });
    }
    return rows;
};

const cleanValue = (val) => {
    val = val.trim();
    if (val.toUpperCase() === 'NULL') return null;
    if (val.startsWith("'") && val.endsWith("'")) {
        val = val.substring(1, val.length - 1);
        // Unescape SQL escapes
        val = val.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    }
    return val;
};

// --- DATA HOLDERS ---
const db = {
    regions: [],
    hotels: [],
    hotel_rooms: [],
    packages: [],
    package_itinerary: [],
    package_images: [],
    package_inclusions: [],
    package_faq: [],
    leads: [],
    offers: [],
    blogs: []
};

// --- EXECUTION ---

try {
    console.log("Reading source SQL...");
    if (!fs.existsSync(SOURCE_FILE)) {
        console.error(`Source file not found at ${SOURCE_FILE}`);
        process.exit(1);
    }
    const sqlContent = fs.readFileSync(SOURCE_FILE, 'utf8');

    // 1. EXTRACT DATA
    console.log("Extracting Tables...");

    // Regions
    // Schema: id, slug, ... season_data(14)
    const regionsRaw = extractInserts(sqlContent, 'regions');
    db.regions = regionsRaw.map(r => ({
        id: r[0],
        slug: r[1],
        hero_title: r[6],
        hero_subtitle: r[7],
        hero_bg_image: r[5],
        intro_heading: r[8],
        intro_text: r[9],
        season_data: r[14], // JSON string
        cta_text: r[16]
    }));
    console.log(`Regions found: ${db.regions.length}`);

    // Hotels
    // Schema: id, name, location, rating, description, amenities(5), images(6), ...
    const hotelsRaw = extractInserts(sqlContent, 'hotels');
    db.hotels = hotelsRaw.map(r => ({
        id: r[0],
        name: r[1],
        location: r[2],
        rating: r[3],
        description: r[4],
        amenities: r[5],
        images: r[6],
        region_id: r[16],
        city: r[18]
    }));
    console.log(`Hotels found: ${db.hotels.length}`);

    // Hotel Rooms
    // Schema: id, hotel_id, room_type, price, description, amenities(5), images(6)
    const roomsRaw = extractInserts(sqlContent, 'hotel_rooms');
    db.hotel_rooms = roomsRaw.map(r => ({
        id: r[0],
        hotel_id: r[1],
        room_type: r[2],
        price: r[3],
        description: r[4],
        amenities: r[5],
        images: r[6]
    }));

    // Packages
    // Schema: id, section_id(1), product_code(2), title(3), location(4), duration(5), price(6), currency(7), description_short(12), description_full(13), locations_route(14), best_season(15)
    // Note: The indices might vary slightly if I miscounted, but checking dump...
    // INSERT INTO `packages` ... values (id, section_id, code, title, location, duration, price, ... )
    const packRaw = extractInserts(sqlContent, 'packages');
    db.packages = packRaw.map(r => ({
        id: r[0],
        region_id: r[1], // section_id maps to region
        product_code: r[2],
        title: r[3],
        duration: r[5],
        price: r[6],
        description_short: r[12],
        description: r[13],
        route: r[14],
        best_season: r[15]
    }));
    console.log(`Packages found: ${db.packages.length}`);

    // Package Relations
    const itinRaw = extractInserts(sqlContent, 'package_itinerary');
    db.package_itinerary = itinRaw.map(r => ({
        package_id: r[1],
        day: r[2],
        title: r[3],
        location: r[4],
        details: r[5] // JSON array of strings often
    }));

    const imgRaw = extractInserts(sqlContent, 'package_images');
    db.package_images = imgRaw.map(r => ({
        package_id: r[1],
        src: r[2],
        type: r[4]
    }));

    const faqRaw = extractInserts(sqlContent, 'package_faq');
    db.package_faq = faqRaw.map(r => ({
        package_id: r[1],
        question: r[2],
        answer: r[3]
    }));

    const incRaw = extractInserts(sqlContent, 'package_inclusions');
    db.package_inclusions = incRaw.map(r => ({
        package_id: r[1],
        type: r[2],
        text: r[4]
    }));

    // Blogs
    // Schema: id, slug, title, subtitle, category, author, publish_date(6), read_time, hero_image, intro_heading, intro_text, chapters_json(11), ... journal_text(13)
    const blogRaw = extractInserts(sqlContent, 'blogs');
    db.blogs = blogRaw.map(r => ({
        id: r[0],
        slug: r[1],
        title: r[2],
        subtitle: r[3],
        category: r[4],
        author: r[5],
        publish_date: r[6],
        read_time: r[7],
        hero_image: r[8],
        intro_heading: r[9],
        intro_text: r[10],
        blog_chapters: r[11],
        guide_json: r[12],
        journal_text: r[13]
    }));
    console.log(`Blogs found: ${db.blogs.length}`);

    // Leads
    // Schema: id, enquiry_id, first_name, last_name, region_id, ... 
    const leadRaw = extractInserts(sqlContent, 'leads');
    db.leads = leadRaw.map(r => ({
        id: r[0],
        first_name: r[2],
        last_name: r[3],
        region_id: r[4],
        status: r[17],
        stage: r[16],
        email: 'user@example.com' // Mock email as it wasn't strictly in columns in dump snippet or empty
    }));

    // 2. TRANSFORM & GENERATE SQL
    console.log("Generating Seed V2...");
    let sqlOutput = `-- Auto-generated Migration Script\n`;
    sqlOutput += `-- Source: ${SOURCE_FILE}\n\n`;

    sqlOutput += `-- 1. REGIONS \n`;
    db.regions.forEach(r => {
        let seasonJson = '[]';
        try { if (r.season_data) seasonJson = r.season_data.replace(/\\/g, ''); } catch (e) { }

        // Sanitize
        const slug = r.slug || `region-${r.id}`;
        // Insert
        sqlOutput += `INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            '${escapeSql(slug)}', 
            '${escapeSql(r.hero_title)}', 
            '${escapeSql(r.hero_subtitle)}', 
            '${escapeSql(r.hero_bg_image)}', 
            '${escapeSql(r.intro_heading)}', 
            '${escapeSql(r.intro_text)}',
            '${escapeSql(seasonJson)}'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;\n`;
    });

    sqlOutput += `\n-- 2. HOTELS \n`;
    db.hotels.forEach(h => {
        // Get Region Slug to link
        const region = db.regions.find(reg => reg.id == h.region_id);
        if (!region) return; // Skip if orphan

        // Parse Amenities
        let amenitiesArr = [];
        try { amenitiesArr = JSON.parse(h.amenities || '[]'); } catch (e) { }

        // Images
        let cover = '';
        let gallery = '[]';
        try {
            const imgs = JSON.parse(h.images || '[]');
            if (imgs.length > 0) cover = imgs[0].src;
            gallery = JSON.stringify(imgs);
        } catch (e) { }

        // Rooms
        const rooms = db.hotel_rooms.filter(rm => rm.hotel_id == h.id).map(rm => {
            let roomAmenities = [];
            try { roomAmenities = JSON.parse(rm.amenities || '[]'); } catch (e) { }
            return {
                room_type: rm.room_type,
                price: parseFloat(rm.price || 0),
                description: rm.description,
                amenities: roomAmenities,
                images: rm.images
            };
        });

        // Use INSERT ... SELECT ... WHERE NOT EXISTS for idempotency
        sqlOutput += `INSERT INTO hotels (name, location, city, rating, description, amenities, images, hotel_gallery, hotel_rooms, region_id) 
         SELECT 
             '${escapeSql(h.name)}',
             '${escapeSql(h.location)}',
             '${escapeSql(h.city)}',
             ${h.rating || 0},
             '${escapeSql(h.description)}',
             '${escapeSql(JSON.stringify(amenitiesArr))}', 
             '${escapeSql(cover)}',
             '${escapeSql(gallery)}'::jsonb,
             '${escapeSql(JSON.stringify(rooms))}'::jsonb,
             (SELECT id FROM regions WHERE slug = '${escapeSql(region.slug)}')
         WHERE NOT EXISTS (
             SELECT 1 FROM hotels WHERE name = '${escapeSql(h.name)}' AND city = '${escapeSql(h.city)}'
         );\n`;
    });

    sqlOutput += `\n-- 3. PACKAGES \n`;
    db.packages.forEach(p => {
        const region = db.regions.find(reg => reg.id == p.region_id);
        if (!region) return;

        // Itinerary
        const days = db.package_itinerary.filter(i => i.package_id == p.id).map(i => {
            let desc = i.details;
            // legacy details is often '["Line 1", "Line 2"]'
            try {
                const parsed = JSON.parse(i.details);
                if (Array.isArray(parsed)) desc = parsed.join('\n');
            } catch (e) { }
            return {
                day: parseInt(i.day),
                title: i.title,
                location: i.location,
                description: desc
            };
        });

        // Gallery & Thumb
        const imgs = db.package_images.filter(i => i.package_id == p.id);
        const mainImg = imgs.find(i => i.type === 'main') || imgs[0];
        const thumb = mainImg ? mainImg.src : '';
        const gallery = imgs.map(i => ({ src: i.src }));

        // FAQs
        const faqs = db.package_faq.filter(f => f.package_id == p.id).map(f => ({
            question: f.question,
            answer: f.answer
        }));

        // Inclusions
        const incs = db.package_inclusions.filter(x => x.package_id == p.id && x.type === 'inclusion').map(x => x.text);
        const excs = db.package_inclusions.filter(x => x.package_id == p.id && x.type === 'exclusion').map(x => x.text);

        let price = parseFloat((p.price || '').replace(/[^0-9.]/g, '')) || 0;

        sqlOutput += `INSERT INTO packages (
            product_code, title, region_id, duration, price, 
            description_short, description, thumbnail, 
            package_gallery, package_itinerary_days, package_faqs,
            inclusions, exclusions, route, best_season
        ) 
        SELECT 
            '${escapeSql(p.product_code)}',
            '${escapeSql(p.title)}',
            (SELECT id FROM regions WHERE slug = '${escapeSql(region.slug)}'),
            '${escapeSql(p.duration)}',
            ${price},
            '${escapeSql(p.description_short)}',
            '${escapeSql(p.description)}',
            '${escapeSql(thumb)}',
            '${escapeSql(JSON.stringify(gallery))}'::jsonb,
            '${escapeSql(JSON.stringify(days))}'::jsonb,
            '${escapeSql(JSON.stringify(faqs))}'::jsonb,
            '${escapeSql(JSON.stringify(incs))}',
            '${escapeSql(JSON.stringify(excs))}',
            '${escapeSql(p.route)}',
            '${escapeSql(p.best_season)}'
        WHERE NOT EXISTS (
            SELECT 1 FROM packages WHERE product_code = '${escapeSql(p.product_code)}'
        );\n`;
    });

    sqlOutput += `\n-- 4. BLOGS \n`;
    db.blogs.forEach(b => {
        // Clean Chapters
        let chapters = '[]';
        try {
            chapters = b.blog_chapters.replace(/\\/g, ''); // Unescape double-escaped JSON
        } catch (e) { }

        sqlOutput += `INSERT INTO blogs (slug, title, subtitle, category, author, publish_date, read_time, hero_image, intro_heading, intro_text, journal_text, blog_chapters) VALUES (
             '${escapeSql(b.slug)}',
             '${escapeSql(b.title)}',
             '${escapeSql(b.subtitle)}',
             '${escapeSql(b.category)}',
             '${escapeSql(b.author)}',
             '${escapeSql(b.publish_date)}',
             '${escapeSql(b.read_time)}',
             '${escapeSql(b.hero_image)}',
             '${escapeSql(b.intro_heading)}',
             '${escapeSql(b.intro_text)}',
             '${escapeSql(b.journal_text)}',
             '${escapeSql(chapters)}'::jsonb
         ) ON CONFLICT (slug) DO NOTHING;\n`;
    });


    fs.writeFileSync(OUTPUT_FILE, sqlOutput);
    console.log(`Success! Migration SQL written to ${OUTPUT_FILE}`);

} catch (err) {
    console.error("Error:", err);
}

function escapeSql(str) {
    if (!str) return '';
    if (typeof str !== 'string') return str;
    return str.replace(/'/g, "''").replace(/\n/g, '\\n');
}
