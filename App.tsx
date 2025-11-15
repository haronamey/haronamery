
import React, { useState } from 'react';
import { useAppData } from './hooks/useAppData';
import Login from './components/Login';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Generators from './components/Generators';
import Reports from './components/Reports';
import Settings from './components/Settings';

const App: React.FC = () => {
    const { data, setData, currentUser, login, logout, backupData, restoreData } = useAppData();
    const [activePage, setActivePage] = useState('dashboard');

    if (!currentUser) {
        return <Login login={login} />;
    }

    const renderPage = () => {
        switch (activePage) {
            case 'dashboard':
                return <Dashboard data={data} setActivePage={setActivePage} />;
            case 'inventory':
                return <Inventory data={data} setData={setData} />;
            case 'generators':
                return <Generators data={data} setData={setData} />;
            case 'reports':
                return <Reports data={data} />;
            case 'settings':
                return <Settings data={data} currentUser={currentUser} setData={setData} backupData={backupData} restoreData={restoreData} />;
            default:
                return <Dashboard data={data} setActivePage={setActivePage} />;
        }
    };

    return (
        <Layout
            currentUser={currentUser}
            logout={logout}
            activePage={activePage}
            setActivePage={setActivePage}
        >
            {renderPage()}
        </Layout>
    );
};

export default App;
