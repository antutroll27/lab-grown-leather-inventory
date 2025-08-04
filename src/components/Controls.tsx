import React from 'react';
import { Search, Plus, Download, Camera } from 'lucide-react';

interface ControlsProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filterDepartment: string;
  setFilterDepartment: (dept: string) => void;
  departments: string[];
  onAddItem: () => void;
  onExport: () => void;
  onScan: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  searchTerm,
  setSearchTerm,
  filterDepartment,
  setFilterDepartment,
  departments,
  onAddItem,
  onExport,
  onScan
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6 ml-25 mr-25">
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-900" size={20} />
          <input
            type="text"
            placeholder="Search by name, category, or location..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-400"
          value={filterDepartment}
          onChange={(e) => setFilterDepartment(e.target.value)}
        >
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>

        <button
          onClick={onAddItem}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 flex items-center gap-2"
        >
          <Plus size={20} />
          Add Item
        </button>

        <button
          onClick={onExport}
          className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 flex items-center gap-2"
        >
          <Download size={20} />
          Export
        </button>

        <button
          onClick={onScan}
          className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 flex items-center gap-2"
        >
          <Camera size={20} />
          Scan
        </button>
      </div>
    </div>
  );
};

export default Controls; 