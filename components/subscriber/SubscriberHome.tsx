import React, { useState } from 'react';
import { User, ClassSession } from '../../types';
import { CLASSES } from '../../constants';
import { QrCode, Calendar, Clock, MapPin, ChevronRight, User as UserIcon, Flame, Check, X } from 'lucide-react';

interface SubscriberHomeProps {
  user: User;
  onOpenPass: () => void;
}

export const SubscriberHome: React.FC<SubscriberHomeProps> = ({ user, onOpenPass }) => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'my-classes'>('schedule');
  // Local state to simulate database updates
  const [classList, setClassList] = useState<ClassSession[]>(CLASSES);
  const [notification, setNotification] = useState<string | null>(null);

  const toggleBooking = (classId: string) => {
    setClassList(prev => prev.map(cls => {
      if (cls.id === classId) {
        const newStatus = !cls.isBooked;
        showNotification(newStatus ? 'Class booked successfully!' : 'Booking cancelled.');
        return { ...cls, isBooked: newStatus, enrolled: newStatus ? cls.enrolled + 1 : cls.enrolled - 1 };
      }
      return cls;
    }));
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const displayedClasses = activeTab === 'schedule' 
    ? classList 
    : classList.filter(c => c.isBooked);

  // Find the next upcoming booked class
  const nextClass = classList.find(c => c.isBooked);

  return (
    <div className="max-w-md mx-auto space-y-6 pb-24 relative">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-stone-900 text-white px-6 py-3 rounded-full shadow-xl z-50 text-sm animate-in fade-in slide-in-from-top-4">
          {notification}
        </div>
      )}

      {/* Header Profile */}
      <div className="flex items-center justify-between bg-white p-6 rounded-3xl shadow-sm border border-stone-100">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-zen-100 rounded-full flex items-center justify-center text-zen-700">
             <UserIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-stone-800 text-lg">Hi, {user.name.split(' ')[0]}</h2>
            <div className="flex items-center gap-1 text-xs text-orange-500 font-medium bg-orange-50 px-2 py-0.5 rounded-full w-fit">
               <Flame className="w-3 h-3" />
               {user.streak} Day Streak
            </div>
          </div>
        </div>
        <button 
            onClick={onOpenPass}
            className="p-3 bg-stone-900 text-white rounded-2xl hover:bg-stone-800 transition-colors shadow-lg shadow-stone-900/20 active:scale-95 group"
        >
            <QrCode className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Hero / Next Class */}
      {nextClass ? (
        <div className="bg-zen-600 rounded-3xl p-6 text-white shadow-xl shadow-zen-600/30 relative overflow-hidden transition-all">
          <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium mb-4">Up Next</span>
              <h3 className="text-2xl font-bold mb-1">{nextClass.title}</h3>
              <div className="flex items-center gap-2 opacity-90 text-sm mb-6">
                  <Clock className="w-4 h-4" />
                  <span>{nextClass.time}</span>
                  <span className="mx-1">•</span>
                  <MapPin className="w-4 h-4" />
                  <span>Studio A</span>
              </div>
              <button onClick={onOpenPass} className="w-full py-3 bg-white text-zen-700 font-semibold rounded-xl hover:bg-zen-50 transition-colors flex items-center justify-center gap-2">
                  <QrCode className="w-4 h-4" /> Check In Now
              </button>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-10 -translate-y-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -translate-x-5 translate-y-5"></div>
        </div>
      ) : (
        <div className="bg-stone-800 rounded-3xl p-6 text-white shadow-xl shadow-stone-800/30 relative overflow-hidden">
             <h3 className="text-xl font-bold mb-2">No upcoming classes</h3>
             <p className="text-stone-400 text-sm mb-4">Book a session to keep your streak alive!</p>
             <button onClick={() => setActiveTab('schedule')} className="text-zen-400 font-medium text-sm hover:underline">Browse Schedule</button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex p-1 bg-stone-200/50 rounded-xl">
        <button 
            onClick={() => setActiveTab('schedule')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'schedule' ? 'bg-white shadow-sm text-stone-800' : 'text-stone-500 hover:text-stone-700'}`}
        >
            Studio Schedule
        </button>
        <button 
            onClick={() => setActiveTab('my-classes')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'my-classes' ? 'bg-white shadow-sm text-stone-800' : 'text-stone-500 hover:text-stone-700'}`}
        >
            My Bookings
        </button>
      </div>

      {/* Class List */}
      <div className="space-y-4">
        {displayedClasses.length === 0 ? (
            <div className="text-center py-12 text-stone-400">
                <Calendar className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No classes found.</p>
            </div>
        ) : (
            displayedClasses.map((cls) => (
                <div key={cls.id} className="bg-white p-4 rounded-2xl border border-stone-100 shadow-sm flex items-center justify-between group hover:border-zen-200 transition-colors">
                    <div className="flex gap-4">
                        <div className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl border ${cls.isBooked ? 'bg-zen-50 border-zen-200 text-zen-700' : 'bg-stone-50 border-stone-100 text-stone-800'}`}>
                            <span className="text-xs font-bold uppercase">{cls.time.slice(-2)}</span>
                            <span className="text-lg font-bold">{cls.time.slice(0, 5)}</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-stone-800">{cls.title}</h4>
                            <p className="text-sm text-stone-500">{cls.instructor} • {cls.difficulty}</p>
                            <div className="text-xs mt-1 text-stone-400">
                                {cls.enrolled}/{cls.capacity} spots filled
                            </div>
                        </div>
                    </div>
                    
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleBooking(cls.id);
                        }}
                        className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                            cls.isBooked 
                            ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                            : 'bg-stone-900 text-white hover:bg-stone-800'
                        }`}
                    >
                        {cls.isBooked ? 'Cancel' : 'Book'}
                    </button>
                </div>
            ))
        )}
      </div>
    </div>
  );
};