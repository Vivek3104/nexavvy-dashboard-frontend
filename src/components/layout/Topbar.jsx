'use client';

import { Bell, User } from 'lucide-react';
import useAuthStore from '@/store/authStore';

export default function Topbar({ title }) {
    const { user } = useAuthStore();

    return (
        <header className="bg-nexavvy-dark-card border-b border-nexavvy-cyan/20 px-6 py-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">{title}</h1>
                    <p className="text-sm text-gray-400 mt-1">
                        Welcome back, {user?.name || 'User'}!
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    {/* Notifications */}
                    <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                        <Bell size={24} />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    {/* User Avatar */}
                    <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-nexavvy-dark-secondary transition-colors cursor-pointer">
                        <div className="w-10 h-10 bg-gradient-nexavvy rounded-full flex items-center justify-center">
                            <User size={20} />
                        </div>
                        <div className="hidden md:block">
                            <p className="text-sm font-medium text-white">{user?.name || 'User'}</p>
                            <p className="text-xs text-gray-400 capitalize">{user?.role || 'Partner'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
