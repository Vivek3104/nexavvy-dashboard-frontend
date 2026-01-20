'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Mail, Phone } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import axios from 'axios';

export default function AccountInactivePage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleContactAdmin = async () => {
        try {
            setIsLoading(true);
            setError('');
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            await axios.post(
                `${API_URL}/notifications/contact-admin`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setMessage('Your request has been sent to admin. You will be contacted soon via email or WhatsApp.');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send request. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/login');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-nexavvy-dark-primary via-nexavvy-dark-secondary to-nexavvy-dark-primary">
            <Card className="w-full max-w-md animate-slide-up">
                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500/20 rounded-full mb-4">
                        <AlertCircle size={32} className="text-yellow-500" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">Account Inactive</h1>
                    <p className="text-gray-400">
                        Your account is currently inactive. Please contact admin to activate your account.
                    </p>
                </div>

                {message && (
                    <div className="mb-6 p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-500 text-sm">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm">
                        {error}
                    </div>
                )}

                <div className="space-y-4 mb-6">
                    <div className="p-4 bg-nexavvy-dark-secondary rounded-lg">
                        <h3 className="text-white font-semibold mb-3">Activation Process:</h3>
                        <ol className="space-y-2 text-sm text-gray-300">
                            <li className="flex gap-2">
                                <span className="text-nexavvy-cyan">1.</span>
                                <span>Click "Contact Admin" button below</span>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-nexavvy-cyan">2.</span>
                                <span>Admin will send you payment details for ₹999 registration fee</span>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-nexavvy-cyan">3.</span>
                                <span>Complete the payment</span>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-nexavvy-cyan">4.</span>
                                <span>Admin will activate your account</span>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-nexavvy-cyan">5.</span>
                                <span>You can start submitting leads!</span>
                            </li>
                        </ol>
                    </div>

                    <div className="p-4 bg-nexavvy-dark-secondary rounded-lg">
                        <h3 className="text-white font-semibold mb-2">Need Help?</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                                <Mail size={16} className="text-nexavvy-cyan" />
                                <span>support@nexavvy.com</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone size={16} className="text-nexavvy-cyan" />
                                <span>+91 98765 43210</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <Button
                        onClick={handleContactAdmin}
                        disabled={isLoading || !!message}
                        className="w-full"
                    >
                        {isLoading ? 'Sending...' : message ? 'Request Sent' : 'Contact Admin'}
                    </Button>
                    <Button variant="secondary" onClick={handleLogout} className="w-full">
                        Logout
                    </Button>
                </div>
            </Card>
        </div>
    );
}
