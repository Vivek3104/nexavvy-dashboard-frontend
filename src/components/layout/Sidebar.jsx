'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    FileText,
    PlusCircle,
    Settings,
    LogOut,
    Menu,
    X,
    DollarSign,
    CheckCircle,
    UserCircle,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import useAuthStore from '@/store/authStore';
import { logout } from '@/lib/auth';
import axios from 'axios';

export default function Sidebar({ role = 'partner' }) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const { user } = useAuthStore();
    const [profilePic, setProfilePic] = useState(null);

    useEffect(() => {
        // Fetch profile picture for admin
        if (role === 'admin') {
            fetchAdminProfile();
        }
    }, [role]);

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
                // If the URL starts with /uploads, prepend the base URL
                if (picUrl.startsWith('/uploads')) {
                    picUrl = `${BASE_URL}${picUrl}`;
                }
                console.log('Sidebar - Profile picture URL:', picUrl);
                setProfilePic(picUrl);
            }
        } catch (error) {
            console.error('Error fetching admin profile:', error);
        }
    };

    const partnerLinks = [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/leads', label: 'My Leads', icon: FileText },
        { href: '/leads/new', label: 'Submit Lead', icon: PlusCircle },
        { href: '/commissions', label: 'Commissions', icon: DollarSign },
    ];

    const adminLinks = [
        { href: '/admin', label: 'Overview', icon: LayoutDashboard },
        { href: '/admin/leads', label: 'All Leads', icon: FileText },
        { href: '/admin/approvals', label: 'Lead Approvals', icon: CheckCircle },
        { href: '/admin/partners', label: 'Partners', icon: Users },
        { href: '/admin/commissions', label: 'Commissions', icon: DollarSign },
        { href: '/admin/profile', label: 'Profile', icon: UserCircle },
    ];

    const links = role === 'admin' ? adminLinks : partnerLinks;

    const handleLogout = () => {
        logout();
    };

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-nexavvy-dark-card rounded-lg border border-nexavvy-cyan/30"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar */}
            <aside className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 bg-nexavvy-dark-secondary border-r border-nexavvy-cyan/20
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="p-6 border-b border-nexavvy-cyan/20">
                        <h1 className="text-2xl font-bold gradient-text">
                            FT Nexavvy
                        </h1>
                        <p className="text-sm text-gray-400 mt-1">
                            {role === 'admin' ? 'Admin Panel' : 'Partner Dashboard'}
                        </p>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-2">
                        {links.map((link) => {
                            const Icon = link.icon;
                            const isActive = pathname === link.href;

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-200
                    ${isActive
                                            ? 'bg-gradient-nexavvy text-white shadow-lg'
                                            : 'text-gray-400 hover:text-white hover:bg-nexavvy-dark-card'
                                        }
                  `}
                                >
                                    <Icon size={20} />
                                    <span className="font-medium">{link.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Info & Logout */}
                    <div className="p-4 border-t border-nexavvy-cyan/20">
                        <div className="mb-3 p-3 bg-nexavvy-dark-card rounded-lg flex items-center gap-3">
                            {profilePic ? (
                                <img
                                    src={profilePic}
                                    alt="Profile"
                                    className="w-10 h-10 rounded-full object-cover border-2 border-nexavvy-cyan"
                                />
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-gradient-nexavvy flex items-center justify-center text-white font-bold">
                                    {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">{user?.name || 'User'}</p>
                                <p className="text-xs text-gray-400 truncate">{user?.email || 'user@example.com'}</p>
                            </div>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                            <LogOut size={20} />
                            <span className="font-medium">Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/50 z-30"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
