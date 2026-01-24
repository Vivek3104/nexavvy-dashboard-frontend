'use client';

import { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { Search, Filter, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import LeadStatusBadge from './LeadStatusBadge';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';

export default function LeadsTable({ leads = [], isAdmin = false, onStatusChange }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [sortField, setSortField] = useState('date');
    const [sortDirection, setSortDirection] = useState('desc');

    // Filter and sort leads
    const filteredLeads = useMemo(() => {
        let filtered = leads.filter(lead => {
            const matchesSearch =
                lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.city.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;

            return matchesSearch && matchesStatus;
        });

        // Sort
        filtered.sort((a, b) => {
            let aVal = a[sortField];
            let bVal = b[sortField];

            if (sortField === 'date') {
                aVal = new Date(aVal);
                bVal = new Date(bVal);
            }

            if (sortDirection === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        return filtered;
    }, [leads, searchTerm, statusFilter, sortField, sortDirection]);

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const SortIcon = ({ field }) => {
        if (sortField !== field) return null;
        return sortDirection === 'asc' ? <ChevronUp size={16} /> : <ChevronDown size={16} />;
    };

    const statusOptions = [
        { value: 'all', label: 'All Status' },
        { value: 'pending', label: 'Pending' },
        { value: 'contacted', label: 'Contacted' },
        { value: 'converted', label: 'Converted' },
        { value: 'rejected', label: 'Rejected' },
    ];

    return (
        <div className="space-y-4">
            {/* Filters */}
            <Card>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search by name, business, email, or city..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-nexavvy-dark border border-nexavvy-cyan/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-nexavvy-cyan"
                            />
                        </div>
                    </div>

                    <div className="w-full md:w-48">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full px-4 py-2.5 bg-nexavvy-dark border border-nexavvy-cyan/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-nexavvy-cyan"
                        >
                            {statusOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-4 text-sm text-gray-400">
                    Showing {filteredLeads.length} of {leads.length} leads
                </div>
            </Card>

            {/* Table */}
            <Card className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-nexavvy-cyan/20">
                            <th
                                className="text-left p-4 text-sm font-semibold text-gray-300 cursor-pointer hover:text-white"
                                onClick={() => handleSort('date')}
                            >
                                <div className="flex items-center gap-2">
                                    Date <SortIcon field="date" />
                                </div>
                            </th>
                            <th
                                className="text-left p-4 text-sm font-semibold text-gray-300 cursor-pointer hover:text-white"
                                onClick={() => handleSort('name')}
                            >
                                <div className="flex items-center gap-2">
                                    Name <SortIcon field="name" />
                                </div>
                            </th>
                            <th className="text-left p-4 text-sm font-semibold text-gray-300">Contact</th>
                            <th
                                className="text-left p-4 text-sm font-semibold text-gray-300 cursor-pointer hover:text-white"
                                onClick={() => handleSort('businessName')}
                            >
                                <div className="flex items-center gap-2">
                                    Business <SortIcon field="businessName" />
                                </div>
                            </th>
                            <th className="text-left p-4 text-sm font-semibold text-gray-300">Status</th>
                            <th className="text-left p-4 text-sm font-semibold text-gray-300">Active Client</th>
                            {isAdmin && <th className="text-left p-4 text-sm font-semibold text-gray-300">Partner</th>}
                            <th className="text-left p-4 text-sm font-semibold text-gray-300">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLeads.length === 0 ? (
                            <tr>
                                <td colSpan={isAdmin ? 8 : 7} className="text-center p-8 text-gray-400">
                                    No leads found
                                </td>
                            </tr>
                        ) : (
                            filteredLeads.map((lead) => (
                                <tr key={lead.id} className="border-b border-nexavvy-cyan/10 hover:bg-nexavvy-dark/50 transition-colors">
                                    <td className="p-4 text-sm text-gray-300">
                                        {format(new Date(lead.date), 'MMM dd, yyyy')}
                                    </td>
                                    <td className="p-4">
                                        <div>
                                            <p className="text-sm font-medium text-white">{lead.name}</p>
                                            <p className="text-xs text-gray-400">{lead.city}</p>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div>
                                            <p className="text-sm text-gray-300">{lead.mobile}</p>
                                            <p className="text-xs text-gray-400">{lead.email}</p>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div>
                                            <p className="text-sm font-medium text-white">{lead.businessName}</p>
                                            <p className="text-xs text-gray-400">{lead.businessType}</p>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <LeadStatusBadge status={lead.status} />
                                    </td>
                                    <td className="p-4">
                                        {lead.activeClient ? (
                                            <Badge className="bg-green-500">Yes</Badge>
                                        ) : (
                                            <Badge className="bg-gray-500">No</Badge>
                                        )}
                                    </td>
                                    {isAdmin && (
                                        <td className="p-4 text-sm text-gray-300">
                                            {lead.partnerName || 'N/A'}
                                        </td>
                                    )}
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            {lead.website && (
                                                <a
                                                    href={lead.website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-nexavvy-cyan hover:text-nexavvy-green transition-colors"
                                                    title="Visit website"
                                                >
                                                    <ExternalLink size={18} />
                                                </a>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
