
import { GeneratorLog, InventoryItem } from '../types';

export const generateDailyDieselReport = (
    date: string,
    logs: GeneratorLog[],
    dieselInventory: InventoryItem | undefined
) => {
    const dailyLogs = logs.filter(log => log.date === date);

    const totalConsumed = dailyLogs.reduce((sum, log) => sum + log.dieselConsumed, 0);
    const totalProduced = dailyLogs.reduce((sum, log) => sum + log.powerProduced, 0);
    const remainingStock = dieselInventory?.quantity || 0;

    return {
        date,
        totalConsumed,
        totalProduced,
        remainingStock,
        logs: dailyLogs
    };
};

export const exportReportToCSV = (report: ReturnType<typeof generateDailyDieselReport>) => {
    const headers = ["التاريخ", "معرف المولد", "القراءة السابقة", "القراءة الحالية", "الديزل المستهلك (لتر)", "الطاقة المنتجة (kWh)"];
    const rows = report.logs.map(log => [
        log.date,
        log.generatorId,
        log.previousReading,
        log.currentReading,
        log.dieselConsumed,
        log.powerProduced
    ].join(','));

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; // UTF-8 BOM
    csvContent += "تقرير استهلاك الديزل اليومي\n";
    csvContent += `التاريخ: ${report.date}\n`;
    csvContent += `إجمالي المستهلك: ${report.totalConsumed} لتر\n`;
    csvContent += `إجمالي الإنتاج: ${report.totalProduced} kWh\n`;
    csvContent += `المخزون المتبقي: ${report.remainingStock} لتر\n\n`;
    csvContent += headers.join(',') + '\n' + rows.join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `diesel_report_${report.date}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export const exportReportToPDF = (report: ReturnType<typeof generateDailyDieselReport>) => {
    // In a real application, you would use a library like jsPDF here.
    // This is a placeholder to demonstrate the concept.
    alert(`
    تم إنشاء تقرير PDF (محاكاة):
    
    التاريخ: ${report.date}
    إجمالي المستهلك: ${report.totalConsumed} لتر
    إجمالي الإنتاج: ${report.totalProduced} kWh
    المخزون المتبقي: ${report.remainingStock} لتر
    
    (سيتم هنا عرض جدول تفصيلي للمولدات)
    `);
    console.log("PDF Export Data:", report);
};
