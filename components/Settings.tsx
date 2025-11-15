
import React, { useState, useRef } from 'react';
import { AppData, User, Role } from '../types';
import { UserIcon } from './common/Icons';

interface SettingsProps {
    data: AppData;
    currentUser: User;
    setData: React.Dispatch<React.SetStateAction<AppData>>;
    backupData: () => void;
    restoreData: (file: File) => Promise<void>;
}

const Settings: React.FC<SettingsProps> = ({ data, currentUser, setData, backupData, restoreData }) => {
    const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleRestoreClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            try {
                await restoreData(file);
                setStatusMessage({ type: 'success', message: 'تمت استعادة البيانات بنجاح.' });
            } catch (error: any) {
                setStatusMessage({ type: 'error', message: error.message || 'فشل في استعادة البيانات.' });
            }
        }
    };
    
    return (
        <div className="p-4 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">الإعدادات</h2>

            {currentUser.role === Role.ADMIN && (
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                    <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">إدارة المستخدمين</h3>
                    <ul className="space-y-3">
                        {data.users.map(user => (
                            <li key={user.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
                                <div className="flex items-center">
                                    <UserIcon className="w-6 h-6 me-3 text-gray-500 dark:text-gray-400" />
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">{user.username}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{user.role}</p>
                                    </div>
                                </div>
                                <button className="text-sm text-blue-600 dark:text-blue-500 hover:underline">تعديل</button>
                            </li>
                        ))}
                    </ul>
                    <button className="mt-4 w-full text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
                        إضافة مستخدم جديد
                    </button>
                </div>
            )}

            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">إدارة البيانات</h3>
                <div className="space-y-3">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                        قم بعمل نسخة احتياطية من بياناتك بانتظام لتجنب فقدانها. يمكنك استعادة البيانات من ملف نسخة احتياطية في أي وقت.
                    </p>
                    <div className="flex space-x-2 space-x-reverse">
                        <button onClick={backupData} className="w-full text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
                            نسخ احتياطي للبيانات
                        </button>
                        <button onClick={handleRestoreClick} className="w-full text-gray-900 bg-yellow-400 hover:bg-yellow-500 font-medium rounded-lg text-sm px-5 py-2.5 text-center">
                            استعادة البيانات
                        </button>
                        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".json" className="hidden" />
                    </div>
                     {statusMessage && (
                        <div className={`p-4 mt-4 text-sm rounded-lg ${statusMessage.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`} role="alert">
                           {statusMessage.message}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
