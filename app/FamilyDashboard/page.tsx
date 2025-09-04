"use client"
import React from 'react';
import { Shield, LogOut, Sun, Moon, MapPin, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

// ✅ Mock Data
const mockFamilyMembers = [
  { id: 1, name: 'Dad', location: 'Hotel Paradise', safetyScore: 42, status: 'Caution: Forest Area' },
  { id: 2, name: 'Mom', location: 'Beachside Market', safetyScore: 85, status: 'Normal' },
  { id: 3, name: 'Riya', location: 'Adventure Park', safetyScore: 78, status: 'Caution: Low Signal Area' },
];

const mockAlerts = [
  {
    id: 1,
    type: "danger",
    title: "Suspicious Activity Reported",
    message: "Near Gateway of India. Stay alert and avoid crowded spots.",
    time: "10 mins ago",
    icon: <AlertTriangle className="text-red-500 mr-3 mt-1" size={20} />
  },
  {
    id: 2,
    type: "warning",
    title: "Traffic Advisory",
    message: "Heavy traffic expected around Colaba Causeway.",
    time: "30 mins ago",
    icon: <Clock className="text-yellow-500 mr-3 mt-1" size={20} />
  },
  {
    id: 3,
    type: "success",
    title: "Safe Check-In",
    message: "Mom has checked in safely at Hotel Paradise.",
    time: "1 hour ago",
    icon: <CheckCircle className="text-green-500 mr-3 mt-1" size={20} />
  }
];

// ✅ Family/Tourist Dashboard Component
const FamilyDashboard = ({
  onLogout,
  isDarkMode,
  toggleDarkMode,
}: { onLogout: () => void; isDarkMode: boolean; toggleDarkMode: () => void; }) => {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-gray-100">
             {/* Header */}
            <header className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg sticky top-0 z-10 flex items-center justify-between p-4 shadow-sm">
                <div className="flex items-center space-x-2">
                    <Shield size={24} className="text-blue-600 dark:text-blue-400" />
                    <h1 className="text-xl font-bold">Family Safety</h1>
                </div>
                <div className="flex items-center space-x-4">
                    
                    <button onClick={onLogout}>
                        <LogOut size={22} className="text-gray-600 dark:text-gray-300"/>
                    </button>
                </div>
            </header>

            <main className="p-4 md:p-6 lg:p-8">
                 {/* Panic Button */}
                <div className="mb-8">
                    <button className="w-full h-32 md:h-40 bg-red-500 text-white rounded-2xl shadow-lg flex flex-col items-center justify-center transition-transform transform hover:scale-101 active:scale-95">
                        <AlertTriangle size={48} className="mb-2" />
                        <span className="text-2xl md:text-3xl font-bold tracking-wider">PANIC BUTTON</span>
                        <span className="text-sm">Tap to send alert</span>
                    </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Family Members Status */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
                            <h2 className="text-xl font-bold mb-4">Family Members</h2>
                            <div className="space-y-4">
                               {mockFamilyMembers.map(member => (
                                   <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-700/50 rounded-lg">
                                       <div className="flex items-center">
                                           <img className="h-10 w-10 rounded-full object-cover mr-4" src={`https://placehold.co/100x100/E2E8F0/4A5568?text=${member.name.charAt(0)}`} alt={member.name} />
                                           <div>
                                               <p className="font-semibold">{member.name}</p>
                                               <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center"><MapPin size={12} className="mr-1"/> {member.location}</p>
                                           </div>
                                       </div>
                                       <div className="text-right">
                                       <p className={`font-bold text-lg ${ member.safetyScore > 80 ? 'text-green-500' : member.safetyScore > 50 ? 'text-yellow-500' : 'text-red-500'
                                            }`}
                                            >
                                            {member.safetyScore}
                                            </p>

                                           <p className="text-xs text-gray-500 dark:text-gray-400">{member.status}</p>
                                       </div>
                                   </div>
                               ))}
                            </div>
                        </div>

                        {/* Live Location Map */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
                           <h2 className="text-xl font-bold mb-4">Live Family Location</h2>
                           <div className="h-80 bg-gray-200 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                                <img src="https://placehold.co/800x320/E2E8F0/4A5568?text=Live+Family+Map" alt="Live Map" className="w-full h-full object-cover rounded-lg"/>
                           </div>
                        </div>
                    </div>
                    
                    {/* Right Column */}
                    <div className="space-y-6">
                         {/* Alerts & Notifications */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
                            <h2 className="text-xl font-bold mb-4">Alerts & Notifications</h2>
                            <div className="space-y-4">
                                {mockAlerts.map(alert => (
                                    <div
                                      key={alert.id}
                                      className={`flex items-start p-3 rounded-lg ${
                                        alert.type === "danger"
                                          ? "bg-red-50 dark:bg-red-900/30"
                                          : alert.type === "warning"
                                          ? "bg-yellow-50 dark:bg-yellow-900/30"
                                          : "bg-green-50 dark:bg-green-900/30"
                                      }`}
                                    >
                                        {alert.icon}
                                        <div>
                                            <p className={`font-semibold ${
                                                alert.type === "danger" ? "text-red-600 dark:text-red-400" :
                                                alert.type === "warning" ? "text-yellow-600 dark:text-yellow-400" :
                                                "text-green-600 dark:text-green-400"
                                            }`}>
                                                {alert.title}
                                            </p>
                                            <p className="text-sm text-gray-600 dark:text-gray-300">{alert.message}</p>
                                            <p className="text-xs text-gray-400 mt-1">{alert.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Trip Itinerary */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
                            <h2 className="text-xl font-bold mb-4">Today's Itinerary</h2>
                            <ul className="space-y-3">
                                <li className="flex items-center">
                                    <Clock size={16} className="mr-3 text-blue-500"/>
                                    <div>
                                        <p className="font-semibold">Gateway of India</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">10:00 AM - 12:00 PM</p>
                                    </div>
                                </li>
                                <li className="flex items-center opacity-50">
                                    <Clock size={16} className="mr-3"/>
                                    <div>
                                        <p className="font-semibold line-through">Elephanta Caves</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">01:00 PM - 04:00 PM</p>
                                    </div>
                                </li>
                                <li className="flex items-center">
                                    <Clock size={16} className="mr-3 text-blue-500"/>
                                    <div>
                                        <p className="font-semibold">Colaba Causeway Shopping</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">05:00 PM - 07:00 PM</p>
                                    </div>
                                </li>
                            </ul>
                         </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default FamilyDashboard;
