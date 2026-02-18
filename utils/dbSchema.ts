import { TableSchema } from '../types';

export const dbSchemas: Record<string, TableSchema> = {
  // --- CRM ---
  leads: {
    id: 'leads',
    label: 'Leads',
    description: 'Incoming customer enquiries and sales pipeline',
    defaultView: 'kanban',
    kanbanColumn: 'stage',
    columns: [
      { key: 'id', label: 'ID', type: 'number', required: true },
      { key: 'first_name', label: 'First Name', type: 'text', required: true },
      { key: 'last_name', label: 'Last Name', type: 'text', required: true },
      { key: 'email', label: 'Email', type: 'text', placeholder: 'client@example.com' },
      { key: 'phone', label: 'Phone', type: 'text', placeholder: '+1...' },
      { key: 'destination_id', label: 'Destination', type: 'relation', relatedTable: 'regions', displayField: 'hero_title' },
      { key: 'is_fixed_date', label: 'Fixed Travel Date?', type: 'boolean' },
      { key: 'start_date', label: 'Preferred Date', type: 'date', visibleIf: { key: 'is_fixed_date', value: true } },
      { key: 'travel_month', label: 'Or Travel Month', type: 'select', options: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'Flexible'], visibleIf: { key: 'is_fixed_date', value: true, operator: 'neq' } },
      { key: 'adults', label: 'Adults', type: 'number', placeholder: '2' },
      { key: 'children', label: 'Children', type: 'number', placeholder: '0' },
      { key: 'budget', label: 'Budget', type: 'currency', placeholder: '5000' },
      { key: 'enquiry_campaign', label: 'Campaign Source', type: 'text', placeholder: 'e.g. Summer Ad' },
      { key: 'product_url', label: 'Product URL', type: 'text', placeholder: 'https://...' },
      { key: 'package_id', label: 'Linked Package', type: 'relation', relatedTable: 'packages', displayField: 'title' },
      { key: 'status', label: 'Status', type: 'select', options: ['Open', 'Won', 'Lost'], required: true },
      { key: 'lost_reason', label: 'Lost Reason', type: 'text', visibleIf: { key: 'status', value: 'Lost' }, required: true, placeholder: 'Why was this lead lost?' },
      { key: 'expected_profit', label: 'Exp. Profit', type: 'currency' },
      { key: 'expected_close_date', label: 'Expected Close Date', type: 'date' },
      { key: 'stage', label: 'Sales Stage', type: 'select', options: ['New', 'Qualifying', 'Proposal', 'Negotiation', 'Closing'] },
      { key: 'notes', label: 'Internal Notes', type: 'longtext' },
    ],
    wizardConfig: [
      { title: "Traveler Details", description: "Basic contact information for the lead.", fields: ["first_name", "last_name", "email", "phone"] },
      { title: "Trip Requirements", description: "Details about their planned trip.", fields: ["destination_id", "is_fixed_date", "start_date", "travel_month", "adults", "children", "budget"] },
      { title: "Delivery", description: "Source and Product details.", fields: ["enquiry_campaign", "product_url", "package_id"] },
      { title: "CRM Status", description: "Pipeline status and internal notes.", fields: ["status", "lost_reason", "stage", "expected_profit", "expected_close_date", "notes"] }
    ]
  },

  // --- Inventory ---
  offers: {
    id: 'offers',
    label: 'Offers & Discounts',
    description: 'Reusable discount codes and special offers.',
    defaultView: 'list',
    columns: [
      { key: 'title', label: 'Offer Title', type: 'text', required: true, placeholder: 'e.g. Early Bird 20%' },
      { key: 'code', label: 'Promo Code', type: 'text', placeholder: 'EARLY20' },
      { key: 'discount_type', label: 'Type', type: 'select', options: ['Percentage', 'Fixed Amount', 'Value Add'] },
      { key: 'value', label: 'Value', type: 'number', placeholder: '20' },
      { key: 'description', label: 'Description', type: 'longtext' },
      { key: 'valid_until', label: 'Valid Until', type: 'date' },
    ]
  },

  regions: {
    id: 'regions',
    label: 'Regions',
    description: 'Destinations and macro-locations managed via Tabbed Sections.',
    defaultView: 'grid',
    columns: [
      { key: 'sep_basic', label: 'Basic Info & SEO', type: 'section_header' },
      { key: 'sep_hero', label: 'Hero Section', type: 'section_header' },
      { key: 'sep_intro', label: 'Intro Card with Stats', type: 'section_header' },
      { key: 'sep_stats_right', label: 'Quick Stats (Right Side)', type: 'section_header' },
      { key: 'sep_lightbox_stats', label: 'Lightbox: Detailed Stats', type: 'section_header' },
      { key: 'sep_lightbox_seasonal', label: 'Lightbox: Seasonal Table', type: 'section_header' },

      { key: 'slug', label: 'Slug', type: 'text', required: true },
      { key: 'meta_title', label: 'Page Title', type: 'text' },
      { key: 'meta_description', label: 'Meta Description', type: 'longtext' },
      { key: 'hero_bg_image', label: 'Background Image', type: 'image' },
      { key: 'hero_title', label: 'Hero Title', type: 'text' },
      { key: 'hero_subtitle', label: 'Subtitle', type: 'text' },
      { key: 'intro_heading', label: 'Intro Heading', type: 'text' },
      { key: 'intro_text', label: 'Intro Text', type: 'longtext' },
      { key: 'stat_cost_range', label: 'Avg. Cost', type: 'text', placeholder: 'e.g. 4,000 - 12,000' },
      { key: 'stat_cost_assumption', label: 'Assumption Text', type: 'text', placeholder: 'e.g. per person' },
      { key: 'stat_weather_range', label: 'Weather', type: 'text', placeholder: 'e.g. 20 - 30 deg' },
      { key: 'stat_weather_desc', label: 'Weather Desc', type: 'text', placeholder: 'Short desc...' },
      { key: 'stat_crowd_level', label: 'Crowd Levels', type: 'select', options: ['High', 'Medium', 'Low'] },
      { key: 'stat_crowd_reason', label: 'Crowd Reason', type: 'text', placeholder: 'Reason...' },
      { key: 'detail_population', label: 'Population', type: 'text' },
      { key: 'detail_temp_range', label: 'Temp Range', type: 'text' },
      { key: 'detail_best_season', label: 'Best Season', type: 'text' },
      { key: 'detail_transfers', label: 'Transfers', type: 'text', placeholder: 'e.g. Available' },
      { key: 'detail_avg_cost', label: 'Avg Cost (Detailed)', type: 'text', placeholder: 'Hotels, Activities...' },
      { key: 'detail_highlights', label: 'Highlights (Comma Split)', type: 'text' },
      {
        key: 'region_seasonal_data', // Mapped to new table
        label: 'Seasonal Table',
        type: 'nested_list',
        nestedSchema: [
          { key: 'month', label: 'Month', type: 'text', placeholder: 'e.g. January' },
          { key: 'crowd_status', label: 'Crowd', type: 'select', options: ['Low', 'Medium', 'High'] },
          { key: 'weather_temp', label: 'Weather Temp', type: 'text', placeholder: 'Temp' },
          { key: 'weather_desc', label: 'Weather Desc', type: 'text', placeholder: 'Desc...' },
          { key: 'availability', label: 'Availability', type: 'select', options: ['Open', 'Closed'] },
          { key: 'recommendation', label: 'Recommendation', type: 'text', placeholder: 'Neutral' },
        ]
      },
      {
        key: 'region_content_sections', // Mapped to new table
        label: 'Content Sections',
        type: 'nested_list',
        nestedSchema: [
          { key: 'title', label: 'Section Title', type: 'text' },
          { key: 'subtitle', label: 'Subtitle', type: 'text' },
          { key: 'image', label: 'Image', type: 'image' },
        ]
      }
    ],
    wizardConfig: [
      {
        title: "Main & Intro",
        fields: ["sep_basic", "slug", "meta_title", "meta_description", "sep_hero", "hero_bg_image", "hero_title", "hero_subtitle", "sep_intro", "intro_heading", "intro_text", "sep_stats_right", "stat_cost_range", "stat_cost_assumption", "stat_weather_range", "stat_weather_desc", "stat_crowd_level", "stat_crowd_reason"]
      },
      {
        title: "Stats & Lightbox",
        fields: ["sep_lightbox_stats", "detail_population", "detail_temp_range", "detail_best_season", "detail_transfers", "detail_avg_cost", "detail_highlights", "sep_lightbox_seasonal", "region_seasonal_data"]
      },
      {
        title: "Sections Content",
        fields: ["region_content_sections"]
      }
    ]
  },

  hotels: {
    id: 'hotels',
    label: 'Hotels',
    description: 'Accommodation partners & Inventory',
    defaultView: 'grid',
    columns: [
      { key: 'region_id', label: 'Region', type: 'relation', relatedTable: 'regions', displayField: 'hero_title', required: true },
      { key: 'location', label: 'Location (Area)', type: 'text', required: true },
      { key: 'city', label: 'City', type: 'text' },
      { key: 'location_url', label: 'Maps URL', type: 'text' },
      { key: 'images', label: 'Cover Photo', type: 'image' },
      { key: 'name', label: 'Hotel Name', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'longtext' },
      {
        key: 'amenities',
        label: 'Amenities',
        type: 'string_list',
        options: ['WiFi', 'Pool', 'Spa', 'Gym', 'Restaurant', 'Bar', 'Parking', 'Room Service', 'Concierge', 'Beach Access', 'Airport Shuttle', 'Pet Friendly', 'Laundry', 'Air Conditioning']
      },
      { key: 'rating', label: 'Star Rating', type: 'number' },
      { key: 'contact_email', label: 'Contact Email', type: 'text' },
      { key: 'contact_phone', label: 'Phone Number', type: 'text' },
      { key: 'website', label: 'Website', type: 'text' },
      { key: 'policies', label: 'Policy Details', type: 'longtext' },
      { key: 'check_in_time', label: 'Check In', type: 'text' },
      { key: 'check_out_time', label: 'Check Out', type: 'text' },
      {
        key: 'hotel_rooms', // Mapped to new table
        label: 'Rooms',
        type: 'nested_list',
        nestedSchema: [
          { key: 'room_type', label: 'Room Type', type: 'text', required: true },
          { key: 'price', label: 'Price (Night)', type: 'currency', required: true },
          { key: 'size', label: 'Size (sqft)', type: 'text' },
          { key: 'view', label: 'View', type: 'text' },
          { key: 'beds', label: 'Beds', type: 'text' },
          { key: 'bathrooms', label: 'Bathrooms', type: 'text' },
          {
            key: 'amenities',
            label: 'Room Amenities',
            type: 'string_list',
            options: ['WiFi', 'Air Conditioning', 'TV', 'Mini Bar', 'Safe', 'Iron', 'Hair Dryer', 'Balcony', 'Ocean View', 'Garden View', 'Bathtub', 'Shower', 'Coffee Maker', 'Desk']
          },
          { key: 'images', label: 'Room Image', type: 'image' },
        ]
      },
      {
        key: 'hotel_gallery', // Mapped to new table
        label: 'Gallery',
        type: 'nested_list',
        nestedSchema: [
          { key: 'src', label: 'Image URL', type: 'image', required: true },
          { key: 'category', label: 'Category', type: 'select', options: ['Exterior', 'Interior', 'Dining', 'Pool', 'Rooms', 'Other'], required: true }
        ]
      }
    ],
    wizardConfig: [
      { title: "Region & Location", description: "Select the region and specify the hotel address.", fields: ["region_id", "city", "location", "location_url"] },
      { title: "Basic Info", description: "General details about the property.", fields: ["images", "name", "rating", "description", "amenities"] },
      { title: "Contact Details", description: "How to reach the hotel.", fields: ["contact_email", "contact_phone", "website"] },
      { title: "Policies", description: "Check-in/out and rules.", fields: ["policies", "check_in_time", "check_out_time"] },
      { title: "Rooms", description: "Add room types available at this property.", fields: ["hotel_rooms"] },
      { title: "Gallery", description: "Add categorized images.", fields: ["hotel_gallery"] }
    ]
  },

  packages: {
    id: 'packages',
    label: 'Packages',
    description: 'Travel packages and product definitions',
    defaultView: 'grid',
    columns: [
      { key: 'region_id', label: 'Region / Category', type: 'relation', relatedTable: 'regions', displayField: 'hero_title', required: true },
      { key: 'product_code', label: 'Product Code', type: 'text', required: true, placeholder: 'Auto-Generated' },
      { key: 'title', label: 'Package Title', type: 'text', required: true, placeholder: 'e.g. Charming Kashmir' },
      { key: 'duration', label: 'Duration', type: 'text', placeholder: 'Auto-Calculated' },
      { key: 'route', label: 'Route', type: 'text', placeholder: 'Auto-Calculated' },
      { key: 'best_season', label: 'Best Season', type: 'text', placeholder: 'Auto-Fetched from Region' },
      { key: 'promo_tag', label: 'Promo Tag', type: 'text', placeholder: 'e.g. Best Seller' },
      { key: 'description_short', label: 'Short Description', type: 'longtext', isAiEnabled: true },
      { key: 'description', label: 'Full Description', type: 'longtext', isAiEnabled: true },
      { key: 'thumbnail', label: 'Thumbnail', type: 'image' },

      { key: 'sep_pricing', label: 'Pricing & Offers', type: 'section_header' },
      { key: 'price', label: 'Starting Price', type: 'currency', required: true, placeholder: '0' },
      { key: 'package_offers', label: 'Applied Offers', type: 'relation', relatedTable: 'offers', displayField: 'title', multiple: true },

      {
        key: 'package_gallery', // Mapped to new table
        label: 'Image Gallery',
        type: 'nested_list',
        nestedSchema: [
          { key: 'src', label: 'Image URL', type: 'image', required: true }
        ]
      },
      { key: 'highlights', label: 'Trip Highlights', type: 'string_list', placeholder: 'Highlight text...' },

      // Itinerary with Description
      {
        key: 'package_itinerary_days', // Mapped to new table
        label: 'Itinerary',
        type: 'nested_list',
        nestedSchema: [
          { key: 'day', label: 'Day', type: 'number', required: true },
          { key: 'title', label: 'Day Title', type: 'text', required: true, placeholder: 'Arrival in City' },
          { key: 'description', label: 'Day Description', type: 'longtext', placeholder: 'Detailed itinerary for the day...' },
          { key: 'location', label: 'Location', type: 'text', placeholder: 'Select Hotel to auto-fill' },
          { key: 'accommodation_id', label: 'Accommodation', type: 'relation', relatedTable: 'hotels', displayField: 'name' },
          // Activities is a simple ID array in the new schema, but form can treat it as multi-select
          // { key: 'activities', label: 'Activities', type: 'relation', relatedTable: 'activities', displayField: 'title' } 
        ]
      },

      { key: 'inclusions', label: 'Inclusions', type: 'string_list', placeholder: 'Add Item' },
      { key: 'exclusions', label: 'Exclusions', type: 'string_list', placeholder: 'Add Item' },
      {
        key: 'package_faqs', // Mapped to new table
        label: 'Frequently Asked Questions',
        type: 'nested_list',
        nestedSchema: [
          { key: 'question', label: 'Question', type: 'text' },
          { key: 'answer', label: 'Answer', type: 'longtext' }
        ]
      }
    ],
    wizardConfig: [
      { title: "Region & Itinerary", description: "Select Region first to unlock Itinerary builder.", fields: ["region_id", "package_itinerary_days"] },
      { title: "Basic Info", description: "Core details auto-calculated from Itinerary.", fields: ["product_code", "title", "duration", "route", "best_season", "promo_tag", "thumbnail", "description_short", "description"] },
      { title: "Pricing & Offers", description: "Set costs and link available offers.", fields: ["sep_pricing", "price", "package_offers"] },
      { title: "Details & Media", description: "Visuals and key highlights.", fields: ["package_gallery", "highlights"] },
      { title: "Extra", description: "Inclusions and Policies.", fields: ["inclusions", "exclusions", "package_faqs"] }
    ]
  },

  activities: {
    id: 'activities',
    label: 'Activities',
    description: 'Things to do and experiences',
    defaultView: 'grid',
    columns: [
      { key: 'region_id', label: 'Region', type: 'relation', relatedTable: 'regions', displayField: 'hero_title', required: true },
      { key: 'thumbnail', label: 'Thumbnail', type: 'image' },
      { key: 'title', label: 'Activity Title', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'longtext' },
      { key: 'duration', label: 'Duration', type: 'text', placeholder: 'e.g. 3 Hours' },
      { key: 'rating', label: 'Rating', type: 'number' },
      { key: 'price', label: 'Price', type: 'currency', required: true },
      { key: 'highlights', label: 'Highlights', type: 'string_list', placeholder: 'Add highlight...' },
      { key: 'inclusions', label: 'Inclusions', type: 'string_list', placeholder: 'Add inclusion...' },
      { key: 'exclusions', label: 'Exclusions', type: 'string_list', placeholder: 'Add exclusion...' },
      { key: 'logistics', label: 'Logistics', type: 'string_list', placeholder: 'Add logistical info...' },
      { key: 'important_information', label: 'Important Info', type: 'string_list', placeholder: 'Add important info...' },
    ],
    wizardConfig: [
      { title: "Basic Info", description: "Core details: Title, Price, Duration", fields: ["region_id", "title", "price", "duration", "rating"] },
      { title: "Overview", description: "Description and visual asset", fields: ["thumbnail", "description"] },
      { title: "Details", description: "Highlights, Inclusions & Exclusions", fields: ["highlights", "inclusions", "exclusions"] },
      { title: "Logistics", description: "Logistics and important information", fields: ["logistics", "important_information"] }
    ]
  },

  teams: {
    id: 'teams',
    label: 'Team Members',
    description: 'Internal employee directory',
    defaultView: 'list',
    columns: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'department', label: 'Department', type: 'text' }
    ]
  },

  blogs: {
    id: 'blogs',
    label: 'Blogs',
    description: 'Travel articles and guides',
    defaultView: 'grid',
    columns: [
      { key: 'slug', label: 'Slug', type: 'text', required: true },
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'category', label: 'Category', type: 'select', options: ['Travel Guide', 'Tips', 'News', 'Stories'] },
      { key: 'author', label: 'Author', type: 'text' },
      { key: 'publish_date', label: 'Publish Date', type: 'date' },
      { key: 'read_time', label: 'Read Time', type: 'text', placeholder: '5 min read' },
      { key: 'hero_image', label: 'Hero Image', type: 'image' },
      { key: 'intro_heading', label: 'Intro Heading', type: 'text' },
      { key: 'intro_text', label: 'Intro Text', type: 'longtext' },
      { key: 'journal_text', label: 'Main Content (HTML)', type: 'longtext' }, // Keeping as longtext for now as it contains HTML
      {
        key: 'blog_chapters', // Mapped from chapters_json
        label: 'Chapters',
        type: 'nested_list',
        nestedSchema: [
          { key: 'title', label: 'Chapter Title', type: 'text' },
          { key: 'text', label: 'Content', type: 'longtext' },
          { key: 'local_image', label: 'Image', type: 'image' }
        ]
      }
    ],
    wizardConfig: [
      { title: "Main Info", description: "Basic blog details.", fields: ["slug", "title", "subtitle", "category", "author", "publish_date", "read_time"] },
      { title: "Content", description: "Blog content and chapters.", fields: ["hero_image", "intro_heading", "intro_text", "journal_text", "blog_chapters"] }
    ]
  },

  company_profile: {
    id: 'company_profile',
    label: 'Company Settings',
    description: 'Global configuration',
    defaultView: 'list',
    columns: [
      { key: 'company_name', label: 'Company Name', type: 'text' }
    ]
  }
};

// Start with empty data as we will fetch from DB
export const initialData: Record<string, any[]> = {
  leads: [],
  teams: [],
  regions: [],
  packages: [],
  hotels: [],
  activities: [],
  offers: [],
  blogs: []
};