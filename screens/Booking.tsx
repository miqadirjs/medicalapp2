
import React, { useState } from 'react';
import { ChevronLeft, Calendar as CalIcon, Clock, CheckCircle } from 'lucide-react';

interface BookingProps {
  doctorName: string;
  onBack: () => void;
  onConfirm: (date: string, time: string) => void;
}

const Booking: React.FC<BookingProps> = ({ doctorName, onBack, onConfirm }) => {
  const [selectedDate, setSelectedDate] = useState('Nov 20');
  const [selectedTime, setSelectedTime] = useState('09:30 AM');
  const [isDone, setIsDone] = useState(false);

  const dates = ['Nov 20', 'Nov 21', 'Nov 22', 'Nov 23', 'Nov 24'];
  const times = ['09:30 AM', '10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'];

  const handleBook = () => {
    setIsDone(true);
    setTimeout(() => onConfirm(selectedDate, selectedTime), 1500);
  };

  if (isDone) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white px-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
          <CheckCircle size={64} />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Booking Confirmed!</h2>
        <p className="text-slate-500">You've successfully booked an appointment with {doctorName}.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F9F8] pt-12 px-6">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-slate-800">Select Schedule</h2>
      </div>

      <div className="space-y-8">
        {/* Date Selection */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <CalIcon size={20} className="text-[#4FD1C5]" />
            <h3 className="font-bold text-slate-800">Available Dates</h3>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
            {dates.map(date => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`flex-shrink-0 w-20 h-24 rounded-3xl flex flex-col items-center justify-center transition-all ${
                  selectedDate === date 
                  ? 'bg-[#4FD1C5] text-white shadow-lg' 
                  : 'bg-white text-slate-400'
                }`}
              >
                <span className="text-xs font-bold opacity-70">Nov</span>
                <span className="text-xl font-bold">{date.split(' ')[1]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Clock size={20} className="text-[#4FD1C5]" />
            <h3 className="font-bold text-slate-800">Available Times</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {times.map(time => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-3 rounded-2xl text-sm font-bold transition-all ${
                  selectedTime === time 
                  ? 'bg-[#4FD1C5] text-white shadow-md' 
                  : 'bg-white text-slate-400'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Note */}
        <div className="bg-white p-4 rounded-3xl border border-teal-50">
          <h4 className="font-bold text-slate-800 mb-1">Important Note</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Please arrive at the clinic at least 15 minutes before your scheduled time for vital checks.
          </p>
        </div>
      </div>

      <div className="fixed bottom-8 left-6 right-6">
        <button 
          onClick={handleBook}
          className="w-full bg-[#4FD1C5] text-white py-5 rounded-[24px] font-bold text-lg shadow-xl shadow-teal-100 active:scale-95 transition-all"
        >
          Confirm Appointment
        </button>
      </div>
    </div>
  );
};

export default Booking;
