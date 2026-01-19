'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Shield } from 'lucide-react';

export default function RegisterAdminPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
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

        setLoading(true);
        try {
            // TODO: Call API /api/auth/register-admin
            console.log('Admin registration data:', formData);

            // Simulate API call
            setTimeout(() => {
                router.push('/login-admin');
            }, 1000);
        } catch (err) {
            setError(err.message || 'Registration failed');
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
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="First Name"
                                value={formData.firstName}
                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                placeholder="John"
                                required
                            />

                            <Input
                                label="Last Name"
                                value={formData.lastName}
                                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                placeholder="Doe"
                                required
                            />
                        </div>

                        <Input
                            label="Email Address"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="admin@nexavvy.com"
                            required
                        />

                        <Input
                            label="Mobile Number"
                            type="tel"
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
                                {loading ? 'Creating Account...' : 'Create Admin Account'}
                            </Button>
                        </div>

                        <p className="text-center text-sm text-gray-400 mt-4">
                            Already have an account?{' '}
                            <Link href="/login-admin" className="text-nexavvy-cyan hover:text-nexavvy-green">
                                Admin Sign in
                            </Link>
                        </p>

                        <p className="text-center text-sm text-gray-400">
                            Register as partner?{' '}
                            <Link href="/register" className="text-nexavvy-cyan hover:text-nexavvy-green">
                                Partner Registration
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
