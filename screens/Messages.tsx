
import React from 'react';
import { Search, ChevronRight, Menu } from 'lucide-react';
import { MESSAGE_THREADS } from '../constants';

interface MessagesProps {
  onThreadClick: (doctorId: string) => void;
  onOpenMenu: () => void;
}

const Messages: React.FC<MessagesProps> = ({ onThreadClick, onOpenMenu }) => {
  return (
    <div className="min-h-screen bg-[#F0F9F8] pt-12 px-6 pb-24">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-extrabold text-slate-800">Messages</h2>
        <button 
          onClick={onOpenMenu}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#4FD1C5] shadow-sm active:scale-90 transition-all border border-teal-50"
        >
          <Menu size={20} />
        </button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-3.5 text-slate-300" size={20} />
        <input 
          type="text" 
          placeholder="Search chat..." 
          className="w-full bg-white py-3.5 pl-12 pr-4 rounded-2xl shadow-sm border-none focus:ring-2 focus:ring-[#4FD1C5] outline-none"
        />
      </div>

      <div className="space-y-4">
        {MESSAGE_THREADS.map(thread => (
          <button 
            key={thread.id}
            onClick={() => onThreadClick(thread.doctorId)}
            className="w-full bg-white p-4 rounded-3xl flex items-center gap-4 shadow-sm active:scale-[0.98] transition-all text-left"
          >
            <div className="relative">
              <img src={thread.imageUrl} className="w-14 h-14 rounded-2xl object-cover" alt={thread.doctorName} />
              {thread.unread && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-slate-800 truncate">{thread.doctorName}</h4>
                <span className="text-[10px] font-bold text-slate-300">{thread.time}</span>
              </div>
              <p className={`text-xs truncate ${thread.unread ? 'text-slate-800 font-bold' : 'text-slate-400'}`}>
                {thread.lastMessage}
              </p>
            </div>
            <ChevronRight size={18} className="text-slate-200" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Messages;
