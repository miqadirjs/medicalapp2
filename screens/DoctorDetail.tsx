
import React from 'react';
import { ChevronLeft, Star, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { Doctor } from '../types';

interface DoctorDetailProps {
  doctor: Doctor;
  onBack: () => void;
  onBook: () => void;
}

const DoctorDetail: React.FC<DoctorDetailProps> = ({ doctor, onBack, onBook }) => {
  return (
    <div className="min-h-screen bg-white pb-24 relative">
      {/* Hero Section */}
      <div className="relative h-[350px]">
        <img src={doctor.imageUrl} className="w-full h-full object-cover" alt={doctor.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <button 
          onClick={onBack}
          className="absolute top-12 left-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      {/* Info Card - Floats slightly over image */}
      <div className="px-6 -mt-12 relative z-10">
        <div className="bg-white rounded-[32px] p-6 shadow-xl shadow-slate-200/50 border border-slate-50">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800">{doctor.name}</h2>
              <p className="text-[#4FD1C5] font-semibold">{doctor.specialty}</p>
            </div>
            <div className="flex items-center gap-1 bg-yellow-400 text-white px-3 py-1.5 rounded-2xl text-sm font-bold shadow-sm">
              <Star size={16} fill="white" />
              <span>{doctor.rating}</span>
            </div>
          </div>

          <div className="flex justify-between items-center py-4 border-y border-slate-100">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500 mb-1">
                <ShieldCheck size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Experience</span>
              <span className="text-sm font-extrabold text-slate-700">8+ Years</span>
            </div>
            <div className="flex flex-col items-center border-x border-slate-100 px-8">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-500 mb-1">
                <Star size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Reviews</span>
              <span className="text-sm font-extrabold text-slate-700">{doctor.reviews}</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 mb-1">
                <Clock size={20} />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Time</span>
              <span className="text-sm font-extrabold text-slate-700">Available</span>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-slate-800 mb-2">About Doctor</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              {doctor.about}
            </p>
          </div>

          <div className="mt-6 flex items-start gap-2">
            <MapPin size={18} className="text-slate-300 mt-0.5" />
            <div>
              <h3 className="font-bold text-sm text-slate-800">HealthConnect Clinic</h3>
              <p className="text-xs text-slate-400">123 Wellness Blvd, San Francisco, CA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-lg border-t border-slate-100 flex items-center gap-4 z-20">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 font-semibold">Consultation Fee</span>
          <span className="text-xl font-extrabold text-slate-800">${doctor.price}</span>
        </div>
        <button 
          onClick={onBook}
          className="flex-1 bg-[#4FD1C5] text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-teal-100 active:scale-95 transition-all"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default DoctorDetail;
