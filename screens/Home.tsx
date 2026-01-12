
import React, { useState, useMemo } from 'react';
import { Bell, Calendar, ChevronRight, Heart, Baby, Sparkles, Brain, Star, Menu } from 'lucide-react';
import { DOCTORS, CATEGORIES, INITIAL_APPOINTMENTS } from '../constants';
import { Doctor } from '../types';

interface HomeProps {
  onDoctorClick: (doctor: Doctor) => void;
  onAppointmentClick: () => void;
  onOpenMenu: () => void;
}

const Home: React.FC<HomeProps> = ({ onDoctorClick, onAppointmentClick, onOpenMenu }) => {
  const [isTelehealth, setIsTelehealth] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  
  const nextAppt = INITIAL_APPOINTMENTS[0];

  const filteredDoctors = useMemo(() => {
    let result = DOCTORS;
    
    if (selectedCategory) {
      result = result.filter(doc => {
        const specialty = doc.specialty.toLowerCase();
        switch (selectedCategory) {
          case 'Care':
            return specialty.includes('physician') || specialty.includes('medicine') || specialty.includes('cardio');
          case 'Kids':
            return specialty.includes('pediatrician');
          case 'Skin':
            return specialty.includes('derm');
          case 'Mind':
            return specialty.includes('psych');
          default:
            return true;
        }
      });
    }

    if (isTelehealth) {
      return result.filter(doc => doc.id !== '3');
    }
    
    return result;
  }, [selectedCategory, isTelehealth]);

  const toggleCategory = (catId: string) => {
    setSelectedCategory(prev => prev === catId ? null : catId);
  };

  return (
    <div className="min-h-screen bg-[#F0F9F8] pb-24 px-6 pt-12 overflow-y-auto hide-scrollbar">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <div className="flex items-center gap-2 text-slate-400 mb-1">
            <Calendar size={18} />
            <span className="text-sm font-medium">Today</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800">Nov 13, 2025</h2>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowNotification(!showNotification)}
            className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-600 shadow-sm relative active:scale-90 transition-all hover:bg-slate-50"
          >
            <Bell size={22} />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
          </button>
          <button 
            onClick={onOpenMenu}
            className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#4FD1C5] shadow-sm active:scale-90 transition-all hover:bg-slate-50 border border-teal-50"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {showNotification && (
        <div className="bg-white p-4 rounded-2xl shadow-lg mb-6 border border-teal-50 animate-in fade-in slide-in-from-top-2 duration-300">
          <p className="text-xs font-bold text-[#4FD1C5] mb-1">NEW REMINDER</p>
          <p className="text-sm text-slate-600">Your appointment with Dr. Matthew is in 4 days.</p>
        </div>
      )}

      {/* Service Selection Toggle */}
      <div className="bg-white/60 p-1.5 rounded-[22px] flex mb-8 backdrop-blur-sm border border-white/40">
        <button 
          onClick={() => setIsTelehealth(false)}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${!isTelehealth ? 'bg-[#4FD1C5] text-white shadow-lg shadow-teal-100' : 'text-slate-400 hover:text-slate-500'}`}
        >
          Clinic Visit
        </button>
        <button 
          onClick={() => setIsTelehealth(true)}
          className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${isTelehealth ? 'bg-[#4FD1C5] text-white shadow-lg shadow-teal-100' : 'text-slate-400 hover:text-slate-500'}`}
        >
          Tele-health
        </button>
      </div>

      {/* Next Appointment Card */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800">Upcoming Schedule</h3>
          <button onClick={onAppointmentClick} className="text-[#4FD1C5] text-xs font-bold hover:underline">View History</button>
        </div>
        <button 
          onClick={onAppointmentClick}
          className="group w-full bg-white p-5 rounded-[32px] shadow-sm relative overflow-hidden border border-white text-left active:scale-[0.98] transition-all hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm ring-2 ring-slate-50">
              <img src={nextAppt.imageUrl} alt={nextAppt.doctorName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-800">{nextAppt.doctorName}</h4>
              <p className="text-xs text-slate-400 mb-2">{nextAppt.specialty}</p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-[#F0F9F8] px-2 py-1 rounded-lg">
                  <Calendar size={12} className="text-[#4FD1C5]" />
                  <span className="text-[10px] font-extrabold text-[#4FD1C5] uppercase">{nextAppt.date}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#F0F9F8] px-2 py-1 rounded-lg">
                  <span className="text-[10px] font-extrabold text-[#4FD1C5] uppercase">{nextAppt.time}</span>
                </div>
              </div>
            </div>
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-[#4FD1C5] shadow-sm group-hover:bg-[#4FD1C5] group-hover:text-white transition-colors">
              <ChevronRight size={20} />
            </div>
          </div>
        </button>
      </div>

      {/* Categories Section */}
      <div className="mb-10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800">Categories</h3>
          {selectedCategory && (
            <button 
              onClick={() => setSelectedCategory(null)}
              className="text-slate-400 text-xs font-bold hover:text-[#4FD1C5] transition-colors"
            >
              Clear Filter
            </button>
          )}
        </div>
        <div className="grid grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button 
                key={cat.id} 
                onClick={() => toggleCategory(cat.id)}
                className="flex flex-col items-center gap-2 group outline-none"
              >
                <div 
                  className={`w-16 h-16 rounded-[24px] flex items-center justify-center shadow-sm transition-all duration-300 ${
                    isActive 
                      ? 'bg-[#4FD1C5] text-white ring-4 ring-[#4FD1C5]/20 scale-110 shadow-lg shadow-teal-200' 
                      : `${cat.color} hover:bg-white active:scale-90`
                  }`}
                >
                  {cat.id === 'Care' && <Heart size={isActive ? 32 : 28} />}
                  {cat.id === 'Kids' && <Baby size={isActive ? 32 : 28} />}
                  {cat.id === 'Skin' && <Sparkles size={isActive ? 32 : 28} />}
                  {cat.id === 'Mind' && <Brain size={isActive ? 32 : 28} />}
                </div>
                <span className={`text-[11px] font-bold tracking-tight transition-colors ${isActive ? 'text-[#4FD1C5]' : 'text-slate-500 group-hover:text-slate-800'}`}>
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Suggested Doctors List */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800">
            {selectedCategory ? `${selectedCategory} Specialists` : 'Top Specialists'}
          </h3>
          <button className="bg-white px-3 py-1.5 rounded-xl shadow-sm text-[#4FD1C5] text-xs font-bold active:scale-95 transition-all">See All</button>
        </div>
        
        {filteredDoctors.length > 0 ? (
          <div className="space-y-4">
            {filteredDoctors.map((doc) => (
              <button 
                key={doc.id} 
                onClick={() => onDoctorClick(doc)}
                className="group w-full bg-white p-4 rounded-[28px] flex items-center gap-4 shadow-sm border border-slate-50 active:scale-[0.98] transition-all text-left hover:shadow-md hover:border-teal-50"
              >
                <div className="relative">
                  <img src={doc.imageUrl} alt={doc.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-50 group-hover:scale-105 transition-transform" />
                  {doc.isAvailable && (
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-800 group-hover:text-[#4FD1C5] transition-colors">{doc.name}</h4>
                    <div className="flex items-center gap-1 bg-yellow-400/10 text-yellow-600 px-2 py-0.5 rounded-lg text-[10px] font-extrabold">
                      <Star size={10} fill="#f59e0b" />
                      <span>{doc.rating}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 font-semibold mb-1 uppercase tracking-wide">{doc.specialty}</p>
                  <p className="text-xs font-extrabold text-[#4FD1C5]">
                    ${doc.price} <span className="text-slate-300 font-normal">/ session</span>
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-200 group-hover:text-[#4FD1C5] transition-colors">
                  <ChevronRight size={18} />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-white/40 rounded-[40px] p-12 text-center border-2 border-dashed border-slate-200 animate-in fade-in zoom-in duration-500">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 shadow-sm">
              <Calendar size={32} />
            </div>
            <p className="text-slate-400 font-bold">No specialists found</p>
            <p className="text-[11px] text-slate-300 mt-1">Try resetting your category filters</p>
            <button 
              onClick={() => { setSelectedCategory(null); setIsTelehealth(false); }}
              className="mt-4 text-[#4FD1C5] text-xs font-bold underline"
            >
              Reset All
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
