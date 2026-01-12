
import React from 'react';
import { ChevronRight } from 'lucide-react';

interface OnboardingProps {
  onStart: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between px-8 py-12 text-center">
      <div className="w-full relative h-[60vh] rounded-[40px] overflow-hidden shadow-2xl shadow-teal-50">
        <img 
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800&h=1200" 
          alt="Trusted Healthcare Professionals" 
          className="w-full h-full object-cover transform scale-105 hover:scale-100 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent"></div>
      </div>
      
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-slate-800 leading-tight">
          Connect With Trusted <br /> Doctors Instantly
        </h1>
        <p className="text-slate-500 text-lg leading-relaxed px-4">
          Skip the waiting room. Chat with licensed doctors, get prescriptions, and manage your health from anywhere - all in one app.
        </p>
      </div>

      <button 
        onClick={onStart}
        className="w-full bg-[#4FD1C5] text-white py-5 rounded-[24px] font-bold text-xl flex items-center justify-center space-x-2 shadow-xl shadow-teal-100 active:scale-[0.98] transition-all hover:bg-[#38b2ac]"
      >
        <span>Get Started</span>
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default Onboarding;
