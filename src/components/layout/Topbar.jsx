'use client';

import { Bell, User } from 'lucide-react';
import useAuthStore from '@/store/authStore';
import NotificationDropdown from './NotificationDropdown';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Topbar({ title }) {
    const { user } = useAuthStore();
    const [profilePic, setProfilePic] = useState(null);

    useEffect(() => {
        // Fetch profile picture for admin
        if (user?.role === 'admin') {
            fetchAdminProfile();
        }
    }, [user?.role]);

    const fetchAdminProfile = async () => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5000';
            const token = localStorage.getItem('token');

            const response = await axios.get(`${API_URL}/admin/profile`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (response.data.data?.profilePic) {
                let picUrl = response.data.data.profilePic;
                if (picUrl.startsWith('/uploads')) {
                    picUrl = `${BASE_URL}${picUrl}`;
                }
                console.log('Topbar - Profile picture URL:', picUrl);
                setProfilePic(picUrl);
            }
        } catch (error) {
            console.error('Error fetching admin profile:', error);
        }
    };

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
                    <NotificationDropdown userRole={user?.role} />

                    {/* User Avatar */}
                    <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-nexavvy-dark-secondary transition-colors cursor-pointer">
                        {profilePic ? (
                            <img
                                src={profilePic}
                                alt="Profile"
                                className="w-10 h-10 rounded-full object-cover border-2 border-nexavvy-cyan"
                            />
                        ) : (
                            <div className="w-10 h-10 bg-gradient-nexavvy rounded-full flex items-center justify-center text-white font-bold">
                                {user?.name?.charAt(0)?.toUpperCase() || <User size={20} />}
                            </div>
                        )}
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
