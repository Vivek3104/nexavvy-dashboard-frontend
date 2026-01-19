'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/authStore';

export default function ProtectedRoute({ children, allowedRoles = [] }) {
    const router = useRouter();
    const { user, isAuthenticated, isLoading, initialize } = useAuthStore();

    useEffect(() => {
        initialize();
    }, [initialize]);

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated) {
                router.push('/login');
            } else if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
                // Redirect to appropriate dashboard if role not allowed
                router.push(user?.role === 'admin' ? '/admin' : '/dashboard');
            }
        }
    }, [isAuthenticated, isLoading, user, allowedRoles, router]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-nexavvy-dark">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-nexavvy-cyan border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 text-gray-400">Loading...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
        return null;
    }

    return <>{children}</>;
}
