import React from 'react';
import { Camera } from 'lucide-react';
import { InventoryItem } from '@/types/inventory';

interface ScannerModalProps {
  show: boolean;
  scanResult: string;
  setScanResult: (result: string) => void;
  items: InventoryItem[];
  onScan: (id: number, amount: number) => void;
  onClose: () => void;
}

const ScannerModal: React.FC<ScannerModalProps> = ({
  show,
  scanResult,
  setScanResult,
  items,
  onScan,
  onClose
}) => {
  if (!show) return null;

  const handleScanAndConsume = () => {
    if (scanResult || true) { // Simulate successful scan
      const simulatedItem = items[0]; // Simulate finding first item
      if (simulatedItem) {
        onScan(simulatedItem.id, 1);
        alert(`✓ Consumed 1 ${simulatedItem.unit} of ${simulatedItem.name}`);
        onClose();
        setScanResult('');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96">
        <h2 className="text-xl font-semibold mb-4">Barcode Scanner</h2>
        
        {/* Simulated camera view */}
        <div className="bg-gray-900 h-64 rounded-lg mb-4 flex items-center justify-center relative">
          <div className="text-white text-center">
            <Camera size={48} className="mx-auto mb-2" />
            <p>Point camera at barcode</p>
            <div className="mt-4 border-2 border-green-400 w-48 h-12 mx-auto animate-pulse"></div>
          </div>
        </div>

        <input
          type="text"
          placeholder="Or enter barcode manually"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
          value={scanResult}
          onChange={(e) => setScanResult(e.target.value)}
        />

        <div className="flex gap-2">
          <button
            onClick={handleScanAndConsume}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 flex-1"
          >
            Scan & Consume
          </button>
          <button
            onClick={() => {
              onClose();
              setScanResult('');
            }}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 flex-1"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScannerModal; 