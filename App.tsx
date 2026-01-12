
import React, { useState } from 'react';
import { Screen, Doctor, Appointment } from './types';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import Consultations from './screens/Consultations';
import Assistant from './screens/Assistant';
import Navigation from './components/Navigation';
import Sidebar from './components/Sidebar';
import DoctorDetail from './screens/DoctorDetail';
import Booking from './screens/Booking';
import Messages from './screens/Messages';
import Profile from './screens/Profile';
import { INITIAL_APPOINTMENTS, DOCTORS } from './constants';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.ONBOARDING);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [editingAppointmentId, setEditingAppointmentId] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleBookAppointment = (date: string, time: string) => {
    if (selectedDoctor) {
      if (editingAppointmentId) {
        setAppointments(appointments.map(appt => 
          appt.id === editingAppointmentId 
            ? { ...appt, date, time } 
            : appt
        ));
        setEditingAppointmentId(null);
      } else {
        const newAppt: Appointment = {
          id: `a${Date.now()}`,
          doctorId: selectedDoctor.id,
          doctorName: selectedDoctor.name,
          specialty: selectedDoctor.specialty,
          date: date,
          time: time,
          imageUrl: selectedDoctor.imageUrl,
          status: 'upcoming'
        };
        setAppointments([newAppt, ...appointments]);
      }
      setActiveScreen(Screen.CONSULTATIONS);
    }
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case Screen.ONBOARDING:
        return <Onboarding onStart={() => setActiveScreen(Screen.HOME)} />;
      case Screen.HOME:
        return (
          <Home 
            onDoctorClick={(doc) => {
              setSelectedDoctor(doc);
              setActiveScreen(Screen.DOCTOR_DETAIL);
            }} 
            onAppointmentClick={() => setActiveScreen(Screen.CONSULTATIONS)}
            onOpenMenu={() => setIsSidebarOpen(true)}
          />
        );
      case Screen.DOCTOR_DETAIL:
        return selectedDoctor ? (
          <DoctorDetail 
            doctor={selectedDoctor} 
            onBack={() => {
              setSelectedDoctor(null);
              setActiveScreen(Screen.HOME);
            }} 
            onBook={() => setActiveScreen(Screen.BOOKING)}
          />
        ) : <Home onDoctorClick={() => {}} onAppointmentClick={() => {}} onOpenMenu={() => setIsSidebarOpen(true)} />;
      case Screen.BOOKING:
        return selectedDoctor ? (
          <Booking 
            doctorName={selectedDoctor.name}
            onBack={() => {
              if (editingAppointmentId) {
                setActiveScreen(Screen.CONSULTATIONS);
                setEditingAppointmentId(null);
              } else {
                setActiveScreen(Screen.DOCTOR_DETAIL);
              }
            }}
            onConfirm={handleBookAppointment}
          />
        ) : null;
      case Screen.CONSULTATIONS:
        return (
          <Consultations 
            appointments={appointments} 
            onBack={() => setActiveScreen(Screen.HOME)} 
            onOpenMenu={() => setIsSidebarOpen(true)}
            onViewProfile={(doctorId) => {
              const doc = DOCTORS.find(d => d.id === doctorId);
              if (doc) {
                setSelectedDoctor(doc);
                setActiveScreen(Screen.DOCTOR_DETAIL);
              }
            }}
            onChangeAppointment={(apptId) => {
              const appt = appointments.find(a => a.id === apptId);
              if (appt) {
                const doc = DOCTORS.find(d => d.id === appt.doctorId);
                if (doc) {
                  setSelectedDoctor(doc);
                  setEditingAppointmentId(apptId);
                  setActiveScreen(Screen.BOOKING);
                }
              }
            }}
          />
        );
      case Screen.ASSISTANT:
        return <Assistant />;
      case Screen.MESSAGES:
        return (
          <Messages 
            onOpenMenu={() => setIsSidebarOpen(true)}
            onThreadClick={(doctorId) => {
              const doc = DOCTORS.find(d => d.id === doctorId);
              if (doc) {
                setSelectedDoctor(doc);
                setActiveScreen(Screen.DOCTOR_DETAIL);
              }
            }} 
          />
        );
      case Screen.PROFILE:
        return <Profile onOpenMenu={() => setIsSidebarOpen(true)} />;
      default:
        return <Home onDoctorClick={() => {}} onAppointmentClick={() => {}} onOpenMenu={() => setIsSidebarOpen(true)} />;
    }
  };

  const showNav = activeScreen !== Screen.ONBOARDING && 
                  activeScreen !== Screen.DOCTOR_DETAIL && 
                  activeScreen !== Screen.BOOKING;

  return (
    <div className="max-w-[430px] mx-auto min-h-screen bg-slate-50 relative overflow-hidden shadow-2xl">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      {renderScreen()}
      
      {showNav && (
        <Navigation 
          activeScreen={activeScreen} 
          onNavigate={(screen) => {
            setSelectedDoctor(null);
            setEditingAppointmentId(null);
            setActiveScreen(screen);
          }} 
        />
      )}
    </div>
  );
};

export default App;
