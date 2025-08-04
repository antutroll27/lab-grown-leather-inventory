import React from 'react';
import { InventoryItem, VoiceNotes } from '@/types/inventory';

interface SummaryStatsProps {
  items: InventoryItem[];
  voiceNotes: VoiceNotes;
}

const SummaryStats: React.FC<SummaryStatsProps> = ({ items, voiceNotes }) => {
  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4 ml-25 mr-25">
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="text-sm font-medium text-gray-500">Total Items</h3>
        <p className="text-2xl font-bold text-gray-900">{items.length}</p>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="text-sm font-medium text-gray-500">R&D Items</h3>
        <p className="text-2xl font-bold text-purple-600">{items.filter(i => i.department === 'R&D').length}</p>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="text-sm font-medium text-gray-500">Manufacturing Items</h3>
        <p className="text-2xl font-bold text-blue-600">{items.filter(i => i.department === 'Manufacturing').length}</p>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="text-sm font-medium text-gray-500">Voice Notes</h3>
        <p className="text-2xl font-bold text-purple-600">{Object.keys(voiceNotes).length}</p>
      </div>
    </div>
  );
};

export default SummaryStats; 