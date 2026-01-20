'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, FileText, Upload, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Topbar from '@/components/layout/Topbar';
import axios from 'axios';

export default function RequestPaymentPage() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [showKYCModal, setShowKYCModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        amount: '',
        month: '',
        year: new Date().getFullYear(),
        accountHolderName: '',
        accountNumber: '',
        ifscCode: '',
        bankName: '',
        branch: '',
    });

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check KYC status
        if (!user || user.kycStatus !== 'verified') {
            setShowKYCModal(true);
            return;
        }

        try {
            setIsLoading(true);
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.post(
                `${API_URL}/payments/request`,
                formData,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            alert('Payment request submitted successfully!');
            router.push('/payments/history');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to submit request');
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="p-6 space-y-6">
            <Topbar title="Request Payment" />

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Amount (₹)"
                            type="number"
                            name="amount"
                            value={formData.amount}
                            onChange={handleChange}
                            required
                            placeholder="Enter amount"
                        />
                        <Input
                            label="Month"
                            type="text"
                            name="month"
                            value={formData.month}
                            onChange={handleChange}
                            required
                            placeholder="e.g., January"
                        />
                        <Input
                            label="Year"
                            type="number"
                            name="year"
                            value={formData.year}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="Account Holder Name"
                            type="text"
                            name="accountHolderName"
                            value={formData.accountHolderName}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="Account Number"
                            type="text"
                            name="accountNumber"
                            value={formData.accountNumber}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="IFSC Code"
                            type="text"
                            name="ifscCode"
                            value={formData.ifscCode}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="Bank Name"
                            type="text"
                            name="bankName"
                            value={formData.bankName}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="Branch"
                            type="text"
                            name="branch"
                            value={formData.branch}
                            onChange={handleChange}
                        />
                    </div>

                    <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                        {isLoading ? 'Submitting...' : 'Submit Request'}
                    </Button>
                </form>
            </Card>

            {/* KYC Modal */}
            {showKYCModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="max-w-md w-full">
                        <div className="text-center mb-6">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500/20 rounded-full mb-4">
                                <AlertCircle size={32} className="text-yellow-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">KYC Verification Required</h3>
                            <p className="text-gray-400">
                                You need to complete your KYC verification before requesting payment withdrawal.
                            </p>
                        </div>

                        <div className="space-y-4 mb-6">
                            <div className="p-4 bg-nexavvy-dark-secondary rounded-lg">
                                <h4 className="text-white font-semibold mb-3">KYC Status:</h4>
                                <div className="flex items-center gap-2">
                                    {user?.kycStatus === 'pending' && (
                                        <>
                                            <AlertCircle size={20} className="text-yellow-500" />
                                            <span className="text-yellow-500">Pending - Not Submitted</span>
                                        </>
                                    )}
                                    {user?.kycStatus === 'submitted' && (
                                        <>
                                            <FileText size={20} className="text-blue-500" />
                                            <span className="text-blue-500">Submitted - Under Review</span>
                                        </>
                                    )}
                                    {user?.kycStatus === 'rejected' && (
                                        <>
                                            <AlertCircle size={20} className="text-red-500" />
                                            <span className="text-red-500">Rejected - Please Resubmit</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="p-4 bg-nexavvy-dark-secondary rounded-lg">
                                <h4 className="text-white font-semibold mb-2">Next Steps:</h4>
                                <ol className="space-y-2 text-sm text-gray-300">
                                    <li className="flex gap-2">
                                        <span className="text-nexavvy-cyan">1.</span>
                                        <span>Go to Profile → KYC Section</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-nexavvy-cyan">2.</span>
                                        <span>Upload required documents</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-nexavvy-cyan">3.</span>
                                        <span>Wait for admin verification</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-nexavvy-cyan">4.</span>
                                        <span>Once verified, you can request payments</span>
                                    </li>
                                </ol>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button onClick={() => router.push('/profile')} className="flex-1">
                                <Upload size={18} />
                                Complete KYC
                            </Button>
                            <Button variant="secondary" onClick={() => setShowKYCModal(false)} className="flex-1">
                                Close
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
