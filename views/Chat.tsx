
import React, { useState } from 'react';
import { AppView } from '../types';
import { Search, Send, Plus, Phone, Video, Info } from 'lucide-react';

interface ChatProps {
  setView: (view: AppView) => void;
}

const Chat: React.FC<ChatProps> = ({ setView }) => {
  const [activeChat, setActiveChat] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const contacts = [
    { name: 'Elena Rusu', status: 'Online', avatar: 'https://picsum.photos/seed/elena/100', lastMsg: 'Sent you 500 MDL' },
    { name: 'Adrian Cebotari', status: 'Active 2h ago', avatar: 'https://picsum.photos/seed/adrian/100', lastMsg: 'Did you pay the bill?' },
    { name: 'Cristina Rotaru', status: 'Online', avatar: 'https://picsum.photos/seed/cristina/100', lastMsg: 'Thanks!' },
    { name: 'Mihai Sandu', status: 'Offline', avatar: 'https://picsum.photos/seed/mihai/100', lastMsg: 'Call me later' },
  ];

  const messages = [
    { from: 'me', text: 'Hey, I just sent the money for dinner.', time: '10:05' },
    { from: 'them', text: 'Got it! Thanks for being so fast.', time: '10:06' },
    { from: 'them', text: 'MoBank is really quick for transfers.', time: '10:06' },
  ];

  if (activeChat !== null) {
    const chatUser = contacts[activeChat];
    return (
      <div className="fixed inset-0 bg-black md:relative md:inset-auto md:h-[600px] flex flex-col animate-in slide-in-from-right-4 duration-300">
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/50 backdrop-blur-xl">
          <div className="flex items-center space-x-3">
            <button onClick={() => setActiveChat(null)} className="md:hidden p-2 -ml-2">
              <Plus className="rotate-45" />
            </button>
            <img src={chatUser.avatar} className="w-10 h-10 rounded-full" alt="user" />
            <div>
              <p className="font-bold text-sm">{chatUser.name}</p>
              <p className="text-xs text-green-400">{chatUser.status}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Phone size={18} className="text-gray-400" />
            <Video size={18} className="text-gray-400" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl ${
                msg.from === 'me' 
                  ? 'bg-purple-600 text-white rounded-tr-none' 
                  : 'bg-white/10 text-gray-200 rounded-tl-none'
              }`}>
                <p className="text-sm">{msg.text}</p>
                <p className="text-[10px] text-white/50 mt-1 text-right">{msg.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-black/50 border-t border-white/10">
          <div className="flex items-center space-x-3 bg-white/5 rounded-2xl p-2 pr-4">
            <button className="p-2 text-purple-400">
              <Plus size={20} />
            </button>
            <input 
              type="text" 
              placeholder="Type a message or send money..." 
              className="bg-transparent flex-1 py-2 focus:outline-none text-sm"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button className="p-2 bg-purple-600 rounded-xl">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black neon-text">MoChat</h1>
        <button className="p-3 bg-purple-600 rounded-2xl shadow-[0_0_15px_rgba(168,85,247,0.3)]">
          <Plus size={20} />
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
        <input 
          type="text" 
          placeholder="Search MoBank users..."
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-purple-500"
        />
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-bold text-gray-500 px-2 mb-3">CONVERSATIONS</h3>
        {contacts.map((contact, i) => (
          <button 
            key={i} 
            onClick={() => setActiveChat(i)}
            className="w-full flex items-center space-x-4 p-4 hover:bg-white/5 rounded-2xl transition-all group"
          >
            <div className="relative">
              <img src={contact.avatar} className="w-14 h-14 rounded-2xl object-cover" alt={contact.name} />
              {contact.status === 'Online' && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-black rounded-full" />
              )}
            </div>
            <div className="flex-1 text-left">
              <div className="flex justify-between items-center">
                <p className="font-bold group-hover:text-purple-400 transition-colors">{contact.name}</p>
                <span className="text-[10px] text-gray-600">10:05 AM</span>
              </div>
              <p className="text-xs text-gray-500 truncate">{contact.lastMsg}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-purple-600/10 border border-purple-500/20 rounded-2xl p-4 flex items-start space-x-3">
        <Info className="text-purple-400 mt-1 flex-shrink-0" size={18} />
        <p className="text-xs text-purple-300 leading-relaxed">
          Transfer money instantly to any MoBank contact for free. Just type the amount in the chat!
        </p>
      </div>
    </div>
  );
};

export default Chat;
