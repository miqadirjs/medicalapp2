
import React from 'react';
import { Menu, User, CreditCard, Shield, LogOut, ChevronRight, Activity, Heart, Droplets, Settings } from 'lucide-react';

interface ProfileProps {
  onOpenMenu: () => void;
}

const Profile: React.FC<ProfileProps> = ({ onOpenMenu }) => {
  const stats = [
    { label: 'Heart Rate', value: '82 bpm', icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'Blood Pressure', value: '120/80', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Water', value: '2.1 Liters', icon: Droplets, color: 'text-[#4FD1C5]', bg: 'bg-teal-50' }
  ];

  return (
    <div className="min-h-screen bg-[#F0F9F8] pt-12 px-6 pb-24">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-extrabold text-slate-800">Profile</h2>
        <button 
          onClick={onOpenMenu}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-[#4FD1C5] border border-teal-50 active:scale-90 transition-transform"
        >
          <Menu size={20} />
        </button>
      </div>

      <div className="flex flex-col items-center mb-8">
        <div className="relative mb-4">
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200&h=200" 
            className="w-24 h-24 rounded-[32px] object-cover shadow-xl border-4 border-white" 
            alt="User"
          />
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-[#4FD1C5] rounded-xl flex items-center justify-center text-white border-4 border-[#F0F9F8]">
            <Settings size={14} />
          </div>
        </div>
        <h3 className="text-xl font-bold text-slate-800">Alex Johnson</h3>
        <p className="text-sm text-slate-400 font-medium">alex.johnson@example.com</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-3xl flex flex-col items-center shadow-sm text-center">
            <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-2`}>
              <stat.icon size={20} />
            </div>
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter mb-0.5">{stat.label}</span>
            <span className="text-xs font-extrabold text-slate-700">{stat.value}</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-slate-50">
        {[
          { label: 'My Appointments', icon: User, color: 'text-blue-500' },
          { label: 'Payment Methods', icon: CreditCard, color: 'text-purple-500' },
          { label: 'Privacy Policy', icon: Shield, color: 'text-orange-500' },
          { label: 'Logout', icon: LogOut, color: 'text-red-500', noBorder: true }
        ].map((item, i) => (
          <button 
            key={i} 
            className={`w-full flex items-center gap-4 p-5 active:bg-slate-50 transition-colors ${!item.noBorder ? 'border-b border-slate-50' : ''}`}
          >
            <div className={`w-10 h-10 bg-slate-50 ${item.color} rounded-xl flex items-center justify-center`}>
              <item.icon size={20} />
            </div>
            <span className="flex-1 font-bold text-slate-700 text-left">{item.label}</span>
            <ChevronRight size={18} className="text-slate-200" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Profile;
