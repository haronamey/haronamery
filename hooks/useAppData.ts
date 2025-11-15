
import { useState, useEffect } from 'react';
// FIX: Import enums to fix type errors
import { AppData, User, Role, InventoryCategory, PurchaseOrderStatus } from '../types';

const INITIAL_DATA: AppData = {
    users: [
        { id: '1', username: 'admin', password: 'admin', role: Role.ADMIN },
        { id: '2', username: 'user', password: 'user', role: Role.USER },
        { id: '3', username: 'mazen', password: '12344321', role: Role.ADMIN }
    ],
    inventory: [
        // FIX: Use InventoryCategory enum instead of string literal.
        { id: 'd1', name: 'ديزل', category: InventoryCategory.DIESEL, quantity: 50000, unit: 'لتر', lowStockThreshold: 10000, lastUpdated: new Date().toISOString() },
        // FIX: Use InventoryCategory enum instead of string literal.
        { id: 'o1', name: 'زيت محرك 5W-30', category: InventoryCategory.OILS, quantity: 100, unit: 'لتر', lowStockThreshold: 20, lastUpdated: new Date().toISOString() },
        // FIX: Use InventoryCategory enum instead of string literal.
        { id: 'sp1', name: 'فلتر زيت', category: InventoryCategory.SPARE_PARTS, quantity: 50, unit: 'قطعة', lowStockThreshold: 10, lastUpdated: new Date().toISOString() },
        // FIX: Use InventoryCategory enum instead of string literal.
        { id: 'rm1', name: 'ذرة', category: InventoryCategory.RAW_MATERIALS, quantity: 20, unit: 'طن', lowStockThreshold: 5, lastUpdated: new Date().toISOString() },
        // FIX: Use InventoryCategory enum instead of string literal.
        { id: 'rm2', name: 'صويا', category: InventoryCategory.RAW_MATERIALS, quantity: 15, unit: 'طن', lowStockThreshold: 5, lastUpdated: new Date().toISOString() }
    ],
    generatorLogs: [
        { id: 'gl1', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], generatorId: 'G1', previousReading: 12000, currentReading: 12500, dieselConsumed: 150, powerProduced: 750 },
        { id: 'gl2', date: new Date().toISOString().split('T')[0], generatorId: 'G1', previousReading: 12500, currentReading: 13050, dieselConsumed: 165, powerProduced: 825 }
    ],
    purchaseOrders: [
        // FIX: Use PurchaseOrderStatus enum instead of string literal.
        { id: 'po1', itemName: 'فلتر زيت', quantity: 20, unit: 'قطعة', status: PurchaseOrderStatus.PENDING, requestDate: new Date().toISOString().split('T')[0] }
    ],
    productionOrders: [
        { id: 'prod1', productName: 'علف حيواني', quantity: 5, unit: 'طن', orderDate: new Date().toISOString().split('T')[0], status: 'PENDING' }
    ],
    dieselDispenseOrders: [],
};

export const useAppData = () => {
    const [data, setData] = useState<AppData>(() => {
        try {
            const storedData = localStorage.getItem('fuelStationAppData');
            if (storedData) {
                return JSON.parse(storedData);
            }
        } catch (error) {
            console.error('Error parsing data from localStorage', error);
        }
        return INITIAL_DATA;
    });

    const [currentUser, setCurrentUser] = useState<User | null>(() => {
        try {
            const storedUser = sessionStorage.getItem('fuelStationCurrentUser');
            if (storedUser) {
                return JSON.parse(storedUser);
            }
        } catch (error) {
            console.error('Error parsing user from sessionStorage', error);
        }
        return null;
    });

    useEffect(() => {
        try {
            localStorage.setItem('fuelStationAppData', JSON.stringify(data));
        } catch (error) {
            console.error('Error saving data to localStorage', error);
        }
    }, [data]);

    useEffect(() => {
        try {
            if (currentUser) {
                sessionStorage.setItem('fuelStationCurrentUser', JSON.stringify(currentUser));
            } else {
                sessionStorage.removeItem('fuelStationCurrentUser');
            }
        } catch (error) {
            console.error('Error saving user to sessionStorage', error);
        }
    }, [currentUser]);

    const login = (username: string, password_param: string): boolean => {
        const user = data.users.find(u => u.username === username && u.password === password_param);
        if (user) {
            setCurrentUser(user);
            return true;
        }
        return false;
    };

    const logout = () => {
        setCurrentUser(null);
    };
    
    const backupData = () => {
        const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
            JSON.stringify(data, null, 2)
        )}`;
        const link = document.createElement("a");
        link.href = jsonString;
        link.download = `backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    };

    const restoreData = (file: File): Promise<void> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const result = event.target?.result;
                    if (typeof result === 'string') {
                        const restoredData = JSON.parse(result);
                        // Basic validation
                        if (restoredData.users && restoredData.inventory) {
                            setData(restoredData);
                            resolve();
                        } else {
                            reject(new Error('ملف النسخ الاحتياطي غير صالح.'));
                        }
                    }
                } catch (e) {
                    reject(new Error('خطأ في تحليل ملف النسخ الاحتياطي.'));
                }
            };
            reader.onerror = () => reject(new Error('فشل في قراءة الملف.'));
            reader.readAsText(file);
        });
    };


    return {
        data,
        setData,
        currentUser,
        login,
        logout,
        backupData,
        restoreData,
    };
};
