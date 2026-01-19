'use client';

import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Clock, CheckCircle, Calendar, FileText } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Select from '@/components/ui/Select';

export default function PartnerCommissionsPage() {
    const [commissions, setCommissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showRequestModal, setShowRequestModal] = useState(false);
    const [selectedMonth, setSelectedMonth] = useState('');
    const [eligibleAmount, setEligibleAmount] = useState(0);
    const [eligibleLeads, setEligibleLeads] = useState(0);

    useEffect(() => {
        // Mock data - replace with API call to /api/commission/my-requests
        const mockCommissions = [
            {
                _id: '1',
                amount: 2250,
                month: 'January 2024',
                leads: [{}, {}, {}],
                status: 'pending',
                requestedAt: '2024-01-25T10:00:00Z',
            },
            {
                _id: '2',
                amount: 1500,
                month: 'December 2023',
                leads: [{}, {}],
                status: 'paid',
                requestedAt: '2023-12-28T10:00:00Z',
                paidAt: '2024-01-05T10:00:00Z',
                transactionId: 'TXN123456789',
            },
        ];

        setTimeout(() => {
            setCommissions(mockCommissions);
            setLoading(false);
        }, 500);
    }, []);

    const handleRequestCommission = async () => {
        if (!selectedMonth) return;

        // TODO: Call API /api/commission/request
        console.log('Requesting commission for:', selectedMonth);
        setShowRequestModal(false);
        setSelectedMonth('');
    };

    const totalEarned = commissions
        .filter((c) => c.status === 'paid')
        .reduce((sum, c) => sum + c.amount, 0);

    const totalPending = commissions
        .filter((c) => c.status === 'pending' || c.status === 'approved')
        .reduce((sum, c) => sum + c.amount, 0);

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

    // Generate month options for the last 6 months
    const monthOptions = [];
    for (let i = 0; i < 6; i++) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const monthYear = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        monthOptions.push({ value: monthYear, label: monthYear });
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold gradient-text">My Commissions</h1>
                    <p className="text-gray-400 mt-2">Track and request your earnings</p>
                </div>
                <Button variant="primary" onClick={() => setShowRequestModal(true)}>
                    <DollarSign size={18} />
                    Request Commission
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Total Earned</p>
                            <p className="text-2xl font-bold mt-1 text-nexavvy-green">
                                ₹{totalEarned.toLocaleString()}
                            </p>
                        </div>
                        <TrendingUp className="text-nexavvy-green" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Pending</p>
                            <p className="text-2xl font-bold mt-1 text-yellow-500">
                                ₹{totalPending.toLocaleString()}
                            </p>
                        </div>
                        <Clock className="text-yellow-500" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Total Requests</p>
                            <p className="text-2xl font-bold mt-1">{commissions.length}</p>
                        </div>
                        <FileText className="text-nexavvy-cyan" size={32} />
                    </div>
                </Card>
            </div>

            {/* Commission History */}
            <Card>
                <h2 className="text-xl font-bold mb-4">Commission History</h2>
                <div className="space-y-4">
                    {loading ? (
                        <p className="text-center py-8 text-gray-400">Loading commissions...</p>
                    ) : commissions.length === 0 ? (
                        <div className="text-center py-12">
                            <DollarSign className="mx-auto text-gray-600 mb-4" size={48} />
                            <p className="text-xl font-semibold text-white">No commissions yet</p>
                            <p className="text-gray-400 mt-2">
                                Convert leads to start earning commissions
                            </p>
                        </div>
                    ) : (
                        commissions.map((commission) => (
                            <div
                                key={commission._id}
                                className="p-4 bg-nexavvy-dark-secondary rounded-lg border border-nexavvy-cyan/20 hover:border-nexavvy-cyan/40 transition-colors"
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="text-lg font-bold text-white">
                                            ₹{commission.amount.toLocaleString()}
                                        </h3>
                                        <p className="text-sm text-gray-400 mt-1">{commission.month}</p>
                                    </div>
                                    {getStatusBadge(commission.status)}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-400">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle size={16} className="text-nexavvy-cyan" />
                                        <span>{commission.leads.length} converted leads</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} className="text-nexavvy-cyan" />
                                        <span>
                                            Requested: {new Date(commission.requestedAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    {commission.status === 'paid' && commission.paidAt && (
                                        <div className="flex items-center gap-2">
                                            <CheckCircle size={16} className="text-green-500" />
                                            <span>Paid: {new Date(commission.paidAt).toLocaleDateString()}</span>
                                        </div>
                                    )}
                                </div>

                                {commission.status === 'paid' && commission.transactionId && (
                                    <div className="mt-3 pt-3 border-t border-nexavvy-cyan/20 text-sm text-gray-400">
                                        <span className="text-gray-500">Transaction ID:</span>{' '}
                                        {commission.transactionId}
                                    </div>
                                )}

                                {commission.status === 'rejected' && commission.rejectionReason && (
                                    <div className="mt-3 pt-3 border-t border-nexavvy-cyan/20">
                                        <p className="text-sm text-red-400">
                                            <span className="font-semibold">Rejection Reason:</span>{' '}
                                            {commission.rejectionReason}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </Card>

            {/* Request Commission Modal */}
            <Modal
                isOpen={showRequestModal}
                onClose={() => {
                    setShowRequestModal(false);
                    setSelectedMonth('');
                }}
                title="Request Commission"
            >
                <div className="space-y-4">
                    <p className="text-gray-400">
                        Select the month for which you want to request commission. Only converted and
                        approved leads are eligible.
                    </p>

                    <Select
                        label="Select Month"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        options={[
                            { value: '', label: 'Choose a month...' },
                            ...monthOptions,
                        ]}
                    />

                    {selectedMonth && (
                        <div className="p-4 bg-nexavvy-dark-secondary rounded-lg border border-nexavvy-cyan/30">
                            <h4 className="font-semibold text-white mb-2">Eligible Commission</h4>
                            <p className="text-2xl font-bold text-nexavvy-green">
                                ₹{eligibleAmount.toLocaleString()}
                            </p>
                            <p className="text-sm text-gray-400 mt-1">
                                Based on {eligibleLeads} converted leads
                            </p>
                        </div>
                    )}

                    <div className="flex gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setShowRequestModal(false);
                                setSelectedMonth('');
                            }}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleRequestCommission}
                            disabled={!selectedMonth}
                            className="flex-1"
                        >
                            Submit Request
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
