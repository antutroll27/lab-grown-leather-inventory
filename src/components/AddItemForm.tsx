import React from 'react';
import { NewItem } from '@/types/inventory';

interface AddItemFormProps {
  show: boolean;
  newItem: NewItem;
  setNewItem: (item: NewItem) => void;
  categories: string[];
  onAdd: () => void;
  onCancel: () => void;
}

const AddItemForm: React.FC<AddItemFormProps> = ({
  show,
  newItem,
  setNewItem,
  categories,
  onAdd,
  onCancel
}) => {
  if (!show) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">Add New Item</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Item Name"
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={newItem.name}
          onChange={(e) => setNewItem({...newItem, name: e.target.value})}
          required
        />
        
        <select
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={newItem.category}
          onChange={(e) => setNewItem({...newItem, category: e.target.value})}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Location"
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={newItem.location}
          onChange={(e) => setNewItem({...newItem, location: e.target.value})}
          required
        />

        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Quantity"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newItem.quantity}
            onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
            required
          />
          <input
            type="text"
            placeholder="Unit"
            className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newItem.unit}
            onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
            required
          />
        </div>

        <input
          type="number"
          placeholder="Minimum Stock"
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={newItem.minStock}
          onChange={(e) => setNewItem({...newItem, minStock: e.target.value})}
          required
        />

        <input
          type="date"
          placeholder="Expiry Date"
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={newItem.expiryDate}
          onChange={(e) => setNewItem({...newItem, expiryDate: e.target.value})}
        />

        <select
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={newItem.department}
          onChange={(e) => setNewItem({...newItem, department: e.target.value})}
        >
          <option value="R&D">R&D</option>
          <option value="Manufacturing">Manufacturing</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={onAdd}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Add Item
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddItemForm; 