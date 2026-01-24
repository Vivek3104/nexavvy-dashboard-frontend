'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import Input from '@/components/ui/Input';
import PhoneInput from '@/components/ui/PhoneInput';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { api } from '@/lib/apiClient';
import useAuthStore from '@/store/authStore';
import { Loader2, Shield, ArrowLeft } from 'lucide-react';

export default function AdminLoginPage() {
    const router = useRouter();
    const { login } = useAuthStore();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        setIsLoading(true);
        setError('');

        try {
            const response = await api.login(data);
            const { token, user } = response.data;

            // Check if user is actually an admin
            if (user.role !== 'admin') {
                setError('Access denied. Admin credentials required.');
                setIsLoading(false);
                return;
            }

            // Save to store
            login(user, token);

            // Redirect to admin dashboard
            router.push('/admin');
        } catch (err) {
            // Check if user needs verification
            if (err.response?.data?.requiresVerification) {
                const userId = err.response.data.userId;
                router.push(`/verify-otp?userId=${userId}&email=${encodeURIComponent(data.email)}`);
                return;
            }

            setError(err.response?.data?.message || 'Invalid credentials');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="animate-slide-up">
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-nexavvy rounded-full mb-4">
                    <Shield size={32} className="text-white" />
                </div>
                <h1 className="text-3xl font-bold gradient-text mb-2">
                    FT Nexavvy
                </h1>
                <p className="text-gray-400">Admin Login</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm">
                        {error}
                    </div>
                )}

                <PhoneInput
                    label="Mobile Number"
                    placeholder="9876543210"
                    {...register('mobile', {
                        required: 'Mobile number is required',
                        minLength: {
                            value: 10,
                            message: 'Mobile number must be at least 10 digits'
                        }
                    })}
                    error={errors.mobile?.message}
                />

                <Input
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    {...register('password', {
                        required: 'Password is required',
                        minLength: {
                            value: 6,
                            message: 'Password must be at least 6 characters'
                        }
                    })}
                    error={errors.password?.message}
                />

                <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            Signing in...
                        </>
                    ) : (
                        <>
                            <Shield size={20} />
                            Admin Sign In
                        </>
                    )}
                </Button>
            </form>

            {/* Registration Link */}
            <div className="mt-6 text-center">
                <p className="text-sm text-gray-400">
                    Need admin access?{' '}
                    <Link href="/register-admin" className="text-nexavvy-cyan hover:text-nexavvy-green transition-colors font-medium">
                        Register as Admin
                    </Link>
                </p>
            </div>

            {/* Back to User Login */}
            <div className="mt-6 pt-6 border-t border-nexavvy-cyan/20">
                <Link href="/login">
                    <Button
                        type="button"
                        variant="secondary"
                        className="w-full"
                    >
                        <ArrowLeft size={20} />
                        Back to User Login
                    </Button>
                </Link>
            </div>
        </Card>
    );
}
