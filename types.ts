
export enum BookingStatus {
  CONFIRMED = 'Confirmed',
  PENDING = 'Pending',
  CANCELLED = 'Cancelled',
  COMPLETED = 'Completed'
}

export interface Booking {
  id: string;
  customerName: string;
  destination: string;
  date: string;
  amount: number;
  status: BookingStatus;
  avatar: string;
}

export interface StatMetric {
  label: string;
  value: string;
  trend: number;
  isCurrency?: boolean;
}

export interface RevenueData {
  name: string;
  revenue: number;
  bookings: number;
}

// --- Generic CRUD Types ---

export type FieldType = 'text' | 'number' | 'email' | 'password' | 'select' | 'boolean' | 'date' | 'image' | 'relation' | 'longtext' | 'color' | 'nested_list' | 'currency' | 'string_list';

export interface ColumnDefinition {
  key: string;
  label: string;
  type: FieldType;
  options?: string[]; // For select type
  relatedTable?: string; // For relation type (e.g., 'regions', 'packages')
  displayField?: string; // Field to display from related table
  required?: boolean;
  validation?: (value: any) => string | null;
  defaultValue?: any;
  description?: string; // Helper text for form
}

export type ColumnSchema = ColumnDefinition; // Alias for consistency

export interface WizardStep {
  title: string;
  description?: string;
  fields: string[]; // Array of column keys to show in this step
}

export interface TableSchema {
  id: string;
  label: string;
  description: string;
  columns: ColumnDefinition[];
  defaultView?: 'list' | 'grid' | 'kanban';
  kanbanColumn?: string; // Key of the column to group by in Kanban view
  wizardConfig?: WizardStep[]; // If present, Add/Edit uses a multi-step wizard
}


export type TableData = Record<string, any>;

// --- Relational Interfaces (Normalized) ---

export interface RegionSeasonalData {
  id?: number;
  region_id?: number;
  month: string;
  crowd_status: string;
  weather_temp: string;
  weather_desc: string;
  availability: string;
  recommendation: string;
}

export interface RegionContentSection {
  id?: number;
  region_id?: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface HotelRoom {
  id?: number;
  hotel_id?: number;
  room_type: string;
  price: number;
  size: string;
  view: string;
  beds: string;
  bathrooms: string;
  amenities: string;
  images: string;
}

export interface HotelGallery {
  id?: number;
  hotel_id?: number;
  src: string;
  category: string;
}

export interface PackageItineraryDay {
  id?: number;
  package_id?: number;
  day: number;
  title: string;
  description: string;
  location: string;
  accommodation_id?: number;
  activities?: number[]; // IDs of linked activities
}

export interface PackageGallery {
  id?: number;
  package_id?: number;
  src: string;
}

export interface PackageFaq {
  id?: number;
  package_id?: number;
  question: string;
  answer: string;
}