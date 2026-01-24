'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import Input from '@/components/ui/Input';
import PhoneInput from '@/components/ui/PhoneInput';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { api } from '@/lib/apiClient';
import useAuthStore from '@/store/authStore';
import { Loader2, LogIn, Shield, CheckCircle } from 'lucide-react';
import axios from 'axios';

export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { login } = useAuthStore();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        const verified = searchParams.get('verified');
        const message = searchParams.get('message');
        if (verified === 'true' && message) {
            setSuccessMessage(decodeURIComponent(message));
        }
    }, [searchParams]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        setIsLoading(true);
        setError('');

        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const response = await axios.post(`${API_URL}/auth/login`, {
                mobile: data.mobile,
                password: data.password,
            });

            // Check if OTP is required (always true in new flow)
            if (response.data.requiresOTP) {
                const { userId, mobile, email } = response.data;
                router.push(`/verify-otp?userId=${userId}&mobile=${encodeURIComponent(mobile)}&email=${encodeURIComponent(email)}&purpose=login`);
                return;
            }

            // Fallback (shouldn't happen)
            const { token, user } = response.data;
            login(user, token);
            router.push('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="animate-slide-up">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold gradient-text mb-2">
                    FT Nexavvy
                </h1>
                <p className="text-gray-400">User Login</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {successMessage && (
                    <div className="p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-500 text-sm flex items-center gap-2">
                        <CheckCircle size={16} />
                        {successMessage}
                    </div>
                )}

                {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm">
                        {error}
                    </div>
                )}

                <PhoneInput
                    label="WhatsApp / Mobile Number"
                    placeholder="9876543210"
                    {...register('mobile', {
                        required: 'Mobile number is required'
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
                            <LogIn size={20} />
                            Sign In
                        </>
                    )}
                </Button>
            </form>

            {/* Registration Link */}
            <div className="mt-6 text-center">
                <p className="text-sm text-gray-400">
                    Don't have an account?{' '}
                    <Link href="/register" className="text-nexavvy-cyan hover:text-nexavvy-green transition-colors font-medium">
                        Register as User
                    </Link>
                </p>
            </div>

            {/* Admin Login Button */}
            <div className="mt-6 pt-6 border-t border-nexavvy-cyan/20">
                <Link href="/login-admin">
                    <Button
                        type="button"
                        variant="secondary"
                        className="w-full"
                    >
                        <Shield size={20} />
                        Admin Login
                    </Button>
                </Link>
            </div>
        </Card>
    );
}
