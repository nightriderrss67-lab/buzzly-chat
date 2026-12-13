import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search, Plus, Settings, Bell, ChevronDown, Hash, Users, Pin, Phone,
  Video, MoreHorizontal, Smile, Gift, Image as ImageIcon, Send,
  CheckCheck, Circle, X, UserPlus, Moon, Sun, Menu
} from 'lucide-react';
import './styles.css';

const conversations = [
  { id: 1, name: 'Design Circle', type: 'room', preview: 'Maya: Anyone up for a...', time: '2m', unread: 3, avatar: 'DC', color: '#9f7aea' },
  { id: 2, name: 'Maya Chen', type: 'dm', preview: 'See you at 5:30!', time: '12m', unread: 0, avatar: 'MC', color: '#ff9f76', online: true },
  { id: 3, name: 'Indie Gamers', type: 'room', preview: 'Leo: New build is live', time: '38m', unread: 1, avatar: 'IG', color: '#67c6a3' },
  { id: 4, name: 'Alex Rivera', type: 'dm', preview: 'That sounds perfect', time: '1h', unread: 0, avatar: 'AR', color: '#6ca6dc', online: true },
  { id: 5, name: 'Weekend Plans', type: 'room', preview: 'Sam: I found a place!', time: '3h', unread: 0, avatar: 'WP', color: '#edb65e' },
];

const initialMessages = [
  { id: 1, user: 'Maya Chen', avatar: 'MC', color: '#ff9f76', text: 'Morning, team! I pushed the latest screens to the workspace.', time: '9:41 AM' },
  { id: 2, user: 'Leo Park', avatar: 'LP', color: '#67c6a3', text: 'Looking good! The new navigation feels much more natural.', time: '9:43 AM', reactions: [{ icon: '🔥', count: 4 }] },
  { id: 3, user: 'Sam Wilson', avatar: 'SW', color: '#edb65e', text: 'I also added a few notes about the mobile states. Would love a second pair of eyes before standup.', time: '9:47 AM' },
  { id: 4, self: true, user: 'You', avatar: 'YN', color: '#7557d9', text: 'Just reviewed it — the hierarchy is so much clearer now. Nice work!', time: '9:52 AM', reactions: [{ icon: '💜', count: 2 }] },
];

function Avatar({ name, color, size = 'normal', online }) {
  return (
    <div className={`avatar ${size}`} style={{ '--avatar': color }}>
      {name}
      {online && <span className="online-dot" />}
    </div>
  );
}

function App() {
  const [activeId, setActiveId] = useState(1);
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');
  const [search, setSearch] = useState('');
  const [dark, setDark] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [mobileChat, setMobileChat] = useState(false);

  const active = conversations.find((item) => item.id === activeId);
  const filtered = conversations.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));

  function sendMessage() {
    if (!draft.trim()) return;
    setMessages([...messages, {
      id: Date.now(), self: true, user: 'You', avatar: 'YN', color: '#7557d9',
      text: draft.trim(), time: 'Now'
    }]);
    setDraft('');
  }

  return (
    <main className={dark ? 'app dark' : 'app'}>
      <aside className={`rail ${mobileNav ? 'open' : ''}`}>
        <button className="brand" aria-label="Buzzly home">
          <span className="brand-mark"><span /></span>
          <span>BUZZLY</span>
        </button>
        <nav className="rail-nav">
          <button className="rail-item active"><Circle size={17} fill="currentColor" /><span>Chats</span></button>
          <button className="rail-item"><Users size={18} /><span>Friends</span></button>
          <button className="rail-item"><Hash size={18} /><span>Rooms</span></button>
          <button className="rail-item"><Bell size={18} /><span>Activity</span></button>
        </nav>
        <div className="rail-bottom">
          <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="profile-button" onClick={() => setShowProfile(true)} aria-label="Open profile">
            <Avatar name="YN" color="#7557d9" size="small" online />
          </button>
        </div>
      </aside>

      <section className="conversation-panel">
        <div className="panel-head">
          <button className="mobile-menu" onClick={() => setMobileNav(!mobileNav)}><Menu size={20} /></button>
          <h2>Messages</h2>
          <button className="add-button" onClick={() => setShowCreate(true)}><Plus size={18} /></button>
        </div>
        <label className="search-box">
          <Search size={16} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search conversations" />
        </label>
        <div className="conversation-list">
          {filtered.map((item) => (
            <button
              key={item.id}
              className={`conversation ${activeId === item.id ? 'selected' : ''}`}
              onClick={() => {
                setActiveId(item.id);
                setMobileChat(true);
              }}
            >
              <Avatar name={item.avatar} color={item.color} online={item.online} />
              <span className="conversation-copy">
                <span className="conversation-top">
                  <strong>{item.name}</strong>
                  <time>{item.time}</time>
                </span>
                <span className="conversation-bottom">
                  <span>{item.preview}</span>
                  {item.unread > 0 && <b>{item.unread}</b>}
                </span>
              </span>
            </button>
          ))}
        </div>
        <button className="explore-button"><Hash size={17} /> Explore public rooms</button>
      </section>

      <section className={`chat ${mobileChat ? 'active-mobile' : ''}`}>
        <header className="chat-head">
          <button className="mobile-back" onClick={() => setMobileChat(false)} aria-label="Back to conversations">
            <ChevronDown size={20} />
          </button>
          <div className="chat-title">
            <Avatar name={active.avatar} color={active.color} size="medium" online={active.online} />
            <div>
              <h1>{active.name}</h1>
              <p>{active.type === 'room' ? '12 members · 4 online' : 'Online now'}</p>
            </div>
          </div>
          <div className="chat-actions">
            <button className="icon-button"><Phone size={18} /></button>
            <button className="icon-button"><Video size={18} /></button>
            <button className="icon-button"><Search size={18} /></button>
            <button className="icon-button"><MoreHorizontal size={19} /></button>
          </div>
        </header>

        <div className="pinned">
          <Pin size={15} fill="currentColor" />
          <div><strong>Pinned</strong><span>Design critique — Thursday, 3 PM</span></div>
          <button><ChevronDown size={16} /></button>
        </div>

        <div className="messages">
          <div className="day-divider"><span>Today</span></div>
          {messages.map((message) => (
            <article key={message.id} className={`message ${message.self ? 'self' : ''}`}>
              {!message.self && <Avatar name={message.avatar} color={message.color} />}
              <div className="message-body">
                <div className="message-meta">
                  <strong>{message.user}</strong>
                  <time>{message.time}</time>
                </div>
                <div className="bubble">{message.text}</div>
                {message.reactions && (
                  <div className="reactions">
                    {message.reactions.map((reaction, index) => (
                      <button key={index}>{reaction.icon} <span>{reaction.count}</span></button>
                    ))}
                    <button className="add-reaction"><Smile size={13} /></button>
                  </div>
                )}
                {message.self && <CheckCheck className="read-check" size={14} />}
              </div>
            </article>
          ))}
        </div>

        <footer className="composer">
          <button className="composer-tool"><Plus size={19} /></button>
          <div className="input-wrap">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={`Message ${active.name}`}
            />
            <div className="composer-actions">
              <button><Smile size={18} /></button>
              <button><Gift size={18} /></button>
              <button><ImageIcon size={18} /></button>
            </div>
          </div>
          <button className="send-button" onClick={sendMessage} aria-label="Send message"><Send size={18} /></button>
        </footer>
      </section>

      {showCreate && (
        <div className="modal-backdrop" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowCreate(false)}><X size={18} /></button>
            <div className="modal-icon"><UserPlus size={22} /></div>
            <h2>Start a conversation</h2>
            <p>Create a room or send a direct message.</p>
            <div className="modal-options">
              <button><Hash size={19} /><span><strong>Create public room</strong><small>Bring people together</small></span></button>
              <button><Users size={19} /><span><strong>New direct message</strong><small>Chat one-on-one</small></span></button>
            </div>
          </div>
        </div>
      )}

      {showProfile && (
        <div className="modal-backdrop" onClick={() => setShowProfile(false)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowProfile(false)}><X size={18} /></button>
            <Avatar name="YN" color="#7557d9" size="large" online />
            <h2>Yasmine Noor</h2>
            <p>@yasmine · Available</p>
            <button className="settings-button"><Settings size={17} /> Account settings</button>
          </div>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
