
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

export type ColumnType = 'text' | 'number' | 'currency' | 'date' | 'select' | 'longtext' | 'image' | 'color' | 'relation' | 'nested_list' | 'string_list' | 'boolean' | 'section_header';

export interface ColumnDefinition {
  key: string;
  label: string;
  type: ColumnType;
  options?: string[]; // For select inputs
  relatedTable?: string; // For 'relation' type: which table to pull data from (e.g., 'regions')
  displayField?: string; // For 'relation' type: which field to show (e.g., 'title')
  multiple?: boolean; // For 'relation' type: allow selecting multiple items
  nestedSchema?: ColumnDefinition[]; // For 'nested_list': definition of the child object (e.g., Room fields)
  required?: boolean;
  placeholder?: string;
  isAiEnabled?: boolean; // Visual flag for AI Write button
  visibleIf?: { key: string; value: any; operator?: 'eq' | 'neq' }; // Conditional visibility logic
}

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