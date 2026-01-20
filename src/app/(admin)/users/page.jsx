'use client';

import { useEffect, useState } from 'react';
import { Search, ToggleLeft, ToggleRight, Eye } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Topbar from '@/components/layout/Topbar';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function AdminUsersPage() {
    const router = useRouter();
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 0 });

    useEffect(() => {
        fetchUsers();
    }, [pagination.page, statusFilter]);

    const fetchUsers = async () => {
        try {
            setIsLoading(true);
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            let url = `${API_URL}/users?page=${pagination.page}&limit=${pagination.limit}`;

            if (statusFilter !== 'all') {
                url += `&status=${statusFilter}`;
            }

            if (searchQuery) {
                url += `&search=${searchQuery}`;
            }

            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setUsers(response.data.data);
            setPagination(response.data.pagination);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleToggleStatus = async (userId) => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.put(
                `${API_URL}/users/${userId}/toggle-status`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            fetchUsers();
        } catch (error) {
            console.error('Error toggling user status:', error);
        }
    };

    return (
        <div className="p-6 space-y-6">
            <Topbar title="User Management" />

            {/* Filters */}
            <Card>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by name, email, or mobile..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && fetchUsers()}
                            className="w-full pl-10 pr-4 py-3 bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg focus:border-nexavvy-cyan focus:outline-none text-white"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-3 bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg focus:border-nexavvy-cyan focus:outline-none text-white"
                    >
                        <option value="all">All Users</option>
                        <option value="active">Active Only</option>
                        <option value="inactive">Inactive Only</option>
                    </select>
                    <Button onClick={fetchUsers}>
                        <Search size={20} />
                        Search
                    </Button>
                </div>
            </Card>

            {/* Users Table */}
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-nexavvy-cyan/20">
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Name</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Email</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Mobile</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Status</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Verified</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Joined</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan="7" className="text-center p-8 text-gray-400">
                                        Loading users...
                                    </td>
                                </tr>
                            ) : users.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center p-8 text-gray-400">
                                        No users found
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr
                                        key={user._id}
                                        className="border-b border-nexavvy-cyan/10 hover:bg-nexavvy-dark-secondary/50 transition-colors"
                                    >
                                        <td className="p-4">
                                            <p className="text-white font-medium">{user.name}</p>
                                        </td>
                                        <td className="p-4 text-white">{user.email}</td>
                                        <td className="p-4 text-white">{user.mobile}</td>
                                        <td className="p-4">
                                            <span
                                                className={`px-3 py-1 rounded-lg text-sm font-medium ${user.isActive
                                                        ? 'bg-green-500/20 text-green-500'
                                                        : 'bg-red-500/20 text-red-500'
                                                    }`}
                                            >
                                                {user.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span
                                                className={`px-3 py-1 rounded-lg text-sm font-medium ${user.isVerified
                                                        ? 'bg-green-500/20 text-green-500'
                                                        : 'bg-yellow-500/20 text-yellow-500'
                                                    }`}
                                            >
                                                {user.isVerified ? 'Verified' : 'Pending'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-gray-400">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => router.push(`/admin/users/${user._id}`)}
                                                    className="p-2 hover:bg-nexavvy-cyan/20 rounded-lg transition-colors"
                                                    title="View Details"
                                                >
                                                    <Eye size={18} className="text-nexavvy-cyan" />
                                                </button>
                                                <button
                                                    onClick={() => handleToggleStatus(user._id)}
                                                    className="p-2 hover:bg-nexavvy-cyan/20 rounded-lg transition-colors"
                                                    title={user.isActive ? 'Deactivate' : 'Activate'}
                                                >
                                                    {user.isActive ? (
                                                        <ToggleRight size={18} className="text-green-500" />
                                                    ) : (
                                                        <ToggleLeft size={18} className="text-red-500" />
                                                    )}
                                                </button>
                                            </div>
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
                            {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} users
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
