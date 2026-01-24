'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Input from '@/components/ui/Input';
import PhoneInput from '@/components/ui/PhoneInput';
import Button from '@/components/ui/Button';
import { Shield, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function RegisterAdminPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: '',
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

            const response = await axios.post(`${API_URL}/auth/register-admin`, {
                name: formData.name,
                email: formData.email,
                mobile: formData.mobile,
                password: formData.password,
            });

            // Redirect to OTP verification
            const { userId, email, mobile } = response.data.data;
            router.push(`/verify-otp?userId=${userId}&email=${encodeURIComponent(email)}&mobile=${encodeURIComponent(mobile)}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-nexavvy rounded-full mb-4">
                        <Shield size={32} className="text-white" />
                    </div>
                    <h1 className="text-4xl font-bold gradient-text mb-2">FT Nexavvy</h1>
                    <p className="text-gray-400">Admin Registration</p>
                </div>

                {/* Form Card */}
                <div className="bg-nexavvy-dark-card border border-nexavvy-cyan/30 rounded-xl p-8">
                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Full Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="John Doe"
                            required
                        />

                        <Input
                            label="Email Address"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="admin@nexavvy.com"
                            required
                        />

                        <PhoneInput
                            label="WhatsApp Number"
                            value={formData.mobile}
                            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                            placeholder="9876543210"
                            required
                        />

                        <Input
                            label="Password"
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="••••••••"
                            required
                        />

                        <Input
                            label="Confirm Password"
                            type="password"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            placeholder="••••••••"
                            required
                        />

                        <div className="pt-4">
                            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} />
                                        Creating Account...
                                    </>
                                ) : (
                                    'Create Admin Account'
                                )}
                            </Button>
                        </div>

                        <p className="text-center text-sm text-gray-400 mt-4">
                            Already have an account?{' '}
                            <Link href="/login-admin" className="text-nexavvy-cyan hover:text-nexavvy-green">
                                Admin Sign in
                            </Link>
                        </p>

                        <p className="text-center text-sm text-gray-400">
                            Register as user?{' '}
                            <Link href="/register" className="text-nexavvy-cyan hover:text-nexavvy-green">
                                User Registration
                            </Link>
                        </p>
                    </form>
                </div>

                {/* Security Note */}
                <div className="mt-6 p-4 bg-nexavvy-dark-secondary/50 border border-nexavvy-cyan/20 rounded-lg">
                    <p className="text-xs text-gray-400 text-center">
                        <Shield size={14} className="inline mr-1" />
                        Admin accounts have full system access. Please use a strong password.
                    </p>
                </div>
            </div>
        </div>
    );
}
