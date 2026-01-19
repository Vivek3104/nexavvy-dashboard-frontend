'use client';

import { useEffect, useState } from 'react';
import Topbar from '@/components/layout/Topbar';
import LeadsTable from '@/components/leads/LeadsTable';
import { api } from '@/lib/apiClient';

export default function MyLeadsPage() {
    const [leads, setLeads] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        try {
            // Mock data for now - replace with actual API call
            // const response = await api.getMyLeads();
            // setLeads(response.data);

            // Mock data
            setLeads([
                {
                    id: '1',
                    date: new Date('2024-01-15'),
                    name: 'Rajesh Kumar',
                    mobile: '9876543210',
                    city: 'Mumbai',
                    businessName: 'Kumar Enterprises',
                    status: 'converted',
                    activeClient: true,
                    email: 'rajesh@kumar.com',
                    businessType: 'Retail',
                    website: 'https://kumarenterprises.com',
                    productServices: 'Electronics retail and wholesale',
                },
                {
                    id: '2',
                    date: new Date('2024-01-10'),
                    name: 'Priya Sharma',
                    mobile: '9123456789',
                    city: 'Delhi',
                    businessName: 'Sharma Textiles',
                    status: 'contacted',
                    activeClient: false,
                    email: 'priya@sharmatextiles.com',
                    businessType: 'Manufacturing',
                    website: '',
                    productServices: 'Textile manufacturing and export',
                },
                {
                    id: '3',
                    date: new Date('2024-01-08'),
                    name: 'Amit Patel',
                    mobile: '9988776655',
                    city: 'Ahmedabad',
                    businessName: 'Patel Foods',
                    status: 'pending',
                    activeClient: false,
                    email: 'amit@patelfoods.com',
                    businessType: 'Food & Beverage',
                    website: 'https://patelfoods.in',
                    productServices: 'Food processing and distribution',
                },
            ]);
        } catch (error) {
            console.error('Error fetching leads:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-6 space-y-6">
            <Topbar title="My Leads" />

            {isLoading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-nexavvy-cyan border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <p className="mt-4 text-gray-400">Loading leads...</p>
                    </div>
                </div>
            ) : (
                <LeadsTable leads={leads} isAdmin={false} />
            )}
        </div>
    );
}
