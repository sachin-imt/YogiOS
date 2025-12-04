import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { Users, DollarSign, Calendar, TrendingUp, ScanLine, Loader2, Plus, X } from 'lucide-react';
import { STUDIO_STATS, CLASSES } from '../../constants';
import { generateStudioInsight } from '../../services/geminiService';
import { ClassSession } from '../../types';

interface StudioDashboardProps {
  onRequestScan: () => void;
}

export const StudioDashboard: React.FC<StudioDashboardProps> = ({ onRequestScan }) => {
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [showAddClass, setShowAddClass] = useState(false);
  const [localClasses, setLocalClasses] = useState<ClassSession[]>(CLASSES);

  useEffect(() => {
    getWeeklyInsight();
  }, []);

  const getWeeklyInsight = async () => {
    setLoadingInsight(true);
    const prompt = "Generate a very brief (2 sentences) business insight based on the current stats. Focus on revenue vs attendance.";
    const result = await generateStudioInsight(prompt);
    setInsight(result);
    setLoadingInsight(false);
  };

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    const newClass: ClassSession = {
        id: `c${Date.now()}`,
        title: 'New Vinyasa Flow',
        instructor: 'Staff',
        time: '08:00 PM',
        duration: 60,
        capacity: 20,
        enrolled: 0,
        difficulty: 'Beginner',
        category: 'Vinyasa',
        isBooked: false
    };
    setLocalClasses([...localClasses, newClass]);
    setShowAddClass(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      
      {/* Add Class Modal Overlay */}
      {showAddClass && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-stone-800">Schedule New Class</h3>
                    <button onClick={() => setShowAddClass(false)} className="p-2 hover:bg-stone-100 rounded-full">
                        <X className="w-5 h-5 text-stone-500" />
                    </button>
                </div>
                <form onSubmit={handleAddClass} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-1">Class Name</label>
                        <input type="text" defaultValue="New Vinyasa Flow" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-zen-500 outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-stone-700 mb-1">Time</label>
                            <input type="time" defaultValue="20:00" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-zen-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-stone-700 mb-1">Duration (min)</label>
                            <input type="number" defaultValue="60" className="w-full p-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-zen-500 outline-none" />
                        </div>
                    </div>
                    <button type="submit" className="w-full py-3 bg-zen-600 text-white rounded-xl font-medium hover:bg-zen-700 transition-colors">
                        Add to Schedule
                    </button>
                </form>
            </div>
        </div>
      )}

      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-800">Studio Command Center</h1>
          <p className="text-stone-500">Welcome back, Manager.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={onRequestScan}
            className="flex items-center gap-2 px-6 py-2.5 bg-stone-800 text-white rounded-xl hover:bg-stone-900 transition-colors shadow-lg shadow-stone-900/20 active:scale-95"
          >
            <ScanLine className="w-4 h-4" />
            Launch Kiosk
          </button>
          <button 
            onClick={() => setShowAddClass(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-zen-600 text-white rounded-xl hover:bg-zen-700 transition-colors shadow-lg shadow-zen-600/20 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Schedule Class
          </button>
        </div>
      </div>

      {/* AI Insight Card */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group hover:scale-[1.01] transition-transform duration-500">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2 opacity-90">
            <div className="p-1 bg-white/20 rounded-full">
                <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="font-semibold uppercase tracking-wider text-xs">Gemini AI Intelligence</h3>
          </div>
          {loadingInsight ? (
            <div className="flex items-center gap-2 py-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analyzing studio data...</span>
            </div>
          ) : (
            <p className="text-lg md:text-xl font-medium leading-relaxed">
              "{insight}"
            </p>
          )}
        </div>
        <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition-opacity"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: '$12,450', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Active Members', value: STUDIO_STATS.activeMembers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Classes this Week', value: STUDIO_STATS.classesThisWeek, icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Avg. Attendance', value: '85%', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <h3 className="text-3xl font-bold text-stone-800 tracking-tight">{stat.value}</h3>
            <p className="text-stone-500 text-sm font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <h3 className="text-lg font-bold text-stone-800 mb-6 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-500" />
            Revenue Overview
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={STUDIO_STATS.revenue}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a8a29e', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#a8a29e', fontSize: 12}} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  cursor={{fill: '#f5f5f4'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} 
                />
                <Bar dataKey="value" fill="#0d9488" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <h3 className="text-lg font-bold text-stone-800 mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-500" />
            Attendance Trends
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={STUDIO_STATS.attendance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a8a29e', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#a8a29e', fontSize: 12}} />
                <Tooltip 
                   contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={4} dot={{fill: '#6366f1', strokeWidth: 2, r: 4}} activeDot={{r: 8}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Today's Classes List (Mini) */}
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-stone-800">Today's Sessions</h3>
            <button className="text-zen-600 text-sm font-medium hover:bg-zen-50 px-3 py-1 rounded-lg transition-colors">View Full Schedule</button>
        </div>
        <div className="divide-y divide-stone-100">
            {localClasses.map(cls => (
                <div key={cls.id} className="p-4 hover:bg-stone-50 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-zen-50 rounded-xl flex items-center justify-center text-zen-700 font-bold text-sm border border-zen-100">
                            {cls.time.split(' ')[0]}
                        </div>
                        <div>
                            <h4 className="font-semibold text-stone-800">{cls.title}</h4>
                            <p className="text-sm text-stone-500">{cls.instructor} • {cls.duration} min</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                            <span className="block text-sm font-bold text-stone-800">{cls.enrolled}/{cls.capacity}</span>
                            <span className="block text-xs text-stone-400">Booked</span>
                        </div>
                        <div className={`w-2 h-2 rounded-full ${cls.enrolled >= cls.capacity ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};