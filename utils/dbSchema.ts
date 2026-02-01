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
      { key: 'destination', label: 'Destination (Region)', type: 'relation', relatedTable: 'regions', displayField: 'hero_title' },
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
      { title: "Trip Requirements", description: "Details about their planned trip.", fields: ["destination", "is_fixed_date", "start_date", "travel_month", "adults", "children", "budget"] },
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
        key: 'seasonal_data',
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
        key: 'content_sections',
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
        fields: ["sep_lightbox_stats", "detail_population", "detail_temp_range", "detail_best_season", "detail_transfers", "detail_avg_cost", "detail_highlights", "sep_lightbox_seasonal", "seasonal_data"] 
      },
      { 
        title: "Sections Content", 
        fields: ["content_sections"] 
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
      { key: 'amenities', label: 'Amenities', type: 'longtext' },
      { key: 'rating', label: 'Star Rating', type: 'number' },
      { key: 'contact_email', label: 'Contact Email', type: 'text' },
      { key: 'contact_phone', label: 'Phone Number', type: 'text' },
      { key: 'website', label: 'Website', type: 'text' },
      { key: 'policies', label: 'Policy Details', type: 'longtext' },
      { key: 'check_in_time', label: 'Check In', type: 'text' },
      { key: 'check_out_time', label: 'Check Out', type: 'text' },
      { 
        key: 'rooms_data', 
        label: 'Rooms', 
        type: 'nested_list', 
        nestedSchema: [
          { key: 'room_type', label: 'Room Type', type: 'text', required: true },
          { key: 'price', label: 'Price (Night)', type: 'currency', required: true },
          { key: 'size', label: 'Size (sqft)', type: 'text' },
          { key: 'view', label: 'View', type: 'text' },
          { key: 'beds', label: 'Beds', type: 'text' },
          { key: 'bathrooms', label: 'Bathrooms', type: 'text' },
          { key: 'amenities', label: 'Room Amenities', type: 'longtext' },
          { key: 'images', label: 'Room Image', type: 'image' },
        ]
      },
      {
        key: 'gallery_data',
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
      { title: "Rooms", description: "Add room types available at this property.", fields: ["rooms_data"] },
      { title: "Gallery", description: "Add categorized images.", fields: ["gallery_data"] }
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

      // Pricing
      { key: 'price', label: 'Starting Price', type: 'currency', required: true, placeholder: '0' },
      // New Relational Offers
      { key: 'offer_ids', label: 'Applied Offers', type: 'relation', relatedTable: 'offers', displayField: 'title', multiple: true },

      { 
        key: 'gallery', 
        label: 'Image Gallery', 
        type: 'nested_list',
        nestedSchema: [
          { key: 'src', label: 'Image URL', type: 'image', required: true }
        ]
      },
      { key: 'highlights', label: 'Trip Highlights', type: 'string_list', placeholder: 'Highlight text...' },

      // Itinerary with Description
      {
        key: 'itinerary',
        label: 'Itinerary',
        type: 'nested_list',
        nestedSchema: [
          { key: 'day', label: 'Day', type: 'number', required: true },
          { key: 'title', label: 'Day Title', type: 'text', required: true, placeholder: 'Arrival in City' },
          { key: 'description', label: 'Day Description', type: 'longtext', placeholder: 'Detailed itinerary for the day...' },
          { key: 'location', label: 'Location', type: 'text', placeholder: 'Select Hotel to auto-fill' },
          { key: 'accommodation_id', label: 'Accommodation', type: 'relation', relatedTable: 'hotels', displayField: 'name' },
          { key: 'activities', label: 'Activities', type: 'relation', relatedTable: 'activities', displayField: 'title' }
        ]
      },

      { key: 'inclusions', label: 'Inclusions', type: 'string_list', placeholder: 'Add Item' },
      { key: 'exclusions', label: 'Exclusions', type: 'string_list', placeholder: 'Add Item' },
      {
        key: 'faqs',
        label: 'Frequently Asked Questions',
        type: 'nested_list',
        nestedSchema: [
          { key: 'question', label: 'Question', type: 'text' },
          { key: 'answer', label: 'Answer', type: 'longtext' }
        ]
      }
    ],
    wizardConfig: [
      { title: "Region & Itinerary", description: "Select Region first to unlock Itinerary builder.", fields: ["region_id", "itinerary"] },
      { title: "Basic Info", description: "Core details auto-calculated from Itinerary.", fields: ["product_code", "title", "duration", "route", "best_season", "promo_tag", "thumbnail", "description_short", "description"] },
      { title: "Pricing & Offers", description: "Set costs and link available offers.", fields: ["price", "offer_ids"] },
      { title: "Details & Media", description: "Visuals and key highlights.", fields: ["gallery", "highlights"] },
      { title: "Extra", description: "Inclusions and Policies.", fields: ["inclusions", "exclusions", "faqs"] }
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

// Initial Mock Data with rich relationships
export const initialData: Record<string, any[]> = {
  leads: [
    { id: 1, first_name: "John", last_name: "Doe", email: "john@example.com", phone: "+1 555-0101", destination: 1, is_fixed_date: true, start_date: "2024-06-15", adults: 2, children: 0, budget: 3000, status: "Open", expected_profit: 500, expected_close_date: "2024-03-20", stage: "New", enquiry_campaign: "Summer24", notes: "Interested in Bali package" },
    { id: 2, first_name: "Sarah", last_name: "Smith", email: "sarah@test.com", phone: "+1 555-0102", destination: 1, is_fixed_date: true, start_date: "2024-09-10", adults: 2, children: 1, budget: 5000, status: "Open", expected_profit: 1200, expected_close_date: "2024-04-05", stage: "Qualifying", enquiry_campaign: "GoogleAds", notes: "Looking for honeymoon options" },
    { id: 3, first_name: "Mike", last_name: "Johnson", email: "mikej@mail.com", phone: "+1 555-0103", destination: 2, is_fixed_date: false, travel_month: "July", adults: 4, children: 2, budget: 8000, status: "Won", expected_profit: 800, expected_close_date: "2024-05-12", stage: "Closing", enquiry_campaign: "Referral", notes: "" },
  ],
  teams: [
    { id: 1, name: "Alice Walker", email: "alice@tourishq.com", department: "Sales" },
    { id: 2, name: "Bob Jones", email: "bob@tourishq.com", department: "Tech" }
  ],
  regions: [
    { 
      id: 1, 
      hero_bg_image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=600&auto=format&fit=crop", 
      slug: "asia", 
      meta_title: "Asia Travel", 
      hero_title: "Magnificent Asia", 
      intro_heading: "Discover the East",
      detail_best_season: "Spring & Autumn"
    },
    { 
      id: 2, 
      hero_bg_image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=600&auto=format&fit=crop", 
      slug: "europe", 
      meta_title: "Europe Travel", 
      hero_title: "Classic Europe", 
      intro_heading: "Old World Charm",
      detail_best_season: "Summer (Jun-Aug)"
    }
  ],
  packages: [
    { 
      id: 1, 
      region_id: "1", 
      thumbnail: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop", 
      product_code: "TOUR-ASIA-5D-001", 
      title: "Bali Bliss Retreat", 
      duration: "5 Days", 
      price: 1200, 
      offer_ids: [1], // Linked to Summer Sale
      itinerary: [
        { day: 1, title: "Arrival in Denpasar", description: "Welcome to Bali! Transfer to Nusa Dua.", accommodation_id: 1 },
        { day: 2, title: "Water Sports", description: "Enjoy Scuba diving in the clear waters.", activities: [1], accommodation_id: 1 }
      ]
    },
    { 
      id: 2, 
      region_id: "2", 
      thumbnail: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=600&auto=format&fit=crop", 
      product_code: "TOUR-EUR-7D-002", 
      title: "Swiss Alps Adventure", 
      duration: "7 Days", 
      price: 3400
    },
  ],
  hotels: [
    { id: 1, region_id: "1", images: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop", name: "Grand Hyatt", location: "Nusa Dua", rating: 4.8, city: "Bali", contact_phone: "+62 123 456", price: 350 },
    { id: 2, region_id: "1", images: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=600&auto=format&fit=crop", name: "Ritz Carlton", location: "Minato", rating: 4.9, city: "Tokyo", contact_phone: "+81 33 456 7890", price: 550 }
  ],
  activities: [
    { 
      id: 1, 
      region_id: "1", 
      thumbnail: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop", 
      title: "Scuba Diving", 
      price: 150, 
      duration: "3 Hours", 
      rating: 4.9,
    }
  ],
  offers: [
      { id: 1, title: 'Summer Sale', code: 'SUMMER24', discount_type: 'Percentage', value: 15, valid_until: '2024-08-31' },
      { id: 2, title: 'Early Bird', code: 'EARLY24', discount_type: 'Fixed Amount', value: 200, valid_until: '2024-12-31' }
  ]
};