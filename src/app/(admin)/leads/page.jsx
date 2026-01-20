'use client';

import { useEffect, useState } from 'react';
import { Search, Filter, Eye, Edit, Trash2 } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Topbar from '@/components/layout/Topbar';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function AdminLeadsPage() {
    const router = useRouter();
    const [leads, setLeads] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 0 });

    useEffect(() => {
        fetchLeads();
    }, [activeTab, pagination.page]);

    const fetchLeads = async () => {
        try {
            setIsLoading(true);
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            let url = `${API_URL}/leads?page=${pagination.page}&limit=${pagination.limit}`;

            if (activeTab !== 'all') {
                url = `${API_URL}/leads/status/${activeTab}?page=${pagination.page}&limit=${pagination.limit}`;
            }

            if (searchQuery) {
                url += `&search=${searchQuery}`;
            }

            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setLeads(response.data.data);
            setPagination(response.data.pagination);
        } catch (error) {
            console.error('Error fetching leads:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = () => {
        setPagination({ ...pagination, page: 1 });
        fetchLeads();
    };

    const handleStatusChange = async (leadId, newStatus) => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.put(
                `${API_URL}/leads/${leadId}/status`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            fetchLeads();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const tabs = [
        { id: 'all', label: 'All Leads', count: pagination.total },
        { id: 'pending', label: 'Pending', count: 0 },
        { id: 'pipeline', label: 'Pipeline', count: 0 },
        { id: 'joined', label: 'Joined', count: 0 },
        { id: 'rejected', label: 'Rejected', count: 0 },
    ];

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
            pipeline: 'bg-blue-500/20 text-blue-500 border-blue-500/30',
            joined: 'bg-green-500/20 text-green-500 border-green-500/30',
            rejected: 'bg-red-500/20 text-red-500 border-red-500/30',
        };
        return badges[status] || 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    };

    return (
        <div className="p-6 space-y-6">
            <Topbar title="Lead Management" />

            {/* Tabs */}
            <Card>
                <div className="flex flex-wrap gap-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab(tab.id);
                                setPagination({ ...pagination, page: 1 });
                            }}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === tab.id
                                    ? 'bg-gradient-nexavvy text-white'
                                    : 'bg-nexavvy-dark-secondary text-gray-400 hover:text-white'
                                }`}
                        >
                            {tab.label}
                            {tab.id === 'all' && tab.count > 0 && (
                                <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                                    {tab.count}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </Card>

            {/* Search */}
            <Card>
                <div className="flex gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by client name, business, email, or mobile..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            className="w-full pl-10 pr-4 py-3 bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg focus:border-nexavvy-cyan focus:outline-none text-white"
                        />
                    </div>
                    <Button onClick={handleSearch}>
                        <Search size={20} />
                        Search
                    </Button>
                </div>
            </Card>

            {/* Leads Table */}
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-nexavvy-cyan/20">
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Client Name</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Business</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Contact</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">City</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Type</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Status</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Submitted By</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Date</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan="9" className="text-center p-8 text-gray-400">
                                        Loading leads...
                                    </td>
                                </tr>
                            ) : leads.length === 0 ? (
                                <tr>
                                    <td colSpan="9" className="text-center p-8 text-gray-400">
                                        No leads found
                                    </td>
                                </tr>
                            ) : (
                                leads.map((lead) => (
                                    <tr
                                        key={lead._id}
                                        className="border-b border-nexavvy-cyan/10 hover:bg-nexavvy-dark-secondary/50 transition-colors"
                                    >
                                        <td className="p-4">
                                            <p className="text-white font-medium">{lead.clientName}</p>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-white">{lead.businessName}</p>
                                            <p className="text-xs text-gray-400">{lead.businessType}</p>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm text-white">{lead.mobile}</p>
                                            <p className="text-xs text-gray-400">{lead.email}</p>
                                        </td>
                                        <td className="p-4 text-white">{lead.city}</td>
                                        <td className="p-4 text-white text-sm">{lead.businessType}</td>
                                        <td className="p-4">
                                            <select
                                                value={lead.status}
                                                onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                                                className={`px-3 py-1 rounded-lg text-sm font-medium border ${getStatusBadge(
                                                    lead.status
                                                )} bg-transparent cursor-pointer`}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="pipeline">Pipeline</option>
                                                <option value="joined">Joined</option>
                                                <option value="rejected">Rejected</option>
                                            </select>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm text-white">{lead.submittedBy?.name}</p>
                                            <p className="text-xs text-gray-400">{lead.submittedBy?.email}</p>
                                        </td>
                                        <td className="p-4 text-sm text-gray-400">
                                            {new Date(lead.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="p-4">
                                            <button
                                                onClick={() => router.push(`/admin/leads/${lead._id}`)}
                                                className="p-2 hover:bg-nexavvy-cyan/20 rounded-lg transition-colors"
                                            >
                                                <Eye size={18} className="text-nexavvy-cyan" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {pagination.pages > 1 && (
                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-nexavvy-cyan/20">
                        <p className="text-sm text-gray-400">
                            Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
                            {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} leads
                        </p>
                        <div className="flex gap-2">
                            <Button
                                variant="secondary"
                                onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                                disabled={pagination.page === 1}
                            >
                                Previous
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                                disabled={pagination.page === pagination.pages}
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
}
