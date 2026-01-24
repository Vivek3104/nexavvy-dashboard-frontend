'use client';

import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';
import ProtectedRoute from '@/components/layout/ProtectedRoute';
import PageTransition from '@/components/layout/PageTransition';

export default function PartnerLayout({ children }) {
    return (
        <ProtectedRoute allowedRoles={['partner']}>
            <div className="flex h-screen bg-nexavvy-dark">
                <Sidebar role="partner" />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <main className="flex-1 overflow-y-auto">
                        <PageTransition>
                            {children}
                        </PageTransition>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
