
import React, { useState, useEffect, useRef } from "react";
import {
  FaSearch,
  FaPaperclip,
  FaMicrophone,
} from "react-icons/fa";
import { IoMdSend } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import EmojiPicker from "emoji-picker-react";

function ChatWindow({ selectedChat }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [showEmoji, setShowEmoji] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    setMessages(selectedChat?.messages || []);
    setShowEmoji(false);
  }, [selectedChat]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!message.trim() || !selectedChat) return;

    const newMessage = {
      id: Date.now(),
      text: message,
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
    setShowEmoji(false);
  };

  const addEmoji = (emojiData) => {
    setMessage((prev) => prev + emojiData.emoji);
  };

  return (
    <div className="chat-window">
      {!selectedChat ? (
        <div className="welcome-screen">
          <h1>WhatsApp Web</h1>
          <p>Select a chat to start messaging.</p>
        </div>
      ) : (
        <>
          <div className="chat-header">
            <div className="user-info">
              <img src={selectedChat.avatar} alt={selectedChat.name} />
              <div>
                <h3>{selectedChat.name}</h3>
                <p>online</p>
              </div>
            </div>

            <div className="chat-header-icons">
              <FaSearch />
              <BsThreeDotsVertical />
            </div>
          </div>

          <div className="messages-container">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message ${
                  msg.sender === "me" ? "sent" : "received"
                }`}
              >
                <span>{msg.text}</span>
                <small>{msg.time}</small>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="message-input">
            <div className="emoji-wrapper">
              <span
                className="input-icon emoji-button"
                onClick={() => setShowEmoji(!showEmoji)}
              >
                😊
              </span>

              {showEmoji && (
                <div className="emoji-picker">
                  <EmojiPicker onEmojiClick={addEmoji} />
                </div>
              )}
            </div>

            <FaPaperclip className="input-icon" />

            <input
              type="text"
              placeholder="Type a message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
            />

            {message.trim() ? (
              <IoMdSend className="send-icon" onClick={sendMessage} />
            ) : (
              <FaMicrophone className="input-icon" />
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default ChatWindow;
