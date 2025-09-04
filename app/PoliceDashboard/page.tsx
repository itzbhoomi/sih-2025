"use client"
import React, { useState } from 'react';
import { Shield, Map, User, Bell, Users, BarChart, Search, LogOut, Sun, Moon, MapPin, AlertTriangle, Menu, X, CheckCircle } from 'lucide-react';

// ✅ Mock Data moved inside this file
const mockAlerts = [
  { id: 1, touristName: 'John Doe', type: 'Route Deviation', location: 'Forest Trail A', time: '2 mins ago', severity: 'High' },
  { id: 2, touristName: 'Jane Smith', type: 'Prolonged Inactivity', location: 'Mountain Viewpoint', time: '15 mins ago', severity: 'Medium' },
  { id: 3, touristName: 'Peter Jones', type: 'High-Risk Zone Entry', location: 'Restricted Area X', time: '30 mins ago', severity: 'High' },
  { id: 4, touristName: 'Emily White', type: 'Panic Button', location: 'City Center', time: '1 hour ago', severity: 'Critical' },
];

// Police Dashboard Component
const PoliceDashboard = ({ onLogout, isDarkMode, toggleDarkMode }: { onLogout: () => void; isDarkMode: boolean; toggleDarkMode: () => void; }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-slate-900">
            {/* Sidebar */}
            <div className={`bg-white dark:bg-slate-800 shadow-lg text-gray-800 dark:text-gray-200 w-64 space-y-6 py-7 px-2 fixed inset-y-0 left-0 transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out z-30`}>
                <div className="flex items-center justify-between px-4">
                    <a href="#" className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
                        <Shield size={28} />
                        <span className="text-2xl font-extrabold">Police Portal</span>
                    </a>
                </div>
                <nav>
                    <a href="#" className="flex items-center py-2.5 px-4 rounded-lg transition duration-200 bg-blue-50 dark:bg-slate-700 text-blue-600 dark:text-white">
                        <BarChart className="mr-3" size={20} /> Dashboard
                    </a>
                    <a href="#" className="flex items-center py-2.5 px-4 rounded-lg transition duration-200 hover:bg-blue-50 dark:hover:bg-slate-700">
                        <Map className="mr-3" size={20} /> Live Map
                    </a>
                    <a href="#" className="flex items-center py-2.5 px-4 rounded-lg transition duration-200 hover:bg-blue-50 dark:hover:bg-slate-700">
                        <AlertTriangle className="mr-3" size={20} /> Active Alerts
                    </a>
                    <a href="#" className="flex items-center py-2.5 px-4 rounded-lg transition duration-200 hover:bg-blue-50 dark:hover:bg-slate-700">
                        <User className="mr-3" size={20} /> Tourist Records
                    </a>
                </nav>
                <div className="absolute bottom-0 w-full left-0 px-2 pb-4">
                    <button onClick={onLogout} className="flex items-center w-full py-2.5 px-4 rounded-lg transition duration-200 hover:bg-red-50 dark:hover:bg-red-900/50 text-red-500">
                        <LogOut className="mr-3" size={20} /> Logout
                    </button>
                </div>
            </div>

            {/* Main content */}
            <div className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${isSidebarOpen ? 'md:ml-64' : 'ml-0'}`}>
                {/* Header */}
                <header className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 shadow-md">
                    <div className="flex items-center">
                        <button className="text-gray-500 dark:text-gray-300 focus:outline-none" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                        <div className="relative ml-4">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <Search className="h-5 w-5 text-gray-400" />
                            </span>
                            <input className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-800 dark:text-gray-200" type="text" placeholder="Search Tourist ID or Name" />
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                       
                        <Bell className="text-gray-500 dark:text-gray-300" />
                        <div className="flex items-center">
                            <img className="h-10 w-10 rounded-full object-cover" src={`https://placehold.co/100x100/E2E8F0/4A5568?text=Officer`} alt="Officer Avatar" />
                            <div className="ml-2 hidden md:block">
                                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">Officer Kulkarni</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Badge #7884</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 lg:p-8">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Police Operations Dashboard</h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                        {/* Stat Cards */}
                        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Tourists</p>
                                <p className="text-3xl font-bold text-gray-800 dark:text-white">12,450</p>
                            </div>
                            <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full">
                                <Users className="h-6 w-6 text-blue-500" />
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Alerts</p>
                                <p className="text-3xl font-bold text-red-500">4</p>
                            </div>
                            <div className="bg-red-100 dark:bg-red-900/50 p-3 rounded-full">
                                <AlertTriangle className="h-6 w-6 text-red-500" />
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">High-Risk Zones</p>
                                <p className="text-3xl font-bold text-yellow-500">8</p>
                            </div>
                            <div className="bg-yellow-100 dark:bg-yellow-900/50 p-3 rounded-full">
                                <MapPin className="h-6 w-6 text-yellow-500" />
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Resolved Incidents (24h)</p>
                                <p className="text-3xl font-bold text-green-500">23</p>
                            </div>
                            <div className="bg-green-100 dark:bg-green-900/50 p-3 rounded-full">
                                <CheckCircle className="h-6 w-6 text-green-500" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Live Tourist Heatmap</h2>
                            <div className="h-96 bg-gray-200 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                                <img src="https://placehold.co/800x400/E2E8F0/4A5568?text=Live+Map+View" alt="Live Map" className="w-full h-full object-cover rounded-lg"/>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md">
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Priority Alerts</h2>
                            <div className="space-y-4">
                                {mockAlerts.map(alert => (
                                    <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${
                                        alert.severity === 'Critical' ? 'border-red-600 bg-red-50 dark:bg-red-900/30' :
                                        alert.severity === 'High' ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/30' :
                                        'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                                    }`}>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className={`font-bold ${
                                                    alert.severity === 'Critical' ? 'text-red-700 dark:text-red-300' :
                                                    alert.severity === 'High' ? 'text-yellow-700 dark:text-yellow-300' :
                                                    'text-blue-700 dark:text-blue-300'
                                                }`}>{alert.type}</p>
                                                <p className="text-sm text-gray-600 dark:text-gray-300">{alert.touristName} @ {alert.location}</p>
                                            </div>
                                            <span className="text-xs text-gray-500 dark:text-gray-400">{alert.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default PoliceDashboard;
