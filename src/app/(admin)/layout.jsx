'use client';

import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';
import ProtectedRoute from '@/components/layout/ProtectedRoute';

export default function AdminLayout({ children }) {
    return (
        <ProtectedRoute allowedRoles={['admin']}>
            <div className="flex h-screen bg-nexavvy-dark">
                <Sidebar role="admin" />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <main className="flex-1 overflow-y-auto">
                        {children}
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
