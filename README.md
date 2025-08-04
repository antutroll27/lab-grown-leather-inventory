# Lab-Grown Leather Inventory System

A modern, responsive inventory management system built with Next.js, TypeScript, and Tailwind CSS. This application is designed for tracking materials across R&D and Manufacturing departments in a lab-grown leather facility.

## Features

### 🏗️ **Component Architecture**
The application is built with a modular component architecture for maintainability and reusability:

- **Header** - Application title and description
- **Alerts** - Low stock and expiry warnings
- **Controls** - Search, filters, and action buttons
- **AddItemForm** - Form for adding new inventory items
- **ScannerModal** - Barcode scanning interface (simulated)
- **InventoryTable** - Main data display with inline editing
- **SummaryStats** - Key metrics and statistics
- **FloatingActionButton** - Mobile-optimized scan button

### 📊 **Core Functionality**
- **Real-time Inventory Tracking** - Monitor stock levels, locations, and expiry dates
- **Smart Alerts** - Automatic warnings for low stock and expiring items
- **Search & Filter** - Find items by name, category, location, or department
- **Quick Actions** - Increment/decrement quantities, quick consumption
- **Voice Notes** - Add contextual notes to inventory items
- **Data Export** - Export inventory data as JSON
- **Mobile Responsive** - Optimized for both desktop and mobile use

### 🎯 **Business Logic**
- **Department Management** - Separate tracking for R&D and Manufacturing
- **Category Organization** - Growth Media, Cell Lines, Processing, Equipment, etc.
- **Stock Level Monitoring** - Minimum stock alerts with visual indicators
- **Expiry Tracking** - 30-day warning system for expiring items
- **Consumption Logging** - Timestamped consumption tracking

## Project Structure

```
src/
├── app/
│   └── page.tsx                 # Main application entry point
├── components/
│   ├── InventorySystem.tsx      # Main orchestrator component
│   ├── Header.tsx              # Application header
│   ├── Alerts.tsx              # Warning and alert system
│   ├── Controls.tsx            # Search and action controls
│   ├── AddItemForm.tsx         # New item creation form
│   ├── ScannerModal.tsx        # Barcode scanning interface
│   ├── InventoryTable.tsx      # Data table with inline editing
│   ├── SummaryStats.tsx        # Statistics dashboard
│   └── FloatingActionButton.tsx # Mobile scan button
├── types/
│   └── inventory.ts            # TypeScript interfaces
└── data/
    └── sampleData.ts           # Sample inventory data
```

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Modern icon library
- **React Hooks** - State management

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd inventory-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Adding Items
1. Click the "Add Item" button
2. Fill in the required fields (name, category, location, quantity, etc.)
3. Set minimum stock levels and expiry dates
4. Click "Add Item" to save

### Managing Inventory
- **Search**: Use the search bar to find items by name, category, or location
- **Filter**: Use the department dropdown to filter by R&D or Manufacturing
- **Quick Actions**: Use +/- buttons or "Quick -1" for rapid quantity updates
- **Voice Notes**: Click the microphone icon to add contextual notes

### Scanning (Simulated)
1. Click the "Scan" button or floating action button
2. Enter a barcode manually or use the simulated scanner
3. Click "Scan & Consume" to automatically reduce stock

### Exporting Data
- Click the "Export" button to download inventory data as JSON
- File includes all items with current quantities and metadata

## Data Model

### InventoryItem Interface
```typescript
interface InventoryItem {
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
```

### Categories
- Growth Media
- Cell Lines
- Processing
- Equipment
- Consumables
- Raw Materials

### Departments
- R&D
- Manufacturing

## Responsive Design

The application is fully responsive with:
- **Desktop**: Full-featured interface with all controls visible
- **Tablet**: Optimized layout with collapsible controls
- **Mobile**: Touch-friendly interface with floating action button

## Future Enhancements

- **Real Barcode Scanning** - Integration with device camera APIs
- **Database Integration** - Persistent storage with PostgreSQL/MongoDB
- **User Authentication** - Role-based access control
- **Real-time Updates** - WebSocket integration for live updates
- **Advanced Analytics** - Consumption trends and forecasting
- **API Integration** - Connect with ERP systems
- **Offline Support** - PWA capabilities for field use

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the repository or contact the development team.
