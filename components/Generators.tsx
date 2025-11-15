
import React, { useState } from 'react';
import { AppData, GeneratorLog, DieselDispenseOrder } from '../types';
import { PlusCircleIcon, DispenseIcon } from './common/Icons';

interface GeneratorsProps {
    data: AppData;
    setData: React.Dispatch<React.SetStateAction<AppData>>;
}

const Generators: React.FC<GeneratorsProps> = ({ data, setData }) => {
    const [showForm, setShowForm] = useState(false);
    const [formState, setFormState] = useState({
        date: new Date().toISOString().split('T')[0],
        generatorId: 'G1',
        previousReading: 0,
        currentReading: 0,
    });
    const [showDispenseForm, setShowDispenseForm] = useState(false);
    const [dispenseFormState, setDispenseFormState] = useState({
        amount: 0,
        notes: '',
    });

    const sortedLogs = [...data.generatorLogs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const sortedDispenseOrders = [...data.dieselDispenseOrders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: Number(value) || value }));
    };
    
    const handleDispenseInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setDispenseFormState(prev => ({ ...prev, [name]: name === 'amount' ? Number(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { date, generatorId, previousReading, currentReading } = formState;

        if (currentReading <= previousReading) {
            alert("القراءة الحالية يجب أن تكون أكبر من السابقة.");
            return;
        }

        const readingDiff = currentReading - previousReading;
        // Assuming a simple consumption ratio, e.g., 0.3 liters per kWh. This should be configured in settings.
        const dieselConsumed = readingDiff * 0.3; 
        
        const newLog: GeneratorLog = {
            id: `gl${Date.now()}`,
            date,
            generatorId,
            previousReading,
            currentReading,
            dieselConsumed: parseFloat(dieselConsumed.toFixed(2)),
            powerProduced: readingDiff,
        };

        const dieselItem = data.inventory.find(item => item.name === 'ديزل');
        if (!dieselItem || dieselItem.quantity < newLog.dieselConsumed) {
            alert("كمية الديزل في المخزون غير كافية.");
            return;
        }

        setData(prevData => ({
            ...prevData,
            generatorLogs: [newLog, ...prevData.generatorLogs],
            inventory: prevData.inventory.map(item => 
                item.name === 'ديزل' 
                ? { ...item, quantity: item.quantity - newLog.dieselConsumed, lastUpdated: new Date().toISOString() } 
                : item
            ),
        }));
        
        setShowForm(false);
        setFormState({ date: new Date().toISOString().split('T')[0], generatorId: 'G1', previousReading: 0, currentReading: 0 });
    };

    const handleDispenseSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { amount, notes } = dispenseFormState;

        if (amount <= 0) {
            alert("الكمية يجب أن تكون أكبر من صفر.");
            return;
        }

        const dieselItem = data.inventory.find(item => item.name === 'ديزل');
        if (!dieselItem || dieselItem.quantity < amount) {
            alert("كمية الديزل في المخزون غير كافية لإتمام عملية الصرف.");
            return;
        }

        const newDispenseOrder: DieselDispenseOrder = {
            id: `ddo-${Date.now()}`,
            date: new Date().toISOString(),
            amount,
            notes,
        };
        
        setData(prevData => ({
            ...prevData,
            dieselDispenseOrders: [newDispenseOrder, ...prevData.dieselDispenseOrders],
            inventory: prevData.inventory.map(item =>
                item.name === 'ديزل'
                ? { ...item, quantity: item.quantity - amount, lastUpdated: new Date().toISOString() }
                : item
            ),
        }));

        setShowDispenseForm(false);
        setDispenseFormState({ amount: 0, notes: '' });
    };


    return (
        <div className="p-4 space-y-6">
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md m-4">
                        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">إضافة سجل مولد جديد</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">التاريخ</label>
                                <input type="date" name="date" value={formState.date} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">معرف المولد</label>
                                <input type="text" name="generatorId" value={formState.generatorId} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
                            </div>
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">القراءة السابقة (kWh)</label>
                                <input type="number" name="previousReading" value={formState.previousReading} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
                            </div>
                             <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">القراءة الحالية (kWh)</label>
                                <input type="number" name="currentReading" value={formState.currentReading} onChange={handleInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required />
                            </div>
                            <div className="flex justify-end space-x-2 space-x-reverse">
                                <button type="button" onClick={() => setShowForm(false)} className="text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700">إلغاء</button>
                                <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">حفظ</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            
            {showDispenseForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md m-4">
                        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">إنشاء أمر صرف ديزل</h2>
                        <form onSubmit={handleDispenseSubmit} className="space-y-4">
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">الكمية (لتر)</label>
                                <input type="number" name="amount" value={dispenseFormState.amount} onChange={handleDispenseInputChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white" required min="1" />
                            </div>
                            <div>
                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">ملاحظات (اختياري)</label>
                                <textarea name="notes" value={dispenseFormState.notes} onChange={handleDispenseInputChange} rows={3} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"></textarea>
                            </div>
                            <div className="flex justify-end space-x-2 space-x-reverse">
                                <button type="button" onClick={() => setShowDispenseForm(false)} className="text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700">إلغاء</button>
                                <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">صرف</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">سجل مراقبة المولدات</h2>
              <button onClick={() => setShowDispenseForm(true)} className="inline-flex items-center px-4 py-2 bg-orange-500 text-white font-semibold rounded-lg shadow-md hover:bg-orange-600">
                  <DispenseIcon className="w-5 h-5 me-2" />
                  أمر صرف ديزل
              </button>
            </div>

            <div className="overflow-x-auto relative shadow-md sm:rounded-lg">
                <table className="w-full text-sm text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="py-3 px-6">التاريخ</th>
                            <th scope="col" className="py-3 px-6">المولد</th>
                            <th scope="col" className="py-3 px-6">المستهلك (لتر)</th>
                            <th scope="col" className="py-3 px-6">الإنتاج (kWh)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedLogs.map(log => (
                            <tr key={log.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <th scope="row" className="py-4 px-6 font-medium text-gray-900 whitespace-nowrap dark:text-white">{log.date}</th>
                                <td className="py-4 px-6">{log.generatorId}</td>
                                <td className="py-4 px-6 text-red-500 font-semibold">{log.dieselConsumed}</td>
                                <td className="py-4 px-6 text-green-500 font-semibold">{log.powerProduced}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">سجل أوامر صرف الديزل</h2>
              <div className="overflow-x-auto relative shadow-md sm:rounded-lg">
                <table className="w-full text-sm text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="py-3 px-6">التاريخ والوقت</th>
                            <th scope="col" className="py-3 px-6">الكمية (لتر)</th>
                            <th scope="col" className="py-3 px-6">ملاحظات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedDispenseOrders.length > 0 ? sortedDispenseOrders.map(order => (
                            <tr key={order.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <th scope="row" className="py-4 px-6 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    {new Date(order.date).toLocaleString('ar-EG')}
                                </th>
                                <td className="py-4 px-6 text-red-500 font-semibold">{order.amount}</td>
                                <td className="py-4 px-6">{order.notes || '-'}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={3} className="text-center py-4">
                                    لا توجد أوامر صرف حتى الآن.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
              </div>
            </div>
            
            <button onClick={() => setShowForm(true)} className="fixed bottom-24 right-4 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 z-30">
                <PlusCircleIcon className="w-8 h-8" />
            </button>
        </div>
    );
};

export default Generators;
