'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, Building2, User, Mail, Phone } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Textarea from '@/components/ui/Textarea';

export default function ApprovalsPage() {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedLead, setSelectedLead] = useState(null);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [rejectionReason, setRejectionReason] = useState('');

    useEffect(() => {
        // Mock data - replace with API call to /api/admin/leads/pending
        const mockLeads = [
            {
                _id: '1',
                name: 'Rajesh Kumar',
                mobile: '9876543210',
                email: 'rajesh@kumar.com',
                city: 'Mumbai',
                businessName: 'Kumar Enterprises',
                businessType: 'retail',
                productServices: 'Electronics retail',
                approvalStatus: 'pending',
                partnerName: 'Amit Patel',
                partnerEmail: 'partner@demo.com',
                createdAt: '2024-01-15T10:00:00Z',
            },
            {
                _id: '2',
                name: 'Priya Sharma',
                mobile: '9123456789',
                email: 'priya@sharma.com',
                city: 'Delhi',
                businessName: 'Sharma Textiles',
                businessType: 'manufacturing',
                productServices: 'Textile manufacturing',
                approvalStatus: 'pending',
                partnerName: 'Sneha Gupta',
                partnerEmail: 'sneha@demo.com',
                createdAt: '2024-01-16T10:00:00Z',
            },
        ];

        setTimeout(() => {
            setLeads(mockLeads);
            setLoading(false);
        }, 500);
    }, []);

    const handleApprove = async (leadId) => {
        // TODO: Call API /api/admin/leads/:id/approve
        console.log('Approving lead:', leadId);
        setLeads(leads.filter((l) => l._id !== leadId));
    };

    const handleReject = async () => {
        if (!selectedLead || !rejectionReason.trim()) return;

        // TODO: Call API /api/admin/leads/:id/reject
        console.log('Rejecting lead:', selectedLead._id, 'Reason:', rejectionReason);
        setLeads(leads.filter((l) => l._id !== selectedLead._id));
        setShowRejectModal(false);
        setSelectedLead(null);
        setRejectionReason('');
    };

    const openRejectModal = (lead) => {
        setSelectedLead(lead);
        setShowRejectModal(true);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold gradient-text">Lead Approvals</h1>
                <p className="text-gray-400 mt-2">Review and approve pending leads</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Pending Approval</p>
                            <p className="text-2xl font-bold mt-1">{leads.length}</p>
                        </div>
                        <Clock className="text-yellow-500" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Approved Today</p>
                            <p className="text-2xl font-bold mt-1">0</p>
                        </div>
                        <CheckCircle className="text-green-500" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Rejected Today</p>
                            <p className="text-2xl font-bold mt-1">0</p>
                        </div>
                        <XCircle className="text-red-500" size={32} />
                    </div>
                </Card>
            </div>

            {/* Pending Leads */}
            <div className="space-y-4">
                {loading ? (
                    <Card>
                        <p className="text-center py-8 text-gray-400">Loading pending leads...</p>
                    </Card>
                ) : leads.length === 0 ? (
                    <Card>
                        <div className="text-center py-12">
                            <CheckCircle className="mx-auto text-green-500 mb-4" size={48} />
                            <p className="text-xl font-semibold text-white">All caught up!</p>
                            <p className="text-gray-400 mt-2">No pending leads to review</p>
                        </div>
                    </Card>
                ) : (
                    leads.map((lead) => (
                        <Card key={lead._id} hover>
                            <div className="space-y-4">
                                {/* Lead Header */}
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{lead.businessName}</h3>
                                        <p className="text-sm text-gray-400 mt-1">
                                            Submitted by {lead.partnerName}
                                        </p>
                                    </div>
                                    <Badge variant="warning">Pending</Badge>
                                </div>

                                {/* Lead Details */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-gray-300">
                                            <User size={18} className="text-nexavvy-cyan" />
                                            <div>
                                                <p className="text-xs text-gray-500">Contact Person</p>
                                                <p className="font-medium">{lead.name}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 text-gray-300">
                                            <Mail size={18} className="text-nexavvy-cyan" />
                                            <div>
                                                <p className="text-xs text-gray-500">Email</p>
                                                <p className="font-medium">{lead.email}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 text-gray-300">
                                            <Phone size={18} className="text-nexavvy-cyan" />
                                            <div>
                                                <p className="text-xs text-gray-500">Mobile</p>
                                                <p className="font-medium">{lead.mobile}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-gray-300">
                                            <Building2 size={18} className="text-nexavvy-cyan" />
                                            <div>
                                                <p className="text-xs text-gray-500">Business Type</p>
                                                <p className="font-medium capitalize">{lead.businessType}</p>
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Products/Services</p>
                                            <p className="text-sm text-gray-300">{lead.productServices}</p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">City</p>
                                            <p className="text-sm text-gray-300">{lead.city}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Partner Info */}
                                <div className="pt-4 border-t border-nexavvy-cyan/20">
                                    <p className="text-xs text-gray-500 mb-2">Partner Details</p>
                                    <div className="flex items-center gap-4 text-sm text-gray-400">
                                        <span>{lead.partnerName}</span>
                                        <span>•</span>
                                        <span>{lead.partnerEmail}</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 pt-4 border-t border-nexavvy-cyan/20">
                                    <Button
                                        variant="primary"
                                        onClick={() => handleApprove(lead._id)}
                                        className="flex-1"
                                    >
                                        <CheckCircle size={18} />
                                        Approve Lead
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        onClick={() => openRejectModal(lead)}
                                        className="flex-1"
                                    >
                                        <XCircle size={18} />
                                        Reject Lead
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            {/* Reject Modal */}
            <Modal
                isOpen={showRejectModal}
                onClose={() => {
                    setShowRejectModal(false);
                    setSelectedLead(null);
                    setRejectionReason('');
                }}
                title="Reject Lead"
            >
                <div className="space-y-4">
                    <p className="text-gray-400">
                        Please provide a reason for rejecting this lead. This will be shared with the
                        partner.
                    </p>

                    <Textarea
                        label="Rejection Reason"
                        value={rejectionReason}
                        onChange={(e) => setRejectionReason(e.target.value)}
                        placeholder="e.g., Incomplete information, duplicate lead, not in target market..."
                        rows={4}
                    />

                    <div className="flex gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setShowRejectModal(false);
                                setSelectedLead(null);
                                setRejectionReason('');
                            }}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleReject}
                            disabled={!rejectionReason.trim()}
                            className="flex-1"
                        >
                            Confirm Rejection
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
