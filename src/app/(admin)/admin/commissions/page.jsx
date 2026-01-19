'use client';

import { useState, useEffect } from 'react';
import { DollarSign, CheckCircle, XCircle, Clock, User, Calendar } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';

export default function AdminCommissionsPage() {
    const [commissions, setCommissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [selectedCommission, setSelectedCommission] = useState(null);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentDetails, setPaymentDetails] = useState({
        paymentMethod: 'bank_transfer',
        transactionId: '',
        remarks: '',
    });

    useEffect(() => {
        // Mock data - replace with API call to /api/admin/commissions
        const mockCommissions = [
            {
                _id: '1',
                partnerId: { name: 'Amit Patel', email: 'partner@demo.com' },
                amount: 2250,
                month: 'January 2024',
                leads: [{}, {}, {}],
                status: 'pending',
                requestedAt: '2024-01-25T10:00:00Z',
            },
            {
                _id: '2',
                partnerId: { name: 'Sneha Gupta', email: 'sneha@demo.com' },
                amount: 750,
                month: 'January 2024',
                leads: [{}],
                status: 'approved',
                requestedAt: '2024-01-26T10:00:00Z',
                approvedAt: '2024-01-27T10:00:00Z',
            },
        ];

        setTimeout(() => {
            setCommissions(mockCommissions);
            setLoading(false);
        }, 500);
    }, []);

    const filteredCommissions = commissions.filter((c) => {
        if (filter === 'all') return true;
        return c.status === filter;
    });

    const handleApprove = async (commissionId) => {
        // TODO: Call API /api/admin/commissions/:id/approve
        console.log('Approving commission:', commissionId);
        setCommissions(
            commissions.map((c) =>
                c._id === commissionId ? { ...c, status: 'approved', approvedAt: new Date() } : c
            )
        );
    };

    const handleReject = async (commissionId) => {
        // TODO: Call API /api/admin/commissions/:id/reject
        console.log('Rejecting commission:', commissionId);
        setCommissions(
            commissions.map((c) => (c._id === commissionId ? { ...c, status: 'rejected' } : c))
        );
    };

    const handleMarkPaid = async () => {
        if (!selectedCommission || !paymentDetails.transactionId.trim()) return;

        // TODO: Call API /api/admin/commissions/:id/paid
        console.log('Marking as paid:', selectedCommission._id, paymentDetails);
        setCommissions(
            commissions.map((c) =>
                c._id === selectedCommission._id
                    ? { ...c, status: 'paid', paidAt: new Date(), ...paymentDetails }
                    : c
            )
        );
        setShowPaymentModal(false);
        setSelectedCommission(null);
        setPaymentDetails({ paymentMethod: 'bank_transfer', transactionId: '', remarks: '' });
    };

    const openPaymentModal = (commission) => {
        setSelectedCommission(commission);
        setShowPaymentModal(true);
    };

    const totalPending = commissions.filter((c) => c.status === 'pending').length;
    const totalApproved = commissions.filter((c) => c.status === 'approved').length;
    const totalPaid = commissions.filter((c) => c.status === 'paid').length;
    const totalAmount = commissions.reduce((sum, c) => sum + c.amount, 0);

    const getStatusBadge = (status) => {
        switch (status) {
            case 'pending':
                return <Badge variant="warning">Pending</Badge>;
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

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold gradient-text">Commission Management</h1>
                <p className="text-gray-400 mt-2">Review and process partner commission requests</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Total Amount</p>
                            <p className="text-2xl font-bold mt-1">₹{totalAmount.toLocaleString()}</p>
                        </div>
                        <DollarSign className="text-nexavvy-cyan" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Pending</p>
                            <p className="text-2xl font-bold mt-1">{totalPending}</p>
                        </div>
                        <Clock className="text-yellow-500" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Approved</p>
                            <p className="text-2xl font-bold mt-1">{totalApproved}</p>
                        </div>
                        <CheckCircle className="text-blue-500" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Paid</p>
                            <p className="text-2xl font-bold mt-1">{totalPaid}</p>
                        </div>
                        <CheckCircle className="text-green-500" size={32} />
                    </div>
                </Card>
            </div>

            {/* Filter */}
            <Card>
                <div className="flex gap-3">
                    {['all', 'pending', 'approved', 'paid', 'rejected'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${filter === status
                                    ? 'bg-gradient-nexavvy text-white'
                                    : 'bg-nexavvy-dark-secondary text-gray-400 hover:text-white'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </Card>

            {/* Commissions List */}
            <div className="space-y-4">
                {loading ? (
                    <Card>
                        <p className="text-center py-8 text-gray-400">Loading commissions...</p>
                    </Card>
                ) : filteredCommissions.length === 0 ? (
                    <Card>
                        <p className="text-center py-8 text-gray-400">No commissions found</p>
                    </Card>
                ) : (
                    filteredCommissions.map((commission) => (
                        <Card key={commission._id} hover>
                            <div className="space-y-4">
                                {/* Header */}
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold text-white">
                                            ₹{commission.amount.toLocaleString()}
                                        </h3>
                                        <p className="text-sm text-gray-400 mt-1">
                                            {commission.partnerId.name} • {commission.month}
                                        </p>
                                    </div>
                                    {getStatusBadge(commission.status)}
                                </div>

                                {/* Details */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <User size={16} className="text-nexavvy-cyan" />
                                        <span>{commission.partnerId.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <Calendar size={16} className="text-nexavvy-cyan" />
                                        <span>
                                            Requested:{' '}
                                            {new Date(commission.requestedAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <CheckCircle size={16} className="text-nexavvy-cyan" />
                                        <span>{commission.leads.length} converted leads</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                {commission.status === 'pending' && (
                                    <div className="flex gap-3 pt-4 border-t border-nexavvy-cyan/20">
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
                                    </div>
                                )}

                                {commission.status === 'approved' && (
                                    <div className="pt-4 border-t border-nexavvy-cyan/20">
                                        <Button
                                            variant="primary"
                                            onClick={() => openPaymentModal(commission)}
                                            className="w-full"
                                        >
                                            <DollarSign size={18} />
                                            Mark as Paid
                                        </Button>
                                    </div>
                                )}

                                {commission.status === 'paid' && commission.transactionId && (
                                    <div className="pt-4 border-t border-nexavvy-cyan/20 text-sm text-gray-400">
                                        <p>
                                            <span className="text-gray-500">Transaction ID:</span>{' '}
                                            {commission.transactionId}
                                        </p>
                                        <p className="mt-1">
                                            <span className="text-gray-500">Paid on:</span>{' '}
                                            {new Date(commission.paidAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </Card>
                    ))
                )}
            </div>

            {/* Payment Modal */}
            <Modal
                isOpen={showPaymentModal}
                onClose={() => {
                    setShowPaymentModal(false);
                    setSelectedCommission(null);
                    setPaymentDetails({ paymentMethod: 'bank_transfer', transactionId: '', remarks: '' });
                }}
                title="Mark Commission as Paid"
            >
                <div className="space-y-4">
                    <p className="text-gray-400">
                        Enter payment details for commission of ₹
                        {selectedCommission?.amount.toLocaleString()}
                    </p>

                    <Select
                        label="Payment Method"
                        value={paymentDetails.paymentMethod}
                        onChange={(e) =>
                            setPaymentDetails({ ...paymentDetails, paymentMethod: e.target.value })
                        }
                        options={[
                            { value: 'bank_transfer', label: 'Bank Transfer' },
                            { value: 'upi', label: 'UPI' },
                            { value: 'cheque', label: 'Cheque' },
                            { value: 'cash', label: 'Cash' },
                        ]}
                    />

                    <Input
                        label="Transaction ID / Reference Number"
                        value={paymentDetails.transactionId}
                        onChange={(e) =>
                            setPaymentDetails({ ...paymentDetails, transactionId: e.target.value })
                        }
                        placeholder="Enter transaction ID"
                        required
                    />

                    <Textarea
                        label="Remarks (Optional)"
                        value={paymentDetails.remarks}
                        onChange={(e) =>
                            setPaymentDetails({ ...paymentDetails, remarks: e.target.value })
                        }
                        placeholder="Add any additional notes..."
                        rows={3}
                    />

                    <div className="flex gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setShowPaymentModal(false);
                                setSelectedCommission(null);
                                setPaymentDetails({
                                    paymentMethod: 'bank_transfer',
                                    transactionId: '',
                                    remarks: '',
                                });
                            }}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleMarkPaid}
                            disabled={!paymentDetails.transactionId.trim()}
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
