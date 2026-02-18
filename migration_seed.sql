-- Auto-generated Migration Script
-- Source: /Users/nandkishorsinghshekhawat/Downloads/tourishq-backend (10)/u898662902_tourishq_db.sql

-- 1. REGIONS 
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'himachal', 
            'Himachal Hymn Hills', 
            'Unveiling the Majestic Landscapes and Timeless Charm of Himachal Hills', 
            'images/hero_692eaebbb60b5.jpg', 
            'Mystic Himalayas: Exploring the Hidden Charms of Himachal Pradesh', 
            'Discover the enchanting beauty of Himachal Pradesh, where snow-capped Himalayas, lush valleys, and serene hill stations like Shimla and Manali create the perfect escape for nature lovers and adventure seekers. Explore Himachal tourism gems, from trekking and camping to spiritual retreats and local Himachali culture, for an unforgettable mountain getaway.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'kashmir', 
            'Whispers of Kashmir', 
            'Echoes from the Valleys of Time', 
            'images/hero_692df44608b4f.jpg', 
            'Mystical Kashmir: Unveiling the Crown of the Himalayas', 
            'Discover the enchanting beauty of Kashmir, where snow-capped Himalayas, emerald valleys, and crystal-clear lakes create the ultimate paradise for nature lovers and adventure seekers. Explore Kashmir tourism, Srinagar houseboats, Gulmarg skiing, and Pahalgam trekking for an unforgettable travel experience in Incredible India.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'rajasthan', 
            'Rajasthan Dreamscape Odyssey', 
            'Exploring the Enchanting Landscapes and Timeless Heritage of Rajasthan', 
            'images/hero_692edde9aaa66.jpg', 
            'Exploring the Vibrant Culture and Heritage of Rajasthan', 
            'Discover the vibrant culture and majestic forts of Rajasthan, India’s royal desert state. Explore Rajasthan tourism for unforgettable heritage, palaces, and colorful festivals.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'kerala', 
            'Emerald Kerala Dreams', 
            'Exploring the Timeless Beauty of God’s Own Country', 
            'images/hero_692ec5d5e2bd3.jpg', 
            'Discover Kerala: God’s Own Country of Backwaters, Hills & Heritage', 
            'Kerala, God’s Own Country, beckons with serene backwaters, lush tea plantations, and pristine beaches that make it a top travel destination in India. Discover Kerala tourism at its best with authentic Ayurveda retreats, vibrant festivals, and rich culture perfect for nature lovers and family vacations.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'northeast', 
            'Whispers of Northeast', 
            'Unveiling the Mystical Charms of India’s Northeast', 
            'images/hero_692ec961496db.jpg', 
            'Discover the Vibrant Charm of the Northeast', 
            'Discover the vibrant charm of the Northeast region, where historic cities, coastal escapes, and four-season beauty come together for unforgettable travel experiences. Plan your next Northeast getaway with top destinations, family-friendly attractions, and scenic road trips perfect for nature lovers and culture seekers alike.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'spiti', 
            'Mystic Spiti Reverie', 
            'Exploring the Enchanting Valleys and Ancient Monasteries of the Himalayas', 
            'images/hero_692ed1eb2445c.jpg', 
            'Mystical Spiti: Exploring the Hidden Himalayan Desert Valley', 
            'Explore the mystical landscapes of Spiti Valley, a high-altitude cold desert in Himachal Pradesh, famed for its ancient monasteries, crystal-clear skies, and raw Himalayan beauty. Perfect for offbeat travel lovers, Spiti offers unforgettable road trips, trekking, and culture-rich village stays in one of India’s most stunning mountain regions.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'ladakh', 
            'Whispers Of Ladakh', 
            'Whispers of Ladakh: Exploring the Enchanting Landscapes and Timeless Traditions', 
            'images/hero_692ed1f2c5bad.jpg', 
            'Discover Ladakh', 
            'Discover Ladakh, the breathtaking Himalayan region of India known for its high-altitude deserts, crystal-clear lakes, and ancient Buddhist monasteries. Plan your Ladakh tour to explore Leh, Nubra Valley, Pangong Lake, and the best adventure travel experiences in this stunning region.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'uttarakhand', 
            'Whispering Uttarakhand Retreat', 
            'Discovering Serenity in the Sacred Valleys of Uttarakhand', 
            'images/hero_692ed1f3c17df.jpg', 
            'Discover Uttarakhand: Land of Gods, Peaks & Pristine Valleys', 
            'Discover Uttarakhand, the “Devbhoomi” of India, where snow-clad Himalayas, sacred rivers, and serene hill stations like Nainital and Mussoorie create the perfect escape. Explore trekking in Kedarnath, wildlife safaris in Jim Corbett, and spiritual journeys to Rishikesh and Haridwar for an unforgettable Uttarakhand travel experience.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'bali', 
            'Enchanted Bali Escapes', 
            'Enchanted Bali Escapes: Discovering Tropical Serenity and Island Magic', 
            'images/hero_692ed1f5e984c.jpg', 
            'Enchanting Escapes in Bali: Beaches, Temples, and Tropical Bliss', 
            'Discover the enchanting region of Bali, where lush rice terraces, sacred temples, and golden beaches create the perfect tropical escape. Explore Bali’s vibrant culture, world-class surf, and luxury resorts—ideal for Bali travel, Bali holidays, and Bali honeymoon adventures.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'thailand', 
            'Eternal Thailand Dreams', 
            'Eternal Thailand Dreams: Exploring the Enchanting Landscapes and Timeless Traditions of the Kingdom', 
            'images/hero_692ed1f730ba7.jpg', 
            'Discover Thailand: Temples, Islands, and Timeless Traditions', 
            'Discover the vibrant beauty of Thailand, where pristine beaches, ancient temples, and rich culture create the ultimate Southeast Asia travel experience. Plan your Thailand vacation today and explore top destinations like Bangkok, Phuket, and Chiang Mai for unforgettable adventures.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'singapore', 
            'Serenade of Singapore', 
            'Serenade of Singapore: Exploring the City-State’s Rich Culture, Iconic Landmarks, and Modern Marvels', 
            'images/hero_692ed48f4a0d1.jpg', 
            'Discover the Best of Singapore: Travel, Food & Lifestyle Guide', 
            'Discover the vibrant fusion of tradition and innovation in Singapore, Southeast Asia’s premier travel and business hub. Explore world-class attractions, diverse food culture, and dynamic cityscapes that make Singapore a top destination for tourism, investment, and regional growth.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'europe', 
            'Whispers of Europe', 
            'Unveiling the Hidden Stories and Timeless Charm of Europe', 
            'images/hero_692ed6f777785.jpg', 
            'Expanding Our European Presence: Updates and Insights', 
            'Discover the rich tapestry of Europe, where centuries-old history meets cutting-edge innovation across iconic cities and hidden gems alike. Explore Europe’s diverse cultures, cuisines, and landscapes—from sun-soaked Mediterranean coasts to majestic Alpine peaks—for your next unforgettable travel adventure.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'vietnam', 
            'Emerald Vietnam Reverie', 
            'Journey Through Timeless Landscapes and Culture', 
            'images/hero_692ed8699e213.jpg', 
            'Discover the Magic of Vietnam', 
            'From lush highlands to coastal paradises, discover the vibrant beauty of Vietnam, from the emerald rice terraces of Sapa to the lantern-lit streets of Hoi An, where ancient culture meets modern charm. Explore top Vietnam travel destinations, local street food, and hidden gems for an unforgettable Southeast Asia adventure.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'japan', 
            'Whispers Of Japan', 
            'Whispers Of Japan: Unveiling the Timeless Traditions and Tranquil Beauty of the Land of the Rising Sun', 
            'images/hero_692ed5d4c8f0a.jpg', 
            'Discover Japan: Timeless Traditions, Modern Wonders', 
            'Discover the enchanting blend of ancient traditions and cutting-edge innovation in Japan, from serene Kyoto temples to neon-lit Tokyo streets. Plan your next Japan travel adventure to explore cherry blossoms, sushi, bullet trains, and cultural experiences that make Japan tourism truly unforgettable.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'australia', 
            'Southern Sun Reverie', 
            'Southern Sun Reverie: A Journey Through Golden Horizons and Coastal Dreams', 
            'images/hero_692eda218b582.jpg', 
            'Exploring Australia: Top Attractions, Hidden Gems, and Travel Tips', 
            'Discover the vibrant landscapes, unique wildlife, and rich Indigenous culture that make Australia a must‑visit destination. From the Great Barrier Reef to Uluru, explore Australia travel tips, top attractions, and hidden gems for your next Australian adventure.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'maldives', 
            'Azure Atoll Dreams', 
            'Exploring the Hidden Paradise of Turquoise Lagoons and Coral Wonders', 
            'images/hero_692ed94f06a9d.jpg', 
            'Tropical Escapes: Discover the Magic of the Maldives', 
            'Discover the Maldives, a tropical paradise of crystal-clear waters, white-sand beaches, and overwater villas perfect for luxury escapes and romantic honeymoons. Plan your dream Maldives holiday with top island resorts, world-class diving, and unforgettable sunset cruises in the Indian Ocean.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'austria', 
            'Whispers of Austria', 
            'Unveiling the Timeless Charm and Alpine Heritage of Austria', 
            'images/hero_692edc2d14838.jpg', 
            'Discover Austria: Alpine Adventures, Imperial Heritage & Hidden Gems', 
            'Discover the timeless charm of Austria, where imperial cities like Vienna and Salzburg meet snow-capped Alps, crystal-clear lakes, and storybook villages. Plan your next European escape to Austria for unforgettable culture, skiing, music, and culinary delights—perfect for luxury travel, family holidays, and adventure tourism.',
            '[]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;
INSERT INTO regions (slug, hero_title, hero_subtitle, hero_bg_image, intro_heading, intro_text, region_seasonal_data) VALUES (
            'dubai', 
            'Desert Dreams Dubai', 
            'Desert Dreams Dubai: Exploring the Vibrant City of Gold', 
            'images/hero_695a6509d4c84.jpg', 
            'Luxury Real Estate and Lifestyle Trends in Dubai', 
            'Discover dazzling Dubai, where futuristic skyscrapers meet golden deserts and pristine beaches—offering luxury, adventure, and culture in one iconic destination. Plan your next Middle East escape to Dubai and explore world-class shopping, luxury hotels, desert safaris, and unforgettable skyline views.',
            '[{"month":"January","crowd":"Low","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"February","crowd":"Low","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"March","crowd":"Low","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"April","crowd":"Low","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"May","crowd":"Low","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"June","crowd":"Low","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"July","crowd":"Medium","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"August","crowd":"High","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"September","crowd":"High","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"October","crowd":"High","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"November","crowd":"High","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"},{"month":"December","crowd":"High","weather":"This is the average Temp","temp":"20°","avail":"Open","rec":"This is the average cost"}]'::jsonb
        ) ON CONFLICT (slug) DO NOTHING;

-- 2. HOTELS 
INSERT INTO hotels (name, location, city, rating, description, amenities, images, hotel_gallery, hotel_rooms, region_id) 
         SELECT 
             'Om Ladakh',
             'Ladakh',
             'Leh',
             5.0,
             'Hotel In Leh',
             '[]', 
             '',
             '[]'::jsonb,
             '[{"room_type":"Deluxe Room","price":5000,"description":"Mountain View","amenities":[],"images":"[{\\\"src\\\":\\\"images\\\\/img_69778988ba3d2_21.webp\\\",\\\"alt\\\":\\\"\\\",\\\"type\\\":\\\"gallery\\\"},{\\\"src\\\":\\\"images\\\\/img_697789974d94d_luckey-rajaora-h9ExyJFrMcU-unsplash.webp\\\",\\\"alt\\\":\\\"\\\",\\\"type\\\":\\\"gallery\\\"}]"}]'::jsonb,
             (SELECT id FROM regions WHERE slug = 'ladakh')
         WHERE NOT EXISTS (
             SELECT 1 FROM hotels WHERE name = 'Om Ladakh' AND city = 'Leh'
         );
INSERT INTO hotels (name, location, city, rating, description, amenities, images, hotel_gallery, hotel_rooms, region_id) 
         SELECT 
             'Jaipur Inn',
             'Jaipur, India',
             'Jaipur',
             4.3,
             '',
             '[]', 
             '',
             '[]'::jsonb,
             '[]'::jsonb,
             (SELECT id FROM regions WHERE slug = 'rajasthan')
         WHERE NOT EXISTS (
             SELECT 1 FROM hotels WHERE name = 'Jaipur Inn' AND city = 'Jaipur'
         );
INSERT INTO hotels (name, location, city, rating, description, amenities, images, hotel_gallery, hotel_rooms, region_id) 
         SELECT 
             'Rambagh Palace, Jaipur',
             'Jaipur, India',
             'Jaipur',
             4.7,
             '',
             '[]', 
             '',
             '[]'::jsonb,
             '[]'::jsonb,
             (SELECT id FROM regions WHERE slug = 'rajasthan')
         WHERE NOT EXISTS (
             SELECT 1 FROM hotels WHERE name = 'Rambagh Palace, Jaipur' AND city = 'Jaipur'
         );

-- 3. PACKAGES 
INSERT INTO packages (
            product_code, title, region_id, duration, price, 
            description_short, description, thumbnail, 
            package_gallery, package_itinerary_days, package_faqs,
            inclusions, exclusions, route, best_season
        ) 
        SELECT 
            'tpdkas78c0g',
            'Romantic Kashmir Honeymoon',
            (SELECT id FROM regions WHERE slug = 'rajasthan'),
            '7 Days / 6 Nights',
            25000,
            'A romantic 7-day honeymoon getaway to the paradise on Earth, Kashmir.',
            'Create unforgettable memories with your beloved on this 7-day honeymoon tour of Kashmir. Experience the charm of Srinagar\''s Dal Lake, the golden meadows of Sonmarg, and the snow-capped peaks of Gulmarg. This package is specially curated for a romantic and hassle-free experience.',
            'images/pkg_692ef13322560.jpg',
            '[{"src":"images/pkg_692ef13322560.jpg"},{"src":"images/pkg_692ef134526fc.jpg"}]'::jsonb,
            '[{"day":1,"title":"Arrival in Srinagar","location":"Srinagar","description":"[\\\"- Arrive at Srinagar Airport and transfer to your houseboat.\\\",\\\"- In the evening, enjoy a romantic Shikara ride on Dal Lake.\\\",\\\"- Overnight stay at the houseboat.\\\"]"},{"day":2,"title":"Srinagar Local Sightseeing","location":"Srinagar","description":"[\\\"- After breakfast, visit the famous Mughal Gardens: Nishat Bagh and Shalimar Bagh.\\\",\\\"- Explore the old city and visit the Shankaracharya Temple.\\\",\\\"- Evening at leisure for shopping or personal activities.\\\"]"},{"day":3,"title":"Excursion to Sonmarg","location":"Sonmarg","description":"[\\\"- After breakfast, proceed for a full-day excursion to Sonmarg.\\\",\\\"- Visit the Thajiwas Glacier (on a pony or by foot).\\\",\\\"- Enjoy the scenic beauty of the \\''Meadow of Gold\\''.\\\",\\\"- Return to Srinagar in the evening.\\\"]"},{"day":4,"title":"Srinagar to Gulmarg","location":"Gulmarg","description":"[\\\"- After breakfast, drive to Gulmarg.\\\",\\\"- Check-in to your hotel and relax.\\\",\\\"- Enjoy a leisurely walk in the \\''Meadow of Flowers\\''.\\\"]"},{"day":5,"title":"Gulmarg Sightseeing","location":"Gulmarg","description":"[\\\"- After breakfast, enjoy the famous Gondola ride (Phase 1).\\\",\\\"- Indulge in activities like horse riding or a romantic walk.\\\",\\\"- Overnight stay in Gulmarg.\\\"]"},{"day":6,"title":"Gulmarg to Srinagar","location":"Srinagar","description":"[\\\"- After breakfast, drive back to Srinagar.\\\",\\\"- Check-in to your hotel.\\\",\\\"- Rest of the day is free for leisure or shopping.\\\"]"},{"day":7,"title":"Departure from Srinagar","location":"Srinagar","description":"[\\\"- After breakfast, you will be dropped at the Srinagar Airport for your departure.\\\"]"}]'::jsonb,
            '[{"question":"Is Kashmir safe for honeymoon couples?","answer":"Yes, Kashmir is a popular and safe destination for honeymooners. The locals are warm and welcoming. However, it is always advisable to check the current situation before traveling."}]'::jsonb,
            '["Accommodation for 6 Nights","Meals as per the itinerary (Breakfast and Dinner)","All transfers and sightseeing in a private vehicle","Pick Up and Drop from Srinagar Airport","Shikara ride on Dal Lake","All toll tax, parking, and fuel charges"]',
            '["Airfare or train fare","Gondola ride tickets","Pony ride charges","Monument and museum entrance fees","Any kind of personal expenses, such as tips or laundry","Anything not specifically mentioned in the inclusions"]',
            'Srinagar > Sonmarg > Gulmarg > Srinagar',
            'March - October'
        WHERE NOT EXISTS (
            SELECT 1 FROM packages WHERE product_code = 'tpdkas78c0g'
        );
INSERT INTO packages (
            product_code, title, region_id, duration, price, 
            description_short, description, thumbnail, 
            package_gallery, package_itinerary_days, package_faqs,
            inclusions, exclusions, route, best_season
        ) 
        SELECT 
            'tpdkas5lbbm',
            'Kashmir Adventure Getaway',
            (SELECT id FROM regions WHERE slug = 'rajasthan'),
            '5 Days / 4 Nights',
            20000,
            'A thrilling 5-day adventure in the heart of Kashmir, exploring the beautiful landscapes of Srinagar and Gulmarg.',
            'Embark on an unforgettable journey to the \''Paradise on Earth\''. This 5-day tour is a perfect blend of adventure and leisure, taking you through the serene Dal Lake in Srinagar and the adventurous slopes of Gulmarg. Experience the thrill of a Gondola ride, the charm of a Shikara ride, and the beauty of Mughal gardens.',
            'images/pkg_692ef25288227.jpg',
            '[{"src":"images/pkg_692ef25288227.jpg"},{"src":"images/pkg_692ef2544d8d2.jpg"}]'::jsonb,
            '[{"day":1,"title":"Arrival in Srinagar","location":"Srinagar","description":"[\\\"- Arrive at Srinagar Airport and transfer to your hotel\\\\/houseboat.\\\",\\\"- In the evening, enjoy a relaxing Shikara ride on the iconic Dal Lake.\\\",\\\"- Witness the beautiful sunset over the Zabarwan Mountains.\\\",\\\"- Overnight stay in Srinagar.\\\"]"},{"day":2,"title":"Srinagar Local Sightseeing","location":"Srinagar","description":"[\\\"- After breakfast, visit the famous Mughal Gardens: Nishat Bagh and Shalimar Bagh.\\\",\\\"- Explore the old city and visit the Shankaracharya Temple.\\\",\\\"- In the evening, you can explore the local markets for some souvenir shopping.\\\",\\\"- Overnight stay in Srinagar.\\\"]"},{"day":3,"title":"Excursion to Gulmarg","location":"Gulmarg","description":"[\\\"- After breakfast, drive to Gulmarg, the \\''Meadow of Flowers\\''.\\\",\\\"- Enjoy the scenic drive which takes around 2 hours.\\\",\\\"- Take the famous Gondola ride (Phase 1 & 2) for panoramic views of the snow-capped mountains.\\\",\\\"- Indulge in adventure activities like skiing, snowboarding, or a pony ride.\\\",\\\"- Return to Srinagar in the evening for an overnight stay.\\\"]"},{"day":4,"title":"Day at Leisure in Srinagar","location":"Srinagar","description":"[\\\"- Today is at your leisure to explore Srinagar on your own.\\\",\\\"- You can opt for a visit to the Dachigam National Park.\\\",\\\"- Alternatively, you can relax and enjoy the serene beauty of Dal Lake.\\\",\\\"- Overnight stay in Srinagar.\\\"]"},{"day":5,"title":"Departure from Srinagar","location":"Srinagar","description":"[\\\"- After breakfast, check out from the hotel\\\\/houseboat.\\\",\\\"- You will be transferred to Srinagar Airport for your onward journey.\\\",\\\"- Depart with beautiful memories of your Kashmir adventure.\\\"]"}]'::jsonb,
            '[{"question":"Is the Gondola ride safe?","answer":"Yes, the Gulmarg Gondola is one of the highest and safest cable cars in the world, offering breathtaking views of the Himalayas."}]'::jsonb,
            '["Accommodation for 4 Nights in Srinagar","Daily breakfast and dinner","All transfers and sightseeing in a private vehicle","Pick Up and Drop from Srinagar Airport","Experienced driver","All toll tax, parking, and fuel charges","Shikara ride on Dal Lake"]',
            '["Airfare or train fare","Gondola ride fees in Gulmarg","Monument and museum entrance fees","Any kind of personal expenses, such as tips or laundry","Anything not specifically mentioned in the inclusions"]',
            'Srinagar > Gulmarg > Srinagar',
            'March - October'
        WHERE NOT EXISTS (
            SELECT 1 FROM packages WHERE product_code = 'tpdkas5lbbm'
        );
INSERT INTO packages (
            product_code, title, region_id, duration, price, 
            description_short, description, thumbnail, 
            package_gallery, package_itinerary_days, package_faqs,
            inclusions, exclusions, route, best_season
        ) 
        SELECT 
            'tpdbal7kwsk',
            'Magnificent Bali Vacation',
            (SELECT id FROM regions WHERE slug = 'bali'),
            '7 Days / 6 Nights',
            35823,
            'A 7-day immersive journey through the best of Bali, from serene temples to volcanic landscapes.',
            'Embark on an unforgettable 7-day vacation to the Island of the Gods. This itinerary is crafted to offer a perfect blend of adventure, culture, and relaxation. Explore the vibrant areas of Kuta and Seminyak, enjoy water sports in Benoa, witness the majestic Uluwatu Temple, discover the stunning beauty of Nusa Penida, see the active Kintamani volcano, experience the cultural heart of Ubud, and visit the iconic Ulun Danu Beratan Temple in Bedugul.',
            'images/pkg_693dc7493ce39.jpg',
            '[{"src":"images/pkg_693dc7493ce39.jpg"},{"src":"images/pkg_693dc74a18982.jpg"},{"src":"images/pkg_693dc74b15c4a.jpg"},{"src":"images/pkg_693dc74c45f90.jpg"},{"src":"images/pkg_693dc74d4dd35.jpg"}]'::jsonb,
            '[{"day":1,"title":"Arrival in Bali","location":"Kuta","description":"[\\\"- Arrive at the airport and get transferred to your hotel on a private basis.\\\",\\\"- Enjoy a delicious dinner at an Indian Restaurant.\\\"]"},{"day":2,"title":"Water Sports and Temple Visit","location":"Benoa & Uluwatu","description":"[\\\"- Experience a full day at Benoa with a thrilling Banana Boat Ride.\\\",\\\"- Visit the stunning Uluwatu Temple, perched on a clifftop.\\\",\\\"- Enjoy dinner at an Indian Restaurant.\\\"]"},{"day":3,"title":"Nusa Penida Exploration","location":"Nusa Penida","description":"[\\\"- Take a full day tour to Nusa Penida island.\\\",\\\"- Visit the famous Broken Beach, Angel\\''s Billabong, and Kelingking Beach.\\\",\\\"- Relax at Bubu Beach.\\\",\\\"- Enjoy dinner at an Indian Restaurant.\\\"]"},{"day":4,"title":"Volcano Views and Cultural Immersion","location":"Kintamani & Ubud","description":"[\\\"- Go on a full day tour to see the Kintamani Volcano.\\\",\\\"- Explore the Ubud Art Village, including Tohpati, Celuk, and Mas.\\\",\\\"- Visit a coffee plantation and enjoy the Aloha Bali Swing.\\\",\\\"- Enjoy dinner at an Indian Restaurant.\\\"]"},{"day":5,"title":"Temples and Iconic Gates","location":"Bedugul & Tanah Lot","description":"[\\\"- Enjoy a full day tour to Bedugul to see the Ulun Danu Beratan Temple.\\\",\\\"- Take photos at the iconic Handara Gate.\\\",\\\"- Visit the famous Tanah Lot temple.\\\",\\\"- Transfer to your new hotel and have dinner at an Indian Restaurant.\\\"]"},{"day":6,"title":"Wildlife Adventure","location":"Taman Safari Bali","description":"[\\\"- Spend a full day at Taman Safari Bali with the Jungle Hopper package.\\\",\\\"- Get up close with various animals in a safari journey.\\\",\\\"- Enjoy dinner at an Indian Restaurant.\\\"]"},{"day":7,"title":"Departure","location":"Bali","description":"[\\\"- After breakfast, you will be transferred to the airport for your departure.\\\"]"}]'::jsonb,
            '[{"question":"What is the best time to visit Bali?","answer":"The best time to visit Bali is during the dry season, which runs from April to October. This period offers sunny days and ideal conditions for outdoor activities."}]'::jsonb,
            '["Return Airport transfers on Private Basis","06 Nights Accommodation with Daily Breakfast","All tours and return airport transfer on Private Basis","Traditional welcome with Garland & Mineral water.","Meet & Greet assistance at airport & transfer to hotel on PVT basis.","All entrance tickets and parking fee during tours mentioned above.","English Speaking Driver for All Tours and Transfers","Full Air Conditioned TOYOTA HIACE for All Tours and Transfers (AVANZA/XENIA in Nusa Penida)","1 x Banana Boat Ride on Watersport","Inter Hotel Transfer","Return Fast Boat to Nusa Penida","Luggage Van for Return Airport Transfers & Inter Hotel Transfer","1 x Bali Swing Aloha (Tandem Swing, Libra Swing, Single Swing, Adrenaline Swing, Bed Swing, Cute Bird nest,Cute Chicken nest,Little Bird Park,Swan Love)","6 x Dinner at Indian Restaurant (DV1 Indian Meal Package)"]',
            '["Airfare & Taxes","Foreign Tourist Levy IDR 150,000/Pax","Visa & insurance charges","Any upgradation in hotel room category","Any meals other than specified above","Any sightseeing other than mentioned above","Any entrance fees other than mentioned above.","Any item of personal nature like tips, laundry, telephone calls etc.","All matter and expenses related with the pandemic."]',
            'Kuta > Seminyak > Benoa > Uluwatu > Nusa Penida > Kintamani > Ubud > Bedugul',
            'April - October'
        WHERE NOT EXISTS (
            SELECT 1 FROM packages WHERE product_code = 'tpdbal7kwsk'
        );
INSERT INTO packages (
            product_code, title, region_id, duration, price, 
            description_short, description, thumbnail, 
            package_gallery, package_itinerary_days, package_faqs,
            inclusions, exclusions, route, best_season
        ) 
        SELECT 
            'tpddub7enoj',
            'Ultimate Dubai & Abu Dhabi Adventure',
            (SELECT id FROM regions WHERE slug = 'dubai'),
            '7 Days / 6 Nights',
            55000,
            'A thrilling 7-day adventure across the futuristic landscapes of Dubai and Abu Dhabi.',
            'Experience the ultimate adrenaline rush with this 7-day tour of Dubai and Abu Dhabi. From desert safaris and dune bashing in Dubai to the world\''s fastest roller coaster at Ferrari World in Abu Dhabi, this package is designed for the adventure seeker.',
            'images/pkg_695a67eb890af.jpg',
            '[{"src":"images/pkg_695a67eb890af.jpg"},{"src":"images/pkg_695a67eca93ef.jpg"},{"src":"images/pkg_695a67eda889b.jpg"},{"src":"images/pkg_695a67ef1ba40.jpg"}]'::jsonb,
            '[{"day":1,"title":"Arrival in Dubai & Dhow Cruise Dinner","location":"Dubai","description":"[\\\"- Arrive at Dubai International Airport and transfer to your hotel.\\\",\\\"- In the evening, enjoy a relaxing Dhow cruise dinner along the Dubai Creek.\\\",\\\"- Witness the glittering city skyline from the water.\\\"]"},{"day":2,"title":"Dubai City Tour & Desert Adventure","location":"Dubai","description":"[\\\"- Morning tour of Dubai visiting Dubai Mall and the iconic Burj Khalifa.\\\",\\\"- Later, head to the desert for a thrilling 4x4 dune bashing session.\\\",\\\"- Enjoy sandboarding, camel riding, and a traditional BBQ dinner at a desert camp.\\\"]"},{"day":3,"title":"Extreme Adventure Day","location":"Dubai","description":"[\\\"- Morning free for an optional Skydive over The Palm Jumeirah.\\\",\\\"- Alternatively, visit Aquaventure Waterpark for thrilling water slides.\\\",\\\"- Spend the afternoon at IMG Worlds of Adventure, a massive indoor theme park.\\\"]"},{"day":4,"title":"Transfer to Abu Dhabi & Ferrari World","location":"Abu Dhabi","description":"[\\\"- After breakfast, drive to Abu Dhabi (approx. 1.5 hours).\\\",\\\"- Check into your hotel on Yas Island.\\\",\\\"- Head to Ferrari World to ride the Formula Rossa, the world\\''s fastest roller coaster.\\\"]"},{"day":5,"title":"Yas Island Theme Parks","location":"Abu Dhabi","description":"[\\\"- Spend the day at Yas Waterworld, with over 40 rides and slides.\\\",\\\"- Or, explore the enchanting Warner Bros. World Abu Dhabi.\\\",\\\"- Enjoy the evening at Yas Marina Circuit.\\\"]"},{"day":6,"title":"Abu Dhabi City Tour & Return to Dubai","location":"Abu Dhabi / Dubai","description":"[\\\"- Visit the magnificent Sheikh Zayed Grand Mosque in the morning.\\\",\\\"- Explore the Emirates Palace and the Abu Dhabi Corniche.\\\",\\\"- Drive back to Dubai in the late afternoon for your last night.\\\"]"},{"day":7,"title":"Departure","location":"Dubai","description":"[\\\"- Enjoy a final breakfast in Dubai.\\\",\\\"- Depending on your flight schedule, do some last-minute souvenir shopping.\\\",\\\"- Transfer to Dubai International Airport for your departure.\\\"]"}]'::jsonb,
            '[{"question":"Are the adventure activities like dune bashing and roller coasters safe?","answer":"Yes, all adventure activities are operated by certified professionals with high safety standards. However, they may not be suitable for pregnant women, people with back problems, or young children. Please check restrictions beforehand."}]'::jsonb,
            '["Accommodation for 6 Nights (4 in Dubai, 2 in Abu Dhabi)","Daily breakfast","All transfers and sightseeing in a private air-conditioned vehicle","Dhow Cruise with dinner","Desert Safari with BBQ Dinner","Entrance tickets to Ferrari World","All toll tax, parking, and fuel charges"]',
            '["International airfare and visa fees","Entrance fees to Burj Khalifa, water parks, or other optional activities","Lunches and dinners unless specified","Any kind of personal expenses, such as tips or laundry","Anything not specifically mentioned in the inclusions"]',
            'Dubai > Abu Dhabi > Dubai',
            'November - April'
        WHERE NOT EXISTS (
            SELECT 1 FROM packages WHERE product_code = 'tpddub7enoj'
        );

-- 4. BLOGS 
INSERT INTO blogs (slug, title, subtitle, category, author, publish_date, read_time, hero_image, intro_heading, intro_text, journal_text, blog_chapters) VALUES (
             'ladakh-bike-trip',
             'Ladakh: The Road to The Sky',
             'The Ultimate Bike Trip Guide',
             'Road Trip',
             'Tourishq Editorial',
             '2025-12-01',
             '8 Min Read',
             'images/ladakhactive.jpg',
             'Leaving the World Behind',
             'The moment you cross Rohtang Pass, the greenery fades. The world turns into varying shades of brown, purple, and grey. This is the high desert. The Manali-Leh highway isn\''t just a road',
             '',
             '[]'::jsonb
         ) ON CONFLICT (slug) DO NOTHING;
