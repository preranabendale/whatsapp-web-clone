import React, { useState } from "react";
import AppNav from "./components/AppNav";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

import {
  FaPhoneAlt,
  FaVideo,
  FaPlus,
  FaUsers,
  FaArchive,
  FaSearch,
  FaEllipsisV,
  FaCamera,
  FaCircle,
  FaArrowDown,
  FaArrowUp,
  FaUserCircle,
  FaEdit,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaComments
} from "react-icons/fa";

import "./App.css";

const calls = [
  { name: "Rahul Sharma", time: "Today, 10:30 AM", type: "Incoming" },
  { name: "Priya Patil", time: "Today, 9:15 AM", type: "Outgoing" },
  { name: "Amit Kumar", time: "Yesterday, 8:45 PM", type: "Missed" },
  { name: "Sneha Joshi", time: "Yesterday, 5:20 PM", type: "Incoming" },
  { name: "Akash More", time: "Monday, 11:10 AM", type: "Outgoing" }
];

const statuses = [
  { name: "Rahul Sharma", time: "Today, 10:15 AM", color: "#128C7E" },
  { name: "Priya Patil", time: "Today, 9:30 AM", color: "#E09F3E" },
  { name: "Amit Kumar", time: "Today, 8:45 AM", color: "#5C7AEA" },
  { name: "Sneha Joshi", time: "Yesterday, 7:20 PM", color: "#D46A91" }
];

const communities = [
  { name: "College Friends", members: "25 members", icon: "🎓" },
  { name: "MCA Students", members: "40 members", icon: "📚" },
  { name: "Project Team", members: "12 members", icon: "💻" },
  { name: "Family Group", members: "18 members", icon: "🏠" }
];

const archived = [
  { name: "Old Friends Group", message: "See you tomorrow!", time: "Yesterday" },
  { name: "Study Group", message: "Notes shared", time: "Monday" },
  { name: "Project Discussion", message: "Thank you!", time: "Sunday" }
];

function Avatar({ name, color }) {
  return (
    <div className="pro-avatar" style={{ background: color || "#d9fdd3" }}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

function ProfilePage() {
  return (
    <div className="profile-sidebar">
      <div className="profile-cover" />

      <div className="profile-card">
        <div className="profile-photo">
          <FaUserCircle />
        </div>

        <h2>Prerana Bendale</h2>
        <p className="profile-subtitle">WhatsApp Profile</p>

        <div className="profile-info">
          <div>
            <FaUserCircle />
            <span><small>Name</small>Prerana Bendale</span>
            <FaEdit className="profile-edit-icon" />
          </div>

          <div>
            <FaPhone />
            <span><small>Phone</small>Add your phone number</span>
          </div>

          <div>
            <FaEnvelope />
            <span><small>About</small>Available</span>
            <FaEdit className="profile-edit-icon" />
          </div>
        </div>
      </div>
    </div>
  );
}

// The right panel is an informational welcome area, not a second copy of the profile.
function ProfileRightPanel() {
  return (
    <div className="profile-right-content">
      <div className="profile-welcome-panel">
        <div className="profile-welcome-art">
          <div className="profile-welcome-circle">
            <FaUserCircle />
          </div>
          <span className="profile-art-dot dot-one" />
          <span className="profile-art-dot dot-two" />
          <span className="profile-art-dot dot-three" />
        </div>

        <h1>Your profile</h1>
        <p className="profile-welcome-text">
          Your profile helps people recognize and connect with you on WhatsApp.
        </p>

        <div className="profile-help-row">
          <div className="profile-help-icon"><FaEdit /></div>
          <div>
            <strong>Keep your details updated</strong>
            <p>Your name and About information help your contacts know it is you.</p>
          </div>
        </div>

        <div className="profile-help-row">
          <div className="profile-help-icon"><FaLock /></div>
          <div>
            <strong>Your privacy matters</strong>
            <p>You can manage who sees your personal information in Settings.</p>
          </div>
        </div>

        <div className="profile-welcome-footer">
          <FaComments />
          <span>WhatsApp Web Clone</span>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ activeTab }) {
  const [search, setSearch] = useState("");
  const searchText = search.toLowerCase();

  const filteredCalls = calls.filter(item => item.name.toLowerCase().includes(searchText));
  const filteredStatuses = statuses.filter(item => item.name.toLowerCase().includes(searchText));
  const filteredCommunities = communities.filter(item => item.name.toLowerCase().includes(searchText));
  const filteredArchived = archived.filter(item => item.name.toLowerCase().includes(searchText));

  return (
    <div className="pro-dashboard">
      <div className="pro-sidebar">
        <div className="pro-header">
          <h2>{activeTab}</h2>
          <div className="pro-header-actions">
            <button type="button" title="New"><FaPlus /></button>
            <button type="button" title="More"><FaEllipsisV /></button>
          </div>
        </div>

        <div className="pro-search">
          <FaSearch />
          <input
            placeholder={`Search ${activeTab.toLowerCase()}...`}
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>

        {activeTab === "Calls" && (
          <>
            <div className="pro-section-heading">
              <span>Recent calls</span>
              <button type="button" className="pro-link">Clear calls</button>
            </div>
            {filteredCalls.map((call, index) => (
              <div className="pro-list-item" key={call.name}>
                <Avatar name={call.name} color={["#d9e8fc", "#f9dfdf", "#e8e0fa"][index % 3]} />
                <div className="pro-item-info">
                  <strong>{call.name}</strong>
                  <p>
                    {call.type === "Incoming" ? <FaArrowDown className="call-in" /> :
                      call.type === "Outgoing" ? <FaArrowUp className="call-out" /> :
                        <FaPhoneAlt className="call-missed" />}
                    {call.time}
                  </p>
                </div>
                <button type="button" className="pro-action" title="Voice call"><FaPhoneAlt /></button>
                <button type="button" className="pro-action" title="Video call"><FaVideo /></button>
              </div>
            ))}
          </>
        )}

        {activeTab === "Status" && (
          <>
            <div className="pro-section-heading">Status updates</div>
            <div className="pro-list-item">
              <div className="my-status">
                <Avatar name="P" />
                <span><FaPlus /></span>
              </div>
              <div className="pro-item-info">
                <strong>My Status</strong>
                <p>Tap to add status update</p>
              </div>
              <button type="button" className="pro-action" title="Add status"><FaCamera /></button>
            </div>
            <div className="pro-section-heading">Recent updates</div>
            {filteredStatuses.map(status => (
              <div className="pro-list-item" key={status.name}>
                <div className="status-ring"><Avatar name={status.name} color={status.color} /></div>
                <div className="pro-item-info">
                  <strong>{status.name}</strong>
                  <p>{status.time}</p>
                </div>
              </div>
            ))}
          </>
        )}

        {activeTab === "Communities" && (
          <>
            <div className="community-create">
              <div className="community-icon"><FaUsers /></div>
              <div><strong>New community</strong><p>Bring groups together</p></div>
              <FaPlus />
            </div>
            <div className="pro-section-heading">Your communities</div>
            {filteredCommunities.map(community => (
              <div className="community-card" key={community.name}>
                <div className="community-emoji">{community.icon}</div>
                <div className="pro-item-info">
                  <strong>{community.name}</strong>
                  <p>{community.members}</p>
                </div>
                <FaEllipsisV className="community-more" />
              </div>
            ))}
          </>
        )}

        {activeTab === "Archived" && (
          <>
            <div className="archive-note">
              <FaArchive />
              <span>These chats are archived. New messages may bring them back to your chat list.</span>
            </div>
            {filteredArchived.map(chat => (
              <div className="pro-list-item" key={chat.name}>
                <Avatar name={chat.name} />
                <div className="pro-item-info">
                  <strong>{chat.name}</strong>
                  <p>{chat.message}</p>
                </div>
                <span className="pro-time">{chat.time}</span>
              </div>
            ))}
          </>
        )}

        {activeTab === "Profile" && <ProfilePage />}
        {activeTab === "Media" && <div className="pro-section-heading">Shared media</div>}
        {activeTab === "Settings" && <div className="pro-section-heading">Settings</div>}
      </div>

      <div className="pro-empty">
        {activeTab === "Profile" ? (
          <ProfileRightPanel />
        ) : (
          <>
            <div className="pro-empty-icon">
              {activeTab === "Calls" && <FaPhoneAlt />}
              {activeTab === "Status" && <FaCircle />}
              {activeTab === "Communities" && <FaUsers />}
              {activeTab === "Archived" && <FaArchive />}
              {activeTab === "Media" && <FaCamera />}
              {activeTab === "Settings" && <FaEdit />}
            </div>
            <h2>{activeTab}</h2>
            <p>Welcome to {activeTab}</p>
            <span>WhatsApp Web Clone</span>
          </>
        )}
      </div>
    </div>
  );
}

function App() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [activeTab, setActiveTab] = useState("Chats");

  const handleTabChange = tab => {
    setActiveTab(tab);
    setSelectedChat(null);
  };

  return (
    <div className="app">
      <AppNav activeTab={activeTab} setActiveTab={handleTabChange} />

      {activeTab === "Chats" ? (
        <>
          <Sidebar setSelectedChat={setSelectedChat} selectedChat={selectedChat} />
          <ChatWindow selectedChat={selectedChat} />
        </>
      ) : (
        <Dashboard activeTab={activeTab} />
      )}
    </div>
  );
}

export default App;
