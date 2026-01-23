'use client';

import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Clock, CheckCircle, XCircle, Eye, Search, Calendar } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Topbar from '@/components/layout/Topbar';
import axios from 'axios';

export default function AdminCommissionsPage() {
    const [commissions, setCommissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('pending');
    const [searchQuery, setSearchQuery] = useState('');
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedCommission, setSelectedCommission] = useState(null);
    const [transactionId, setTransactionId] = useState('');
    const [stats, setStats] = useState({
        totalPending: 0,
        totalApproved: 0,
        totalPaid: 0,
        pendingAmount: 0,
    });

    useEffect(() => {
        fetchCommissions();
        fetchStats();
    }, [activeTab]);

    const fetchCommissions = async () => {
        try {
            setLoading(true);
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            let url = `${API_URL}/commission/all`;
            if (activeTab !== 'all') {
                url += `?status=${activeTab}`;
            }

            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setCommissions(response.data.data || []);
        } catch (error) {
            console.error('Error fetching commissions:', error);
            setCommissions([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            const response = await axios.get(`${API_URL}/commission/stats`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setStats(response.data.data || {
                totalPending: 0,
                totalApproved: 0,
                totalPaid: 0,
                pendingAmount: 0,
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const handleApprove = async (commissionId) => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.put(
                `${API_URL}/commission/${commissionId}/approve`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            fetchCommissions();
            fetchStats();
        } catch (error) {
            console.error('Error approving commission:', error);
            alert('Failed to approve commission. Please try again.');
        }
    };

    const handleReject = async (commissionId) => {
        const reason = prompt('Please enter rejection reason:');
        if (!reason) return;

        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.put(
                `${API_URL}/commission/${commissionId}/reject`,
                { reason },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            fetchCommissions();
            fetchStats();
        } catch (error) {
            console.error('Error rejecting commission:', error);
            alert('Failed to reject commission. Please try again.');
        }
    };

    const handleMarkAsPaid = async () => {
        if (!transactionId.trim()) {
            alert('Please enter a transaction ID');
            return;
        }

        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.put(
                `${API_URL}/commission/${selectedCommission._id}/mark-paid`,
                { transactionId },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setShowPaymentModal(false);
            setSelectedCommission(null);
            setTransactionId('');
            fetchCommissions();
            fetchStats();
        } catch (error) {
            console.error('Error marking as paid:', error);
            alert('Failed to mark commission as paid. Please try again.');
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'pending':
                return <Badge variant="warning">Pending Review</Badge>;
            case 'approved':
                return <Badge variant="info">Approved</Badge>;
            case 'paid':
                return <Badge variant="success">Paid</Badge>;
            case 'rejected':
                return <Badge variant="danger">Rejected</Badge>;
            default:
                return <Badge>{status}</Badge>;
        }
    };

    const tabs = [
        { id: 'all', label: 'All Requests' },
        { id: 'pending', label: 'Pending' },
        { id: 'approved', label: 'Approved' },
        { id: 'paid', label: 'Paid' },
        { id: 'rejected', label: 'Rejected' },
    ];

    const filteredCommissions = commissions.filter((commission) => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
            commission.partner?.name?.toLowerCase().includes(query) ||
            commission.partner?.email?.toLowerCase().includes(query) ||
            commission.month?.toLowerCase().includes(query)
        );
    });

    return (
        <div className="p-6 space-y-6">
            <Topbar title="Commission Management" />

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Pending Requests</p>
                            <p className="text-2xl font-bold mt-1 text-yellow-500">{stats.totalPending}</p>
                        </div>
                        <Clock className="text-yellow-500" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Approved</p>
                            <p className="text-2xl font-bold mt-1 text-blue-500">{stats.totalApproved}</p>
                        </div>
                        <CheckCircle className="text-blue-500" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Paid</p>
                            <p className="text-2xl font-bold mt-1 text-green-500">{stats.totalPaid}</p>
                        </div>
                        <TrendingUp className="text-green-500" size={32} />
                    </div>
                </Card>

                <Card className="bg-gradient-nexavvy">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-white/80 text-sm">Pending Amount</p>
                            <p className="text-2xl font-bold mt-1 text-white">
                                ₹{stats.pendingAmount?.toLocaleString() || 0}
                            </p>
                        </div>
                        <DollarSign className="text-white" size={32} />
                    </div>
                </Card>
            </div>

            {/* Tabs */}
            <Card>
                <div className="flex flex-wrap gap-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === tab.id
                                    ? 'bg-gradient-nexavvy text-white'
                                    : 'bg-nexavvy-dark-secondary text-gray-400 hover:text-white'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </Card>

            {/* Search */}
            <Card>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by partner name, email, or month..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg focus:border-nexavvy-cyan focus:outline-none text-white"
                    />
                </div>
            </Card>

            {/* Commissions List */}
            <Card>
                <h2 className="text-xl font-bold mb-4">Commission Requests</h2>
                <div className="space-y-4">
                    {loading ? (
                        <p className="text-center py-8 text-gray-400">Loading commissions...</p>
                    ) : filteredCommissions.length === 0 ? (
                        <div className="text-center py-12">
                            <DollarSign className="mx-auto text-gray-600 mb-4" size={48} />
                            <p className="text-xl font-semibold text-white">No commission requests found</p>
                            <p className="text-gray-400 mt-2">
                                {searchQuery ? 'Try adjusting your search' : 'Commission requests will appear here'}
                            </p>
                        </div>
                    ) : (
                        filteredCommissions.map((commission) => (
                            <div
                                key={commission._id}
                                className="p-4 bg-nexavvy-dark-secondary rounded-lg border border-nexavvy-cyan/20 hover:border-nexavvy-cyan/40 transition-colors"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-bold text-white">
                                                ₹{commission.amount?.toLocaleString() || 0}
                                            </h3>
                                            {getStatusBadge(commission.status)}
                                        </div>
                                        <p className="text-sm text-gray-400">{commission.month}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3 text-sm text-gray-400">
                                    <div>
                                        <p className="text-gray-500">Partner</p>
                                        <p className="text-white font-medium">{commission.partner?.name}</p>
                                        <p className="text-xs">{commission.partner?.email}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle size={16} className="text-nexavvy-cyan" />
                                        <span>{commission.leads?.length || 0} converted leads</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} className="text-nexavvy-cyan" />
                                        <span>Requested: {new Date(commission.requestedAt).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                {commission.status === 'paid' && commission.paidAt && (
                                    <div className="mb-3 pt-3 border-t border-nexavvy-cyan/20 text-sm text-gray-400">
                                        <div className="flex items-center gap-2">
                                            <CheckCircle size={16} className="text-green-500" />
                                            <span>Paid: {new Date(commission.paidAt).toLocaleDateString()}</span>
                                        </div>
                                        {commission.transactionId && (
                                            <p className="mt-1">
                                                <span className="text-gray-500">Transaction ID:</span>{' '}
                                                {commission.transactionId}
                                            </p>
                                        )}
                                    </div>
                                )}

                                {commission.status === 'rejected' && commission.rejectionReason && (
                                    <div className="mb-3 pt-3 border-t border-nexavvy-cyan/20">
                                        <p className="text-sm text-red-400">
                                            <span className="font-semibold">Rejection Reason:</span>{' '}
                                            {commission.rejectionReason}
                                        </p>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex gap-2 pt-3 border-t border-nexavvy-cyan/20">
                                    {commission.status === 'pending' && (
                                        <>
                                            <Button
                                                variant="primary"
                                                onClick={() => handleApprove(commission._id)}
                                                className="flex-1"
                                            >
                                                <CheckCircle size={18} />
                                                Approve
                                            </Button>
                                            <Button
                                                variant="secondary"
                                                onClick={() => handleReject(commission._id)}
                                                className="flex-1"
                                            >
                                                <XCircle size={18} />
                                                Reject
                                            </Button>
                                        </>
                                    )}
                                    {commission.status === 'approved' && (
                                        <Button
                                            variant="primary"
                                            onClick={() => {
                                                setSelectedCommission(commission);
                                                setShowPaymentModal(true);
                                            }}
                                            className="flex-1"
                                        >
                                            <DollarSign size={18} />
                                            Mark as Paid
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </Card>

            {/* Payment Modal */}
            <Modal
                isOpen={showPaymentModal}
                onClose={() => {
                    setShowPaymentModal(false);
                    setSelectedCommission(null);
                    setTransactionId('');
                }}
                title="Mark Commission as Paid"
            >
                <div className="space-y-4">
                    <div className="p-4 bg-nexavvy-dark-secondary rounded-lg border border-nexavvy-cyan/30">
                        <p className="text-sm text-gray-400">Commission Amount</p>
                        <p className="text-2xl font-bold text-nexavvy-green">
                            ₹{selectedCommission?.amount?.toLocaleString() || 0}
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                            Partner: {selectedCommission?.partner?.name}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                            Transaction ID <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={transactionId}
                            onChange={(e) => setTransactionId(e.target.value)}
                            placeholder="Enter transaction/reference ID"
                            className="w-full px-4 py-3 bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg focus:border-nexavvy-cyan focus:outline-none text-white"
                        />
                    </div>

                    <div className="flex gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setShowPaymentModal(false);
                                setSelectedCommission(null);
                                setTransactionId('');
                            }}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleMarkAsPaid}
                            disabled={!transactionId.trim()}
                            className="flex-1"
                        >
                            Confirm Payment
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
