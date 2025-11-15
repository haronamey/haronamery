
import React from 'react';
import { AppData } from '../types';
import { InventoryIcon, GeneratorIcon, ReportIcon } from './common/Icons';

interface DashboardProps {
    data: AppData;
    setActivePage: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ data, setActivePage }) => {
    const diesel = data.inventory.find(item => item.category === 'ديزل');
    const lowStockItems = data.inventory.filter(item => item.quantity <= item.lowStockThreshold);
    const latestLog = data.generatorLogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

    const dieselPercentage = diesel ? (diesel.quantity / (diesel.quantity + (50000 - diesel.quantity))) * 100 : 0;
    
    const Card: React.FC<{ title: string; value: string; subValue?: string; icon: React.ReactNode; onClick?: () => void }> = ({ title, value, subValue, icon, onClick }) => (
        <div 
            className={`bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 flex items-center space-x-4 space-x-reverse ${onClick ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700' : ''}`}
            onClick={onClick}
        >
            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                {icon}
            </div>
            <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
                {subValue && <p className="text-gray-500 dark:text-gray-400 text-xs">{subValue}</p>}
            </div>
        </div>
    );

    return (
        <div className="p-4 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card
                    title="مخزون الديزل"
                    value={`${diesel?.quantity.toLocaleString() || 0} لتر`}
                    icon={<InventoryIcon className="w-8 h-8 text-blue-600 dark:text-blue-400" />}
                    onClick={() => setActivePage('inventory')}
                />
                <Card
                    title="عناصر منخفضة المخزون"
                    value={lowStockItems.length.toString()}
                    subValue="عناصر تحتاج لإعادة تعبئة"
                    icon={<ReportIcon className="w-8 h-8 text-red-600 dark:text-red-400" />}
                    onClick={() => setActivePage('inventory')}
                />
                 <Card
                    title="آخر استهلاك للمولد"
                    value={`${latestLog?.dieselConsumed || 0} لتر`}
                    subValue={`بتاريخ ${latestLog?.date || 'N/A'}`}
                    icon={<GeneratorIcon className="w-8 h-8 text-green-600 dark:text-green-400" />}
                    onClick={() => setActivePage('generators')}
                />
            </div>

            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">مستوى الديزل الحالي</h3>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-8">
                    <div
                        className="bg-blue-600 h-8 rounded-full flex items-center justify-center text-white font-bold"
                        style={{ width: `${dieselPercentage}%` }}
                    >
                       {Math.round(dieselPercentage)}%
                    </div>
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                 <button onClick={() => setActivePage('generators')} className="bg-green-500 text-white p-4 rounded-lg shadow-md flex flex-col items-center justify-center space-y-2">
                    <GeneratorIcon className="w-8 h-8"/>
                    <span className="font-semibold">سجل المولدات</span>
                </button>
                <button onClick={() => setActivePage('reports')} className="bg-yellow-500 text-white p-4 rounded-lg shadow-md flex flex-col items-center justify-center space-y-2">
                    <ReportIcon className="w-8 h-8"/>
                    <span className="font-semibold">التقارير اليومية</span>
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
