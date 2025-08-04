import { InventoryItem } from '@/types/inventory';

export const sampleItems: InventoryItem[] = [
  {
    id: 1,
    name: 'Collagen Precursor',
    category: 'Growth Media',
    location: 'R&D Lab',
    quantity: 250,
    unit: 'mL',
    minStock: 100,
    expiryDate: '2025-03-15',
    department: 'R&D'
  },
  {
    id: 2,
    name: 'FBS (Fetal Bovine Serum)',
    category: 'Growth Media',
    location: 'Cold Storage A',
    quantity: 45,
    unit: 'mL',
    minStock: 50,
    expiryDate: '2025-02-28',
    department: 'R&D'
  },
  {
    id: 3,
    name: 'Cell Line CL-42',
    category: 'Cell Lines',
    location: 'Cryo Tank 1',
    quantity: 12,
    unit: 'vials',
    minStock: 5,
    expiryDate: '2026-01-01',
    department: 'R&D'
  },
  {
    id: 4,
    name: 'Tanning Agent TA-3',
    category: 'Processing',
    location: 'Manufacturing Floor',
    quantity: 5000,
    unit: 'mL',
    minStock: 1000,
    expiryDate: '2025-06-30',
    department: 'Manufacturing'
  },
  {
    id: 5,
    name: 'Bioreactor Filters',
    category: 'Equipment',
    location: 'Storage Room B',
    quantity: 8,
    unit: 'units',
    minStock: 10,
    expiryDate: null,
    department: 'Manufacturing'
  },
];

export const categories = ['Growth Media', 'Cell Lines', 'Processing', 'Equipment', 'Consumables', 'Raw Materials'];
export const departments = ['All', 'R&D', 'Manufacturing']; 