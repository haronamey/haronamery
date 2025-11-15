
import React, { useState } from 'react';
import { AppData, InventoryCategory, InventoryItem } from '../types';
import { PlusCircleIcon } from './common/Icons';

interface InventoryProps {
    data: AppData;
    setData: React.Dispatch<React.SetStateAction<AppData>>;
}

const Inventory: React.FC<InventoryProps> = ({ data, setData }) => {
    const [activeTab, setActiveTab] = useState<InventoryCategory>(InventoryCategory.DIESEL);
    const categories: InventoryCategory[] = Object.values(InventoryCategory);

    const filteredItems = data.inventory.filter(item => item.category === activeTab);

    const ItemCard: React.FC<{ item: InventoryItem }> = ({ item }) => (
        <div className={`p-4 rounded-lg shadow-md ${item.quantity <= item.lowStockThreshold ? 'bg-red-100 dark:bg-red-900/50 border border-red-400' : 'bg-white dark:bg-gray-800'}`}>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{item.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
                </div>
                <div className="text-left">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{item.quantity.toLocaleString()}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.unit}</p>
                </div>
            </div>
            {item.quantity <= item.lowStockThreshold && (
                <p className="text-red-600 dark:text-red-400 text-xs mt-2 font-semibold">تنبيه: مخزون منخفض!</p>
            )}
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">آخر تحديث: {new Date(item.lastUpdated).toLocaleDateString('ar-EG')}</p>
        </div>
    );

    return (
        <div className="p-4">
            <div className="mb-4 border-b border-gray-200 dark:border-gray-700">
                <ul className="flex flex-wrap -mb-px text-sm font-medium text-center text-gray-500 dark:text-gray-400">
                    {categories.map(cat => (
                        <li key={cat} className="me-2">
                            <button
                                onClick={() => setActiveTab(cat)}
                                className={`inline-flex items-center justify-center p-4 border-b-2 rounded-t-lg group ${
                                    activeTab === cat
                                        ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500'
                                        : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
                                }`}
                            >
                                {cat}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className="space-y-4">
                {filteredItems.length > 0 ? (
                    filteredItems.map(item => <ItemCard key={item.id} item={item} />)
                ) : (
                    <p className="text-center text-gray-500 dark:text-gray-400 py-8">لا توجد عناصر في هذا القسم.</p>
                )}
            </div>

            <button className="fixed bottom-24 right-4 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
                <PlusCircleIcon className="w-8 h-8" />
            </button>
        </div>
    );
};

export default Inventory;
