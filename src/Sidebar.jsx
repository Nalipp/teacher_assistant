import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-content">
        <div className="logo-section">
          {/* Space reserved for future logo */}
        </div>
        <div className="nav-section">
          <button className="nav-button active">
            <img 
              src="http://localhost:3845/assets/be42924ddb1c4951e0d396f3a03301109d1697bb.svg" 
              alt="Home" 
              width="24" 
              height="24"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;