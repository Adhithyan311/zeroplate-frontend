import React, { useState } from "react";
import {
  Search,
  Send,
  Paperclip,
  Phone,
  Video,
  ShieldCheck,
  MessageSquare,
  MoreVertical,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";

import "./MessagesPage.css";

const donorConversations = [
  {
    id: 1,
    name: "Kerala Food Bank",
    role: "Verified NGO Partner",
    avatar:
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=120&q=80",
    lastMessage:
      "Thank you for your generous donation! 🙏 180 meals served.",
    time: "11:30 AM",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Arjun Kumar",
    role: "Assigned Volunteer Rescuer",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    lastMessage: "I'm 5 minutes away from your pickup location.",
    time: "11:15 AM",
    unread: 0,
    online: true,
  },
  {
    id: 3,
    name: "Hope Foundation",
    role: "NGO Partner",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    lastMessage: "Will update you once the food is distributed.",
    time: "Yesterday",
    unread: 0,
    online: false,
  },
];

const volunteerConversations = [
  {
    id: 1,
    name: "Grand Palace Hotel",
    role: "Food Donor • Marine Drive",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    lastMessage: "Buffet packages are packed and ready at the back entrance.",
    time: "10:15 AM",
    unread: 1,
    online: true,
  },
  {
    id: 2,
    name: "Anand Haven Orphanage",
    role: "Destination Shelter • Edappally",
    avatar:
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=120&q=80",
    lastMessage: "Thank you Arjun! The children are awaiting the lunch meals.",
    time: "09:40 AM",
    unread: 0,
    online: true,
  },
];

const ngoConversations = [
  {
    id: 1,
    name: "Infopark Corporate Kitchen",
    role: "Corporate Food Donor",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    lastMessage: "100 Packaged Meal Kits ready for afternoon distribution.",
    time: "11:00 AM",
    unread: 3,
    online: true,
  },
  {
    id: 2,
    name: "Ramesh P.",
    role: "Assigned Rescuer • Mini Van",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    lastMessage: "Picked up 50 kg fresh fruit crates. Heading to orphanage now.",
    time: "10:30 AM",
    unread: 0,
    online: true,
  },
];

const adminConversations = [
  {
    id: 1,
    name: "Kerala Food Bank (NGO)",
    role: "Verified NGO Partner",
    avatar:
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=120&q=80",
    lastMessage:
      "Requesting approval for new distribution center in Kadavanthra.",
    time: "10:45 AM",
    unread: 1,
    online: true,
  },
  {
    id: 2,
    name: "Arjun Kumar (Volunteer)",
    role: "Lead Rescuer • Level 4",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    lastMessage: "Completed emergency pickup at Grand Palace Hotel.",
    time: "09:30 AM",
    unread: 0,
    online: true,
  },
  {
    id: 3,
    name: "System Dispatch Operations",
    role: "Automated AI Channel",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    lastMessage: "High-priority alert dispatched to 5 nearby volunteers.",
    time: "Yesterday",
    unread: 0,
    online: true,
  },
];

const sampleChatHistory = [
  {
    id: 1,
    sender: "them",
    text: "Hello! Thank you for coordinating with our team.",
    time: "10:30 AM",
  },
  {
    id: 2,
    sender: "me",
    text: "You're welcome! Happy to help support zero food waste.",
    time: "10:38 AM",
  },
  {
    id: 3,
    sender: "them",
    text: "Everything is set on our end. Will update upon delivery.",
    time: "10:45 AM",
  },
];

function MessagesPage({ conversations, role }) {
  const activeRole =
    role || localStorage.getItem("userRole") || "donor";

  const getRoleConversations = () => {
    if (conversations) return conversations;

    switch (activeRole) {
      case "volunteer":
        return volunteerConversations;
      case "ngo":
        return ngoConversations;
      case "admin":
        return adminConversations;
      default:
        return donorConversations;
    }
  };

  const getRoleHeader = () => {
    switch (activeRole) {
      case "volunteer":
        return {
          title: "Volunteer Rescue Messages",
          subtitle:
            "Coordinate pickup & delivery details with donors and shelter contacts.",
        };

      case "ngo":
        return {
          title: "NGO Operations Messages",
          subtitle:
            "Communicate with food donors, beneficiaries, and assigned volunteers.",
        };

      case "admin":
        return {
          title: "Admin Control Messages",
          subtitle:
            "Platform-wide administrative operations, NGO compliance and dispatch communications.",
        };

      default:
        return {
          title: "Donor Messages",
          subtitle:
            "Direct communication with assigned NGOs and volunteer rescuers.",
        };
    }
  };

  const activeDataset = getRoleConversations();
  const headerInfo = getRoleHeader();

  const [activeChat, setActiveChat] = useState(activeDataset[0]);
  const [chatHistory, setChatHistory] = useState(sampleChatHistory);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!newMessage.trim()) return;

    setChatHistory([
      ...chatHistory,
      {
        id: Date.now(),
        sender: "me",
        text: newMessage,
        time: "Just now",
      },
    ]);

    setNewMessage("");
  };

  return (
    <DashboardLayout
      role={activeRole}
      roleTag={`${activeRole.charAt(0).toUpperCase() + activeRole.slice(1)} Portal`}
    >
      <DashboardContainer maxWidth="max-w-[1450px]">
        <div className="messages-page">
          <div className="messages-header">
            <div>
              <h1>
                {headerInfo.title}

                {activeRole === "admin" ? (
                  <ShieldCheck size={24} />
                ) : (
                  <MessageSquare size={24} />
                )}
              </h1>

              <p>{headerInfo.subtitle}</p>
            </div>
          </div>

          <Card padding="none" className="messages-card">
            <aside className="conversation-sidebar">
              <div className="conversation-search">
                <Search size={17} />

                <input
                  placeholder="Search conversations..."
                  type="text"
                />
              </div>

              <div className="conversation-list">
                {activeDataset.map((chat) => (
                  <div
                    key={chat.id}
                    className={`conversation-item ${
                      activeChat.id === chat.id ? "active" : ""
                    }`}
                    onClick={() => setActiveChat(chat)}
                  >
                    <div className="avatar-wrapper">
                      <img
                        src={chat.avatar}
                        alt={chat.name}
                      />

                      {chat.online && (
                        <span className="online-dot"></span>
                      )}
                    </div>

                    <div className="conversation-content">
                      <div className="conversation-top">
                        <h4>{chat.name}</h4>
                        <span>{chat.time}</span>
                      </div>

                      <p>{chat.lastMessage}</p>

                      <small>{chat.role}</small>
                    </div>

                    {chat.unread > 0 && (
                      <div className="unread-badge">
                        {chat.unread}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </aside>

            <section className="chat-section">
              <div className="chat-header">
                <div className="chat-user">
                  <div className="avatar-wrapper">
                    <img
                      src={activeChat.avatar}
                      alt={activeChat.name}
                    />

                    {activeChat.online && (
                      <span className="online-dot"></span>
                    )}
                  </div>

                  <div>
                    <h3>{activeChat.name}</h3>
                    <p>{activeChat.role}</p>
                  </div>
                </div>

                <div className="chat-actions">
                  <button>
                    <Phone size={18} />
                  </button>

                  <button>
                    <Video size={18} />
                  </button>

                  <button>
                    <MoreVertical size={18} />
                  </button>
                </div>
              </div>

              <div className="chat-body">
                {chatHistory.map((message) => (
                  <div
                    key={message.id}
                    className={`message-row ${
                      message.sender === "me"
                        ? "sent"
                        : "received"
                    }`}
                  >
                    <div className="message-bubble">
                      <p>{message.text}</p>

                      <span>{message.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <form
                className="chat-input"
                onSubmit={handleSendMessage}
              >
                <button type="button">
                  <Paperclip size={18} />
                </button>

                <input
                  type="text"
                  value={newMessage}
                  placeholder="Type your message..."
                  onChange={(e) =>
                    setNewMessage(e.target.value)
                  }
                />

                <button type="submit" className="send-btn">
                  <Send size={18} />
                </button>
              </form>
            </section>
          </Card>
        </div>
      </DashboardContainer>
    </DashboardLayout>
  );
}

export default MessagesPage;