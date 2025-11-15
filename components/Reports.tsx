
import React, { useState, useMemo } from 'react';
import { AppData } from '../types';
import { generateDailyDieselReport, exportReportToCSV, exportReportToPDF } from '../services/reportService';
import { PdfIcon, ExcelIcon } from './common/Icons';

interface ReportsProps {
    data: AppData;
}

const Reports: React.FC<ReportsProps> = ({ data }) => {
    const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0]);

    const report = useMemo(() => {
        const dieselInventory = data.inventory.find(item => item.category === 'ديزل');
        return generateDailyDieselReport(reportDate, data.generatorLogs, dieselInventory);
    }, [reportDate, data.generatorLogs, data.inventory]);

    return (
        <div className="p-4 space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">التقارير اليومية</h2>
            
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                <label htmlFor="reportDate" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">اختر تاريخ التقرير:</label>
                <input
                    type="date"
                    id="reportDate"
                    value={reportDate}
                    onChange={(e) => setReportDate(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">تقرير استهلاك الديزل ليوم: {report.date}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-red-100 dark:bg-red-900/50 p-4 rounded-lg text-center">
                        <p className="text-sm text-red-800 dark:text-red-200">إجمالي المستهلك</p>
                        <p className="text-2xl font-bold text-red-900 dark:text-red-100">{report.totalConsumed.toLocaleString()} لتر</p>
                    </div>
                    <div className="bg-green-100 dark:bg-green-900/50 p-4 rounded-lg text-center">
                        <p className="text-sm text-green-800 dark:text-green-200">إجمالي الإنتاج</p>
                        <p className="text-2xl font-bold text-green-900 dark:text-green-100">{report.totalProduced.toLocaleString()} kWh</p>
                    </div>
                    <div className="bg-blue-100 dark:bg-blue-900/50 p-4 rounded-lg text-center col-span-2">
                        <p className="text-sm text-blue-800 dark:text-blue-200">المخزون المتبقي من الديزل</p>
                        <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{report.remainingStock.toLocaleString()} لتر</p>
                    </div>
                </div>

                <h4 className="font-semibold mb-2 text-gray-800 dark:text-gray-200">تفاصيل السجلات:</h4>
                {report.logs.length > 0 ? (
                    <ul className="space-y-2">
                        {report.logs.map(log => (
                            <li key={log.id} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
                                <strong>{log.generatorId}:</strong> استهلك <span className="font-bold text-red-600">{log.dieselConsumed} لتر</span> وأنتج <span className="font-bold text-green-600">{log.powerProduced} kWh</span>.
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500 dark:text-gray-400">لا توجد سجلات لهذا اليوم.</p>
                )}
                
                <div className="mt-6 flex justify-end space-x-2 space-x-reverse">
                    <button onClick={() => exportReportToCSV(report)} className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700">
                        <ExcelIcon className="w-5 h-5 me-2" />
                        تصدير CSV
                    </button>
                    <button onClick={() => exportReportToPDF(report)} className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700">
                        <PdfIcon className="w-5 h-5 me-2" />
                        تصدير PDF
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Reports;
