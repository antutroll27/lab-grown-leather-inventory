'use client';

import React, { useState, useEffect } from 'react';
import { InventoryItem, NewItem, VoiceNotes } from '@/types/inventory';
import { sampleItems, categories, departments } from '@/data/sampleData';
import Header from './Header';
import Alerts from './Alerts';
import Controls from './Controls';
import AddItemForm from './AddItemForm';
import ScannerModal from './ScannerModal';
import InventoryTable from './InventoryTable';
import SummaryStats from './SummaryStats';
import FloatingActionButton from './FloatingActionButton';

const InventorySystem: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>(sampleItems);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [newItem, setNewItem] = useState<NewItem>({
    name: '', category: 'Growth Media', location: '', quantity: '', unit: 'mL', 
    minStock: '', expiryDate: '', department: 'R&D'
  });
  const [showScanner, setShowScanner] = useState(false);
  const [scanResult, setScanResult] = useState('');
  const [voiceNotes, setVoiceNotes] = useState<VoiceNotes>({});

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'All' || item.department === filterDepartment;
    return matchesSearch && matchesDepartment;
  });

  const handleAddItem = () => {
    const newId = Math.max(...items.map(i => i.id)) + 1;
    setItems([...items, { 
      ...newItem, 
      id: newId, 
      quantity: parseInt(newItem.quantity),
      minStock: parseInt(newItem.minStock),
      expiryDate: newItem.expiryDate || null
    }]);
    setNewItem({ name: '', category: 'Growth Media', location: '', quantity: '', unit: 'mL', minStock: '', expiryDate: '', department: 'R&D' });
    setShowAddForm(false);
  };

  const updateQuantity = (id: number, delta: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ));
  };

  const quickConsume = (id: number, amount: number = 1) => {
    const item = items.find(i => i.id === id);
    if (item) {
      updateQuantity(id, -amount);
      // Log consumption with timestamp
      console.log(`Consumed ${amount} ${item.unit} of ${item.name} at ${new Date().toLocaleTimeString()}`);
    }
  };

  const deleteItem = (id: number) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify(items, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `inventory_${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleVoiceNote = (id: number) => {
    const note = voiceNotes[id];
    if (note) {
      alert(`Voice Note: ${note}`);
    } else {
      const newNote = prompt('Add voice note (simulated):');
      if (newNote) {
        setVoiceNotes({...voiceNotes, [id]: newNote});
      }
    }
  };

  return (
    <div className="w-full max-w-none mx-auto p-6 bg-gray-50 min-h-screen">
      <Header />
      <Alerts items={items} />
      
      <Controls
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterDepartment={filterDepartment}
        setFilterDepartment={setFilterDepartment}
        departments={departments}
        onAddItem={() => setShowAddForm(true)}
        onExport={exportData}
        onScan={() => setShowScanner(true)}
      />

      <AddItemForm
        show={showAddForm}
        newItem={newItem}
        setNewItem={setNewItem}
        categories={categories}
        onAdd={handleAddItem}
        onCancel={() => setShowAddForm(false)}
      />

      <ScannerModal
        show={showScanner}
        scanResult={scanResult}
        setScanResult={setScanResult}
        items={items}
        onScan={quickConsume}
        onClose={() => setShowScanner(false)}
      />

      <InventoryTable
        items={filteredItems}
        voiceNotes={voiceNotes}
        onUpdateQuantity={updateQuantity}
        onQuickConsume={quickConsume}
        onDeleteItem={deleteItem}
        onVoiceNote={handleVoiceNote}
      />

      <SummaryStats items={items} voiceNotes={voiceNotes} />
      
      <FloatingActionButton onClick={() => setShowScanner(true)} />
    </div>
  );
};

export default InventorySystem; 