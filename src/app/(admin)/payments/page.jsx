'use client';

import { useEffect, useState } from 'react';
import { Check, X, Clock, DollarSign } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Topbar from '@/components/layout/Topbar';
import axios from 'axios';

export default function AdminPaymentsPage() {
    const [payments, setPayments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('pending');
    const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 0 });
    const [showModal, setShowModal] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [modalType, setModalType] = useState(''); // 'approve' or 'reject'
    const [transactionId, setTransactionId] = useState('');
    const [rejectionReason, setRejectionReason] = useState('');

    useEffect(() => {
        fetchPayments();
    }, [activeTab, pagination.page]);

    const fetchPayments = async () => {
        try {
            setIsLoading(true);
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            let url = `${API_URL}/payments?page=${pagination.page}&limit=${pagination.limit}`;

            if (activeTab === 'pending') {
                url = `${API_URL}/payments/pending?page=${pagination.page}&limit=${pagination.limit}`;
            } else if (activeTab !== 'all') {
                url += `&status=${activeTab}`;
            }

            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setPayments(response.data.data);
            setPagination(response.data.pagination);
        } catch (error) {
            console.error('Error fetching payments:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleApprove = async () => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.put(
                `${API_URL}/payments/${selectedPayment._id}/approve`,
                { transactionId },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setShowModal(false);
            setTransactionId('');
            fetchPayments();
        } catch (error) {
            console.error('Error approving payment:', error);
        }
    };

    const handleReject = async () => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.put(
                `${API_URL}/payments/${selectedPayment._id}/reject`,
                { rejectionReason },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setShowModal(false);
            setRejectionReason('');
            fetchPayments();
        } catch (error) {
            console.error('Error rejecting payment:', error);
        }
    };

    const tabs = [
        { id: 'pending', label: 'Pending', icon: Clock },
        { id: 'all', label: 'All Requests', icon: DollarSign },
        { id: 'approved', label: 'Approved', icon: Check },
        { id: 'rejected', label: 'Rejected', icon: X },
    ];

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
            approved: 'bg-green-500/20 text-green-500 border-green-500/30',
            rejected: 'bg-red-500/20 text-red-500 border-red-500/30',
        };
        return badges[status] || 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    };

    return (
        <div className="p-6 space-y-6">
            <Topbar title="Payment Management" />

            {/* Tabs */}
            <Card>
                <div className="flex flex-wrap gap-2">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    setPagination({ ...pagination, page: 1 });
                                }}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === tab.id
                                        ? 'bg-gradient-nexavvy text-white'
                                        : 'bg-nexavvy-dark-secondary text-gray-400 hover:text-white'
                                    }`}
                            >
                                <Icon size={18} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </Card>

            {/* Payments Table */}
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-nexavvy-cyan/20">
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">User</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Amount</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Period</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Bank Details</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Status</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Requested On</th>
                                <th className="text-left p-4 text-sm font-semibold text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan="7" className="text-center p-8 text-gray-400">
                                        Loading payments...
                                    </td>
                                </tr>
                            ) : payments.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center p-8 text-gray-400">
                                        No payment requests found
                                    </td>
                                </tr>
                            ) : (
                                payments.map((payment) => (
                                    <tr
                                        key={payment._id}
                                        className="border-b border-nexavvy-cyan/10 hover:bg-nexavvy-dark-secondary/50 transition-colors"
                                    >
                                        <td className="p-4">
                                            <p className="text-white font-medium">{payment.userId?.name}</p>
                                            <p className="text-xs text-gray-400">{payment.userId?.email}</p>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-lg font-bold text-nexavvy-cyan">₹{payment.amount}</p>
                                        </td>
                                        <td className="p-4 text-white">
                                            {payment.month} {payment.year}
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm text-white">{payment.accountHolderName}</p>
                                            <p className="text-xs text-gray-400">{payment.bankName}</p>
                                            <p className="text-xs text-gray-400">A/C: {payment.accountNumber}</p>
                                            <p className="text-xs text-gray-400">IFSC: {payment.ifscCode}</p>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getStatusBadge(payment.status)}`}>
                                                {payment.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-gray-400">
                                            {new Date(payment.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="p-4">
                                            {payment.status === 'pending' && (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedPayment(payment);
                                                            setModalType('approve');
                                                            setShowModal(true);
                                                        }}
                                                        className="p-2 hover:bg-green-500/20 rounded-lg transition-colors"
                                                        title="Approve"
                                                    >
                                                        <Check size={18} className="text-green-500" />
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            setSelectedPayment(payment);
                                                            setModalType('reject');
                                                            setShowModal(true);
                                                        }}
                                                        className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                                                        title="Reject"
                                                    >
                                                        <X size={18} className="text-red-500" />
                                                    </button>
                                                </div>
                                            )}
                                            {payment.status === 'approved' && payment.transactionId && (
                                                <p className="text-xs text-gray-400">TXN: {payment.transactionId}</p>
                                            )}
                                            {payment.status === 'rejected' && payment.rejectionReason && (
                                                <p className="text-xs text-red-400">{payment.rejectionReason}</p>
                                            )}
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
                            {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} requests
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

            {/* Approve/Reject Modal */}
            {showModal && selectedPayment && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <Card className="max-w-md w-full mx-4">
                        <h3 className="text-lg font-semibold text-white mb-4">
                            {modalType === 'approve' ? 'Approve Payment' : 'Reject Payment'}
                        </h3>

                        <div className="mb-4">
                            <p className="text-sm text-gray-400">User: {selectedPayment.userId?.name}</p>
                            <p className="text-sm text-gray-400">Amount: ₹{selectedPayment.amount}</p>
                            <p className="text-sm text-gray-400">Period: {selectedPayment.month} {selectedPayment.year}</p>
                        </div>

                        {modalType === 'approve' ? (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Transaction ID (Optional)</label>
                                    <input
                                        type="text"
                                        value={transactionId}
                                        onChange={(e) => setTransactionId(e.target.value)}
                                        placeholder="Enter transaction ID..."
                                        className="w-full p-3 bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg focus:border-nexavvy-cyan focus:outline-none text-white"
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Rejection Reason *</label>
                                    <textarea
                                        value={rejectionReason}
                                        onChange={(e) => setRejectionReason(e.target.value)}
                                        placeholder="Enter reason for rejection..."
                                        className="w-full p-3 bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg focus:border-nexavvy-cyan focus:outline-none text-white min-h-[100px]"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="flex gap-3 mt-6">
                            <Button
                                onClick={modalType === 'approve' ? handleApprove : handleReject}
                                className="flex-1"
                                disabled={modalType === 'reject' && !rejectionReason}
                            >
                                {modalType === 'approve' ? 'Approve' : 'Reject'}
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => {
                                    setShowModal(false);
                                    setTransactionId('');
                                    setRejectionReason('');
                                }}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
