
import React from 'react';
import { X, Shield, FileText, CreditCard, Settings, HelpCircle, LogOut, ChevronRight, Award } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Sidebar Content */}
      <div 
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-[70] shadow-2xl transition-transform duration-500 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="pt-16 px-6 pb-8 bg-gradient-to-br from-[#4FD1C5]/10 to-transparent relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <button 
              onClick={onClose}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-400 shadow-sm active:scale-90 transition-transform"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="flex items-center gap-3 mb-4">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200&h=200" 
              className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-md"
              alt="User"
            />
            <div>
              <h4 className="font-bold text-slate-800">Alex Johnson</h4>
              <div className="flex items-center gap-1 text-[10px] font-bold text-[#4FD1C5] uppercase tracking-wider">
                <Award size={12} />
                <span>Premium Member</span>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {[
            { icon: Shield, label: 'Health Vault', color: 'text-blue-500', bg: 'bg-blue-50' },
            { icon: FileText, label: 'Lab Reports', color: 'text-orange-500', bg: 'bg-orange-50' },
            { icon: CreditCard, label: 'Insurance Plans', color: 'text-purple-500', bg: 'bg-purple-50' },
            { icon: Settings, label: 'Settings', color: 'text-slate-500', bg: 'bg-slate-100' },
            { icon: HelpCircle, label: 'Support Center', color: 'text-teal-500', bg: 'bg-teal-50' },
          ].map((item, i) => (
            <button 
              key={i}
              className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 active:scale-[0.98] transition-all group"
            >
              <div className={`w-10 h-10 ${item.bg} ${item.color} rounded-xl flex items-center justify-center`}>
                <item.icon size={20} />
              </div>
              <span className="flex-1 font-bold text-slate-700 text-left text-sm">{item.label}</span>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100">
          <button className="w-full flex items-center gap-4 p-4 text-red-500 font-bold text-sm active:scale-[0.98] transition-all">
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
