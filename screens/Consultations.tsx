
import React from 'react';
import { ChevronLeft, Menu, Calendar, Clock, ChevronRight } from 'lucide-react';
import { Screen, Appointment } from '../types';

interface ConsultationsProps {
  onBack: () => void;
  appointments: Appointment[];
  onOpenMenu: () => void;
  onViewProfile: (doctorId: string) => void;
  onChangeAppointment: (appointmentId: string) => void;
}

const Consultations: React.FC<ConsultationsProps> = ({ 
  onBack, 
  appointments, 
  onOpenMenu,
  onViewProfile,
  onChangeAppointment 
}) => {
  return (
    <div className="min-h-screen bg-[#F0F9F8] pb-24 px-6 pt-12 overflow-y-auto hide-scrollbar">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-600 shadow-sm active:scale-90 transition-transform">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-lg font-bold text-slate-800">My Consultations</h2>
        <button onClick={onOpenMenu} className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#4FD1C5] shadow-sm active:scale-90 transition-transform border border-teal-50">
          <Menu size={20} />
        </button>
      </div>

      {/* Status Card */}
      <div className="bg-white p-5 rounded-[32px] shadow-sm mb-8 flex items-center gap-4 border border-teal-50">
        <div className="w-12 h-12 bg-[#4FD1C5]/10 rounded-2xl flex items-center justify-center text-[#4FD1C5]">
          <Clock size={24} />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-slate-800">Lab Result Ready</h4>
          <p className="text-xs text-slate-400">Your new report is available.</p>
        </div>
        <button className="bg-[#4FD1C5] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform">
          View <ChevronRight size={14} />
        </button>
      </div>

      {/* Appointments List */}
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-slate-800">Upcoming</h3>
        
        {appointments.length > 0 ? (
          appointments.map((appt) => (
            <div key={appt.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-50 overflow-hidden relative animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex items-center gap-4 mb-6">
                <img src={appt.imageUrl} alt={appt.doctorName} className="w-14 h-14 rounded-2xl object-cover shadow-sm" />
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800">{appt.doctorName}</h4>
                  <p className="text-xs text-slate-400">{appt.specialty}</p>
                </div>
                <button 
                  onClick={() => onChangeAppointment(appt.id)}
                  className="text-[#4FD1C5] text-sm font-bold border border-[#4FD1C5] px-4 py-2 rounded-xl active:scale-95 transition-transform hover:bg-[#4FD1C5] hover:text-white"
                >
                  Change
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-[#F8FAFC] p-3 rounded-2xl flex items-center gap-2">
                  <Calendar size={16} className="text-[#4FD1C5]" />
                  <span className="text-xs font-bold text-slate-600">{appt.date}</span>
                </div>
                <div className="bg-[#F8FAFC] p-3 rounded-2xl flex items-center gap-2">
                  <Clock size={16} className="text-[#4FD1C5]" />
                  <span className="text-xs font-bold text-slate-600">{appt.time}</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => onChangeAppointment(appt.id)}
                  className="flex-1 bg-slate-50 text-slate-400 py-3 rounded-2xl text-sm font-bold active:scale-95 transition-transform hover:bg-slate-100"
                >
                  Reschedule
                </button>
                <button 
                  onClick={() => onViewProfile(appt.doctorId)}
                  className="flex-1 bg-[#4FD1C5]/10 text-[#4FD1C5] py-3 rounded-2xl text-sm font-bold active:scale-95 transition-transform hover:bg-[#4FD1C5]/20"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white/50 rounded-[32px] border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-bold">No consultations found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Consultations;
