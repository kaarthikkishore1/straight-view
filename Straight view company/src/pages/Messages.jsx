import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { teamMembers } from '../data/siteData';
import { ID, Query } from 'appwrite';
import { databases, DATABASE_ID, COLLECTIONS, ADMIN_EMAIL_TO_MEMBER } from '../lib/appwrite';
import './Messages.css';

// ── Message service with silent fallback to localStorage ──
const msgService = {
  async send(data) {
    try {
      return await databases.createDocument(DATABASE_ID, COLLECTIONS.MESSAGES, ID.unique(), data);
    } catch (err) {
      console.warn('DB save failed, using localStorage fallback:', err.message);
      const msgs = JSON.parse(localStorage.getItem('sv_messages') || '[]');
      const newMsg = { $id: ID.unique(), ...data, $createdAt: new Date().toISOString() };
      msgs.push(newMsg);
      localStorage.setItem('sv_messages', JSON.stringify(msgs));
      return newMsg;
    }
  },

  async list() {
    try {
      const res = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES, [
        Query.orderDesc('$createdAt'),
        Query.limit(200),
      ]);
      // Merge with any localStorage messages
      const localMsgs = JSON.parse(localStorage.getItem('sv_messages') || '[]');
      const dbIds = new Set(res.documents.map(d => d.$id));
      const uniqueLocal = localMsgs.filter(m => !dbIds.has(m.$id));
      return [...res.documents, ...uniqueLocal];
    } catch (err) {
      console.warn('DB fetch failed, using localStorage:', err.message);
      return JSON.parse(localStorage.getItem('sv_messages') || '[]');
    }
  },
};

export default function Messages() {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const chatEndRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Pre-select member from navigation state (from Contact page)
  useEffect(() => {
    if (location.state?.selectedMember) {
      const incoming = location.state.selectedMember;
      // Find the full member object from teamMembers
      const found = teamMembers.find(m => m.id === incoming.id || m.name === incoming.name);
      if (found) {
        setSelectedMember(found);
      } else {
        setSelectedMember(incoming);
      }
      // Clear the state so it doesn't persist on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Load messages
  useEffect(() => {
    if (isAuthenticated) loadMessages();
  }, [isAuthenticated]);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedMember]);

  const loadMessages = async () => {
    setLoading(true);
    try {
      const all = await msgService.list();
      setMessages(all);
    } catch {
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  // Get messages for a specific member conversation
  const getMemberMessages = (memberName) => {
    return messages
      .filter(m =>
        // User's own messages TO this team member
        (m.toMember === memberName && m.senderId === user?.id) ||
        // Admin's replies: senderName or replyAsMember matches the team member, and toMember is the current user
        (m.senderRole === 'admin' && (m.replyAsMember === memberName || m.senderName === memberName) && m.toMember === user?.name)
      )
      .sort((a, b) => new Date(a.$createdAt) - new Date(b.$createdAt));
  };

  // Check if member has unread replies
  const getUnreadCount = (memberName) => {
    return messages.filter(
      m => m.senderRole === 'admin' && (m.replyAsMember === memberName || m.senderName === memberName) && m.toMember === user?.name && m.status === 'unread'
    ).length;
  };

  // ── USER: Send message to a team member ──
  const handleSend = async () => {
    if (!input.trim() || !selectedMember) return;
    setSending(true);
    try {
      await msgService.send({
        senderId: user.id,
        senderName: user.name,
        senderEmail: user.email,
        senderRole: user.role,
        toMember: selectedMember.name,
        message: input.trim(),
        status: 'unread',
      });
      setInput('');
      setSent(true);
      setTimeout(() => setSent(false), 2000);
      await loadMessages();
    } catch (err) {
      console.error('Send failed:', err);
    } finally {
      setSending(false);
    }
  };

  // ── ADMIN: Reply to a user message ──
  const handleAdminReply = async (toUser) => {
    if (!input.trim()) return;
    setSending(true);
    // Map admin's email to the exact team member name from siteData
    const memberName = ADMIN_EMAIL_TO_MEMBER[user.email] || user.name;
    try {
      await msgService.send({
        senderId: user.id,
        senderName: memberName,
        senderEmail: user.email,
        senderRole: 'admin',
        toMember: toUser,
        replyAsMember: memberName,
        message: input.trim(),
        status: 'unread',
      });
      setInput('');
      await loadMessages();
    } catch (err) {
      console.error('Reply failed:', err);
    } finally {
      setSending(false);
    }
  };

  const formatTime = (d) => {
    if (!d) return '';
    const date = new Date(d);
    const diff = Date.now() - date.getTime();
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  if (!user) return null;

  // ── ADMIN VIEW: See all user messages grouped by user ──
  if (isAdmin) {
    const userMessages = messages.filter(m => m.senderRole === 'user' || m.toMember);
    const uniqueUsers = [...new Set(userMessages.map(m =>
      m.senderRole === 'user' ? m.senderName : m.toMember
    ).filter(Boolean))];

    const selectedUserMsgs = selectedMember
      ? messages.filter(m =>
          (m.senderName === selectedMember.name) ||
          (m.toMember === selectedMember.name)
        ).sort((a, b) => new Date(a.$createdAt) - new Date(b.$createdAt))
      : [];

    return (
      <div className="messages-page">
        {/* Admin Sidebar - User List */}
        <div className={`msg-sidebar glass-card ${sidebarOpen ? 'open' : ''}`}>
          <div className="msg-sidebar-header">
            <h3>📨 User Messages</h3>
            <button className="msg-sidebar-close" onClick={() => setSidebarOpen(false)}>✕</button>
          </div>
          <div className="msg-list">
            {uniqueUsers.length === 0 ? (
              <div className="msg-empty"><p>No user messages yet</p></div>
            ) : (
              uniqueUsers.map(uName => (
                <div
                  key={uName}
                  className={`msg-item ${selectedMember?.name === uName ? 'active' : ''}`}
                  onClick={() => { setSelectedMember({ name: uName }); setSidebarOpen(false); }}
                >
                  <div className="msg-avatar-wrap">
                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(uName)}&background=a855f7&color=fff&size=40`} alt={uName} />
                  </div>
                  <div className="msg-item-info">
                    <h4>{uName}</h4>
                    <p>Click to view conversation</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Admin Chat Area */}
        <div className="msg-chat">
          <div className="msg-chat-header glass-card">
            <button className="msg-menu-btn" onClick={() => setSidebarOpen(true)}>☰</button>
            {selectedMember ? (
              <>
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(selectedMember.name)}&background=a855f7&color=fff&size=40`} alt="" />
                <div>
                  <h4>{selectedMember.name}</h4>
                  <span className="msg-subject">User Conversation</span>
                </div>
              </>
            ) : (
              <div>
                <h4>Admin Messages</h4>
                <span className="msg-subject">Select a user to view their messages</span>
              </div>
            )}
          </div>

          {selectedMember ? (
            <>
              <div className="msg-chat-body">
                {selectedUserMsgs.map(msg => (
                  <motion.div
                    key={msg.$id}
                    className={`chat-bubble ${msg.senderId === user.id ? 'me' : 'them'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="chat-bubble-header">
                      <strong>{msg.senderName}</strong>
                      <span className="chat-role-badge">{msg.senderRole}</span>
                    </div>
                    <p>{msg.message}</p>
                    <span className="chat-time">{formatTime(msg.$createdAt)}</span>
                  </motion.div>
                ))}
                <div ref={chatEndRef} />
              </div>
              <div className="msg-chat-input">
                <input
                  type="text"
                  placeholder="Type your reply..."
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAdminReply(selectedMember.name)}
                />
                <button onClick={() => handleAdminReply(selectedMember.name)} className="send-btn" disabled={!input.trim() || sending}>➤</button>
              </div>
            </>
          ) : (
            <div className="msg-empty-state">
              <div className="msg-empty-icon">📨</div>
              <h3>Admin Message Center</h3>
              <p>Select a user from the sidebar to view and reply to their messages.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── USER VIEW: Show team members with photos ──
  const currentChat = selectedMember ? getMemberMessages(selectedMember.name) : [];

  return (
    <div className="messages-page">
      {/* Sidebar - Team Members */}
      <div className={`msg-sidebar glass-card ${sidebarOpen ? 'open' : ''}`}>
        <div className="msg-sidebar-header">
          <h3>💬 Our Team</h3>
          <button className="msg-sidebar-close" onClick={() => setSidebarOpen(false)}>✕</button>
        </div>
        <p className="msg-sidebar-hint">Tap a member to chat with them</p>

        <div className="msg-list">
          {teamMembers.map(member => {
            const unread = getUnreadCount(member.name);
            return (
              <div
                key={member.id}
                className={`msg-item ${selectedMember?.id === member.id ? 'active' : ''}`}
                onClick={() => { setSelectedMember(member); setSidebarOpen(false); }}
              >
                <div className="msg-avatar-wrap">
                  <img src={member.img} alt={member.name} />
                  <span className="msg-online-dot"></span>
                </div>
                <div className="msg-item-info">
                  <h4>{member.name}</h4>
                  <p>{member.role}</p>
                </div>
                <div className="msg-item-meta">
                  {unread > 0 && <span className="msg-unread">{unread}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat Area */}
      <div className="msg-chat">
        <div className="msg-chat-header glass-card">
          <button className="msg-menu-btn" onClick={() => setSidebarOpen(true)}>☰</button>
          {selectedMember ? (
            <>
              <img src={selectedMember.img} alt={selectedMember.name} />
              <div>
                <h4>{selectedMember.name}</h4>
                <span className="msg-subject">{selectedMember.role}</span>
              </div>
            </>
          ) : (
            <div>
              <h4>Messages</h4>
              <span className="msg-subject">Select a team member to start chatting</span>
            </div>
          )}
        </div>

        {selectedMember ? (
          <>
            <div className="msg-chat-body">
              {currentChat.length === 0 ? (
                <div className="msg-chat-welcome">
                  <img src={selectedMember.img} alt={selectedMember.name} className="msg-welcome-avatar" />
                  <h3>{selectedMember.name}</h3>
                  <p className="msg-welcome-role">{selectedMember.role}</p>
                  <p className="msg-welcome-text">Send a message and {selectedMember.name.split(' ')[0]} will get back to you!</p>
                </div>
              ) : (
                currentChat.map(msg => (
                  <motion.div
                    key={msg.$id}
                    className={`chat-bubble ${msg.senderId === user.id ? 'me' : 'them'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="chat-bubble-header">
                      <strong>{msg.senderName}</strong>
                    </div>
                    <p>{msg.message}</p>
                    <span className="chat-time">{formatTime(msg.$createdAt)}</span>
                  </motion.div>
                ))
              )}
              {sent && (
                <motion.div className="msg-sent-toast" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  ✅ Message sent!
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="msg-chat-input">
              <input
                type="text"
                placeholder={`Message ${selectedMember.name.split(' ')[0]}...`}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend} className="send-btn" disabled={!input.trim() || sending}>
                ➤
              </button>
            </div>
          </>
        ) : (
          <div className="msg-empty-state">
            <div className="msg-empty-icon">💬</div>
            <h3>Chat with Our Team</h3>
            <p>Select a team member from the sidebar to send them a message. They'll respond to your query!</p>
            <div className="msg-team-preview">
              {teamMembers.slice(0, 5).map(m => (
                <img
                  key={m.id}
                  src={m.img}
                  alt={m.name}
                  className="msg-preview-avatar"
                  title={m.name}
                  onClick={() => setSelectedMember(m)}
                />
              ))}
              <span className="msg-preview-more" onClick={() => setSidebarOpen(true)}>+{teamMembers.length - 5} more</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
