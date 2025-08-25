import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div style={{ display: 'flex' }}>
            <Sidebar />
            <div style={{ marginLeft: '250px', flex: 1 }}>
                <Outlet /> {/* Renders the current page */}
            </div>
        </div>
    );
};

export default Layout;
