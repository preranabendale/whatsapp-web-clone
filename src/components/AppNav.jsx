
import React from "react";
import {
  FaCommentAlt,
  FaPhoneAlt,
  FaCircle,
  FaUsers,
  FaArchive,
  FaImage,
  FaUserCircle,
  FaCog
} from "react-icons/fa";

function AppNav({ activeTab, setActiveTab }) {

  const topItems = [
    { name: "Chats", icon: <FaCommentAlt /> },
    { name: "Calls", icon: <FaPhoneAlt /> },
    { name: "Status", icon: <FaCircle /> },
    { name: "Communities", icon: <FaUsers /> }
  ];

  const bottomItems = [
    { name: "Archived", icon: <FaArchive /> },
    { name: "Media", icon: <FaImage /> },
    { name: "Settings", icon: <FaCog /> },
    { name: "Profile", icon: <FaUserCircle /> }
  ];

  const renderButton = (item) => (
    <button
      key={item.name}
      type="button"
      title={item.name}
      className={`nav-item ${
        activeTab === item.name ? "nav-active" : ""
      }`}
      onClick={() => setActiveTab(item.name)}
    >
      {item.icon}
    </button>
  );

  return (
    <div className="app-nav">
      <div className="nav-top">
        {topItems.map(renderButton)}
      </div>

      <div className="nav-bottom">
        {bottomItems.map(renderButton)}
      </div>
    </div>
  );
}

export default AppNav;
