import React from 'react';
import { Beaker, Package, Mic } from 'lucide-react';
import { InventoryItem, VoiceNotes } from '@/types/inventory';

interface InventoryTableProps {
  items: InventoryItem[];
  voiceNotes: VoiceNotes;
  onUpdateQuantity: (id: number, delta: number) => void;
  onQuickConsume: (id: number, amount: number) => void;
  onDeleteItem: (id: number) => void;
  onVoiceNote: (id: number) => void;
}

const InventoryTable: React.FC<InventoryTableProps> = ({
  items,
  voiceNotes,
  onUpdateQuantity,
  onQuickConsume,
  onDeleteItem,
  onVoiceNote
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-x-auto ml-25 mr-25">
      <table className="w-full min-w-full ">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expiry</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {items.map(item => {
            const isLowStock = item.quantity <= item.minStock;
            const isExpiring = item.expiryDate && new Date(item.expiryDate) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
            
            return (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {item.department === 'R&D' ? <Beaker className="mr-2 text-purple-500" size={16} /> : <Package className="mr-2 text-blue-500" size={16} />}
                    <div>
                      <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                        {item.name}
                        {voiceNotes[item.id] && <Mic size={12} className="text-blue-500" />}
                      </div>
                      <div className="text-sm text-gray-500">{item.department}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.category}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.location}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onQuickConsume(item.id, 1)}
                      className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs hover:bg-blue-200"
                    >
                      Quick -1
                    </button>
                    <span className={`text-sm font-medium ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                      {item.quantity} {item.unit}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs hover:bg-green-200"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {isLowStock && (
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                      Low Stock
                    </span>
                  )}
                  {!isLowStock && (
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      In Stock
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {item.expiryDate ? (
                    <span className={isExpiring ? 'text-yellow-600 font-medium' : ''}>
                      {new Date(item.expiryDate).toLocaleDateString()}
                    </span>
                  ) : '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => onVoiceNote(item.id)}
                    className={`mr-2 ${voiceNotes[item.id] ? 'text-blue-600' : 'text-gray-400'} hover:text-blue-800`}
                  >
                    <Mic size={16} />
                  </button>
                  <button
                    onClick={() => onDeleteItem(item.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable; 