
import React, { useState } from "react";
import AppNav from "./components/AppNav";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import "./App.css";

function App() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [activeTab, setActiveTab] = useState("Chats");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedChat(null);
  };

  return (
    <div className="app">
      <AppNav
        activeTab={activeTab}
        setActiveTab={handleTabChange}
      />

      {activeTab === "Chats" ? (
        <>
          <Sidebar
            setSelectedChat={setSelectedChat}
            selectedChat={selectedChat}
          />

          <ChatWindow selectedChat={selectedChat} />
        </>
      ) : (
        <div className="navigation-page">
          <div className="navigation-content">
            <h2>{activeTab}</h2>
            <p>Welcome to {activeTab}</p>

            <button onClick={() => setActiveTab("Chats")}>
              Back to Chats
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
