import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Layout/Sidebar';

const CRMLayout = () => {
    return (
        <div className="app">
            <Sidebar />
            <div className="main-content">
                <Outlet />
            </div>
        </div>
    );
};

export default CRMLayout;
