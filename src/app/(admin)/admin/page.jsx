'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, Users, FileText, CheckCircle, DollarSign } from 'lucide-react';
import Card from '@/components/ui/Card';
import Topbar from '@/components/layout/Topbar';
import { api } from '@/lib/apiClient';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalLeads: 0,
        totalPartners: 0,
        convertedLeads: 0,
        activeClients: 0,
        monthlyRevenue: 0,
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            // Mock data for now - replace with actual API call
            // const response = await api.getAdminStats();
            // setStats(response.data);

            // Mock data
            setStats({
                totalLeads: 156,
                totalPartners: 42,
                convertedLeads: 89,
                activeClients: 76,
                monthlyRevenue: 450000,
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const statCards = [
        {
            title: 'Total Leads',
            value: stats.totalLeads,
            icon: FileText,
            color: 'text-blue-500',
            bgColor: 'bg-blue-500/10',
        },
        {
            title: 'Total Partners',
            value: stats.totalPartners,
            icon: Users,
            color: 'text-purple-500',
            bgColor: 'bg-purple-500/10',
        },
        {
            title: 'Converted Leads',
            value: stats.convertedLeads,
            icon: CheckCircle,
            color: 'text-green-500',
            bgColor: 'bg-green-500/10',
        },
        {
            title: 'Active Clients',
            value: stats.activeClients,
            icon: TrendingUp,
            color: 'text-nexavvy-cyan',
            bgColor: 'bg-nexavvy-cyan/10',
        },
    ];

    return (
        <div className="p-6 space-y-6">
            <Topbar title="Admin Overview" />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.title} hover className="animate-slide-up">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                                    <p className="text-3xl font-bold text-white">
                                        {isLoading ? '...' : stat.value}
                                    </p>
                                </div>
                                <div className={`p-4 rounded-lg ${stat.bgColor}`}>
                                    <Icon className={stat.color} size={32} />
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Revenue Card */}
            <Card className="bg-gradient-nexavvy">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-white/80 mb-2">Monthly Revenue</p>
                        <p className="text-4xl font-bold text-white">
                            ₹{isLoading ? '...' : stats.monthlyRevenue.toLocaleString()}
                        </p>
                        <p className="text-white/70 text-sm mt-2">
                            Based on {stats.activeClients} active clients
                        </p>
                    </div>
                    <div className="p-6 bg-white/10 rounded-lg">
                        <DollarSign className="text-white" size={48} />
                    </div>
                </div>
            </Card>

            {/* Charts and Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">Lead Status Distribution</h3>
                    <div className="space-y-3">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm text-gray-400">Pending</span>
                                <span className="text-sm font-semibold text-yellow-500">32</span>
                            </div>
                            <div className="w-full bg-nexavvy-dark rounded-full h-2">
                                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm text-gray-400">Contacted</span>
                                <span className="text-sm font-semibold text-blue-500">35</span>
                            </div>
                            <div className="w-full bg-nexavvy-dark rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '22%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm text-gray-400">Converted</span>
                                <span className="text-sm font-semibold text-green-500">89</span>
                            </div>
                            <div className="w-full bg-nexavvy-dark rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: '57%' }}></div>
                            </div>
                        </div>
                    </div>
                </Card>

                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">Top Performing Partners</h3>
                    <div className="space-y-3">
                        {[
                            { name: 'Rajesh Kumar', leads: 24, converted: 18 },
                            { name: 'Priya Sharma', leads: 19, converted: 14 },
                            { name: 'Amit Patel', leads: 16, converted: 12 },
                            { name: 'Sneha Gupta', leads: 14, converted: 10 },
                        ].map((partner, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-nexavvy-dark rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-nexavvy rounded-full flex items-center justify-center text-white font-bold">
                                        {index + 1}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">{partner.name}</p>
                                        <p className="text-xs text-gray-400">{partner.leads} leads submitted</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-semibold text-green-500">{partner.converted} converted</p>
                                    <p className="text-xs text-gray-400">
                                        {Math.round((partner.converted / partner.leads) * 100)}% rate
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
