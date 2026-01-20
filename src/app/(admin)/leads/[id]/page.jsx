'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, User, Building, Mail, Phone, MapPin, Globe, Package, Calendar } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Topbar from '@/components/layout/Topbar';
import axios from 'axios';

export default function LeadDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const [lead, setLead] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [statusReason, setStatusReason] = useState('');
    const [showReasonModal, setShowReasonModal] = useState(false);
    const [newStatus, setNewStatus] = useState('');

    useEffect(() => {
        if (params.id) {
            fetchLeadDetails();
        }
    }, [params.id]);

    const fetchLeadDetails = async () => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            const response = await axios.get(`${API_URL}/leads/${params.id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setLead(response.data.data);
        } catch (error) {
            console.error('Error fetching lead details:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleStatusUpdate = async () => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.put(
                `${API_URL}/leads/${params.id}/status`,
                { status: newStatus, reason: statusReason },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setShowReasonModal(false);
            setStatusReason('');
            fetchLeadDetails();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
            pipeline: 'bg-blue-500/20 text-blue-500 border-blue-500/30',
            joined: 'bg-green-500/20 text-green-500 border-green-500/30',
            rejected: 'bg-red-500/20 text-red-500 border-red-500/30',
        };
        return badges[status] || 'bg-gray-500/20 text-gray-500 border-gray-500/30';
    };

    if (isLoading) {
        return (
            <div className="p-6">
                <Topbar title="Lead Details" />
                <Card className="mt-6">
                    <p className="text-center text-gray-400">Loading...</p>
                </Card>
            </div>
        );
    }

    if (!lead) {
        return (
            <div className="p-6">
                <Topbar title="Lead Details" />
                <Card className="mt-6">
                    <p className="text-center text-gray-400">Lead not found</p>
                </Card>
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="secondary" onClick={() => router.back()}>
                    <ArrowLeft size={20} />
                    Back
                </Button>
                <Topbar title="Lead Details" />
            </div>

            {/* Lead Information */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <h3 className="text-lg font-semibold text-white mb-4">Client Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-start gap-3">
                                <User className="text-nexavvy-cyan mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Client Name</p>
                                    <p className="text-white font-medium">{lead.clientName}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Building className="text-nexavvy-cyan mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Business Name</p>
                                    <p className="text-white font-medium">{lead.businessName}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Phone className="text-nexavvy-cyan mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Mobile</p>
                                    <p className="text-white font-medium">{lead.mobile}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail className="text-nexavvy-cyan mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Email</p>
                                    <p className="text-white font-medium">{lead.email}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin className="text-nexavvy-cyan mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">City</p>
                                    <p className="text-white font-medium">{lead.city}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Building className="text-nexavvy-cyan mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Business Type</p>
                                    <p className="text-white font-medium">{lead.businessType}</p>
                                </div>
                            </div>
                            {lead.website && (
                                <div className="flex items-start gap-3">
                                    <Globe className="text-nexavvy-cyan mt-1" size={20} />
                                    <div>
                                        <p className="text-sm text-gray-400">Website</p>
                                        <a
                                            href={lead.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-nexavvy-cyan hover:text-nexavvy-green"
                                        >
                                            {lead.website}
                                        </a>
                                    </div>
                                </div>
                            )}
                            <div className="flex items-start gap-3 md:col-span-2">
                                <Package className="text-nexavvy-cyan mt-1" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Services/Products</p>
                                    <p className="text-white font-medium">{lead.servicesProducts}</p>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Status History */}
                    {lead.statusHistory && lead.statusHistory.length > 0 && (
                        <Card>
                            <h3 className="text-lg font-semibold text-white mb-4">Status History</h3>
                            <div className="space-y-3">
                                {lead.statusHistory.map((history, index) => (
                                    <div key={index} className="flex items-start gap-3 p-3 bg-nexavvy-dark rounded-lg">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadge(history.status)}`}>
                                                    {history.status}
                                                </span>
                                                <span className="text-xs text-gray-400">
                                                    {new Date(history.changedAt).toLocaleString()}
                                                </span>
                                            </div>
                                            {history.reason && (
                                                <p className="text-sm text-gray-300">{history.reason}</p>
                                            )}
                                            {history.changedBy && (
                                                <p className="text-xs text-gray-500 mt-1">
                                                    by {history.changedBy.name}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Status Card */}
                    <Card>
                        <h3 className="text-lg font-semibold text-white mb-4">Lead Status</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-gray-400">Current Status:</span>
                                <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getStatusBadge(lead.status)}`}>
                                    {lead.status}
                                </span>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm text-gray-400">Update Status:</p>
                                {['pending', 'pipeline', 'joined', 'rejected'].map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => {
                                            setNewStatus(status);
                                            if (status === 'rejected') {
                                                setShowReasonModal(true);
                                            } else {
                                                handleStatusUpdate();
                                            }
                                        }}
                                        disabled={lead.status === status}
                                        className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-colors ${lead.status === status
                                                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                                : 'bg-nexavvy-dark-secondary text-white hover:bg-nexavvy-cyan/20'
                                            }`}
                                    >
                                        Mark as {status.charAt(0).toUpperCase() + status.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </Card>

                    {/* Submitted By */}
                    <Card>
                        <h3 className="text-lg font-semibold text-white mb-4">Submitted By</h3>
                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-gray-400">Name</p>
                                <p className="text-white font-medium">{lead.submittedBy?.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Email</p>
                                <p className="text-white">{lead.submittedBy?.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Mobile</p>
                                <p className="text-white">{lead.submittedBy?.mobile}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Submitted On</p>
                                <p className="text-white">{new Date(lead.createdAt).toLocaleString()}</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Reason Modal */}
            {showReasonModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <Card className="max-w-md w-full mx-4">
                        <h3 className="text-lg font-semibold text-white mb-4">Rejection Reason</h3>
                        <textarea
                            value={statusReason}
                            onChange={(e) => setStatusReason(e.target.value)}
                            placeholder="Enter reason for rejection..."
                            className="w-full p-3 bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg focus:border-nexavvy-cyan focus:outline-none text-white min-h-[100px]"
                        />
                        <div className="flex gap-3 mt-4">
                            <Button onClick={handleStatusUpdate} className="flex-1">
                                Confirm
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => {
                                    setShowReasonModal(false);
                                    setStatusReason('');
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
