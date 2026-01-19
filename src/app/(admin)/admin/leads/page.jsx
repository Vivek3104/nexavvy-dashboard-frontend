'use client';

import { useEffect, useState } from 'react';
import Topbar from '@/components/layout/Topbar';
import LeadsTable from '@/components/leads/LeadsTable';
import { api } from '@/lib/apiClient';

export default function AdminLeadsPage() {
    const [leads, setLeads] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        try {
            // Mock data for now - replace with actual API call
            // const response = await api.getAllLeads();
            // setLeads(response.data);

            // Mock data with multiple partners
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
                    partnerId: 'p1',
                    partnerName: 'Amit Patel',
                },
                {
                    id: '2',
                    date: new Date('2024-01-14'),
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
                    partnerId: 'p2',
                    partnerName: 'Sneha Gupta',
                },
                {
                    id: '3',
                    date: new Date('2024-01-13'),
                    name: 'Vikram Singh',
                    mobile: '9988776655',
                    city: 'Jaipur',
                    businessName: 'Singh Jewellers',
                    status: 'converted',
                    activeClient: true,
                    email: 'vikram@singhjewellers.com',
                    businessType: 'Retail',
                    website: 'https://singhjewellers.in',
                    productServices: 'Gold and diamond jewellery',
                    partnerId: 'p1',
                    partnerName: 'Amit Patel',
                },
                {
                    id: '4',
                    date: new Date('2024-01-12'),
                    name: 'Meera Reddy',
                    mobile: '9876512345',
                    city: 'Hyderabad',
                    businessName: 'Reddy Foods',
                    status: 'pending',
                    activeClient: false,
                    email: 'meera@reddyfoods.com',
                    businessType: 'Food & Beverage',
                    website: '',
                    productServices: 'Organic food products',
                    partnerId: 'p3',
                    partnerName: 'Rajesh Kumar',
                },
                {
                    id: '5',
                    date: new Date('2024-01-11'),
                    name: 'Arjun Mehta',
                    mobile: '9123498765',
                    city: 'Bangalore',
                    businessName: 'Mehta Tech Solutions',
                    status: 'contacted',
                    activeClient: false,
                    email: 'arjun@mehtatech.com',
                    businessType: 'Technology',
                    website: 'https://mehtatech.com',
                    productServices: 'IT consulting and software development',
                    partnerId: 'p2',
                    partnerName: 'Sneha Gupta',
                },
                {
                    id: '6',
                    date: new Date('2024-01-10'),
                    name: 'Kavita Joshi',
                    mobile: '9988123456',
                    city: 'Pune',
                    businessName: 'Joshi Pharmaceuticals',
                    status: 'rejected',
                    activeClient: false,
                    email: 'kavita@joshipharma.com',
                    businessType: 'Healthcare',
                    website: '',
                    productServices: 'Generic medicines distribution',
                    partnerId: 'p1',
                    partnerName: 'Amit Patel',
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
            <Topbar title="All Leads" />

            {isLoading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-nexavvy-cyan border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <p className="mt-4 text-gray-400">Loading leads...</p>
                    </div>
                </div>
            ) : (
                <LeadsTable leads={leads} isAdmin={true} />
            )}
        </div>
    );
}
