
import React from 'react';
import { User } from '../types';
import { DashboardIcon, InventoryIcon, GeneratorIcon, ReportIcon, SettingsIcon, LogoutIcon } from './common/Icons';

interface LayoutProps {
    currentUser: User;
    logout: () => void;
    activePage: string;
    setActivePage: (page: string) => void;
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentUser, logout, activePage, setActivePage, children }) => {
    const navItems = [
        { id: 'dashboard', label: 'الرئيسية', icon: DashboardIcon },
        { id: 'inventory', label: 'المخزون', icon: InventoryIcon },
        { id: 'generators', label: 'المولدات', icon: GeneratorIcon },
        { id: 'reports', label: 'التقارير', icon: ReportIcon },
        { id: 'settings', label: 'الإعدادات', icon: SettingsIcon },
    ];

    const getPageTitle = () => {
        return navItems.find(item => item.id === activePage)?.label || 'لوحة التحكم';
    };

    const BottomNavItem: React.FC<{ item: typeof navItems[0] }> = ({ item }) => (
        <button
            onClick={() => setActivePage(item.id)}
            className="inline-flex flex-col items-center justify-center px-5 hover:bg-gray-50 dark:hover:bg-gray-800 group w-full"
        >
            <item.icon className={`w-6 h-6 mb-1 ${activePage === item.id ? 'text-blue-600 dark:text-blue-500' : 'text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-500'}`} />
            <span className={`text-xs ${activePage === item.id ? 'text-blue-600 dark:text-blue-500' : 'text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-500'}`}>{item.label}</span>
        </button>
    );

    return (
        <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">{getPageTitle()}</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">مرحباً, {currentUser.username}</p>
                </div>
                <button onClick={logout} className="text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500">
                    <LogoutIcon className="w-6 h-6" />
                </button>
            </header>

            <main className="flex-grow overflow-y-auto pb-20">
                {children}
            </main>

            <footer className="fixed bottom-0 left-0 z-50 w-full h-16 bg-white border-t border-gray-200 dark:bg-gray-700 dark:border-gray-600">
                <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
                    {navItems.map(item => <BottomNavItem key={item.id} item={item} />)}
                </div>
            </footer>
        </div>
    );
};

export default Layout;
