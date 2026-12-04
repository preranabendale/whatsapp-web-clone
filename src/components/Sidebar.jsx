
import React, { useState } from "react";
import { FaWhatsapp, FaSearch, FaEllipsisV } from "react-icons/fa";
import { MdChat, MdGroups } from "react-icons/md";
import chats from "../data/chats";

function Sidebar({ setSelectedChat, selectedChat }) {
  const [search, setSearch] = useState("");

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="sidebar">

      {/* Header */}
      <div className="sidebar-header">
        <FaWhatsapp className="whatsapp-logo" />
        <div className="header-icons">
          <MdGroups />
          <MdChat />
          <FaEllipsisV />
        </div>
      </div>

      {/* Search */}
      <div className="search-box">
        <FaSearch />
        <input
          type="text"
          placeholder="Search or start a new chat"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Chat List */}
      <div className="chat-list">
        {filteredChats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-item ${
              selectedChat?.id === chat.id ? "active" : ""
            }`}
            onClick={() => setSelectedChat(chat)}
          >
            <img src={chat.avatar} alt={chat.name} />

            <div className="chat-details">
              <div className="chat-top">
                <h4>{chat.name}</h4>
                <span>{chat.time}</span>
              </div>

              <p>{chat.message}</p>
            </div>
          </div>
        ))}

        {filteredChats.length === 0 && (
          <p className="no-results">No chats found</p>
        )}
      </div>

    </div>
  );
}

export default Sidebar;
