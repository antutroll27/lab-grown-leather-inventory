import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { InventoryItem } from '@/types/inventory';

interface AlertsProps {
  items: InventoryItem[];
}

const Alerts: React.FC<AlertsProps> = ({ items }) => {
  const getLowStockItems = () => items.filter(item => item.quantity <= item.minStock);
  
  const getExpiringItems = () => {
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
    return items.filter(item => item.expiryDate && new Date(item.expiryDate) <= thirtyDaysFromNow);
  };

  const lowStockItems = getLowStockItems();
  const expiringItems = getExpiringItems();

  if (lowStockItems.length === 0 && expiringItems.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-4 mb-6 ml-25 mr-25">
      {lowStockItems.length > 0 && (
        <div className="bg-red-50 border border-red-500 rounded-lg p-4 flex items-start">
          <AlertTriangle className="text-red-500 mr-3 mt-1" size={20} />
                      <div>
              <h3 className="font-semibold text-red-800">Low Stock Alert</h3>
              <div className="text-red-600">
                <span className="text-red-900 font-bold text-2xl">{lowStockItems.length}</span> items below minimum stock level
              </div>
            </div>
        </div>
      )}
      
              {expiringItems.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-500 rounded-lg p-4 flex items-start">
            <AlertTriangle className="text-yellow-600 mr-3 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-yellow-800">Expiry Warning</h3>
              <div className="text-yellow-600">
                <span className="text-yellow-900 font-bold text-2xl">{expiringItems.length}</span> items expiring within 30 days
              </div>
            </div>
          </div>
        )}
    </div>
  );
};

export default Alerts; 