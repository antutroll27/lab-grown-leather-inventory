export interface InventoryItem {
  id: number;
  name: string;
  category: string;
  location: string;
  quantity: number;
  unit: string;
  minStock: number;
  expiryDate: string | null;
  department: string;
}

export interface NewItem {
  name: string;
  category: string;
  location: string;
  quantity: string;
  unit: string;
  minStock: string;
  expiryDate: string;
  department: string;
}

export interface VoiceNotes {
  [key: number]: string;
} 