'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { Loader2, Mail, MessageCircle, ArrowLeft } from 'lucide-react';
import axios from 'axios';

export default function VerifyOTPPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const userId = searchParams.get('userId');
    const email = searchParams.get('email');
    const mobile = searchParams.get('mobile');

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [canResend, setCanResend] = useState(false);
    const [countdown, setCountdown] = useState(60);
    const inputRefs = useRef([]);

    // Countdown timer for resend
    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setCanResend(true);
        }
    }, [countdown]);

    // Redirect if no userId
    useEffect(() => {
        if (!userId) {
            router.push('/login');
        }
    }, [userId, router]);

    const handleChange = (index, value) => {
        if (value.length > 1) {
            value = value[0];
        }

        if (!/^\d*$/.test(value)) {
            return;
        }

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto-submit when all 6 digits entered
        if (index === 5 && value && newOtp.every(digit => digit)) {
            handleVerify(newOtp.join(''));
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 6);
        if (!/^\d+$/.test(pastedData)) {
            return;
        }

        const newOtp = pastedData.split('').concat(Array(6).fill('')).slice(0, 6);
        setOtp(newOtp);

        // Focus last filled input or first empty
        const nextIndex = Math.min(pastedData.length, 5);
        inputRefs.current[nextIndex]?.focus();

        // Auto-submit if 6 digits pasted
        if (pastedData.length === 6) {
            handleVerify(pastedData);
        }
    };

    const handleVerify = async (otpCode) => {
        setIsLoading(true);
        setError('');

        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

            // Verify OTP
            const response = await axios.post(`${API_URL}/otp/verify`, {
                userId,
                otp: otpCode,
            });

            // OTP verified successfully - save token and user data
            const { token, user } = response.data;

            // Save to localStorage
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            // Check user role and redirect accordingly
            if (user.role === 'admin') {
                // Admin always goes to admin dashboard
                router.push('/admin');
                return;
            }

            // For regular users (partners)
            // Get the purpose from URL params to know if this is registration or login
            const purpose = searchParams.get('purpose') || 'login';

            if (purpose === 'registration') {
                // After registration, redirect to login page
                // Clear the token and user data since they need to login
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                router.push('/login');
            } else {
                // After login OTP verification, check if user is active
                if (!user.isActive) {
                    // Redirect to inactive account page
                    router.push('/account-inactive');
                    return;
                }
                // Active user, go to dashboard
                router.push('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
        } finally {
            setIsLoading(false);
        }
    };

    const handleResend = async () => {
        if (!canResend) return;

        setIsLoading(true);
        setError('');

        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            await axios.post(`${API_URL}/otp/resend`, { userId });

            setCanResend(false);
            setCountdown(60);
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to resend OTP');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const otpCode = otp.join('');
        if (otpCode.length === 6) {
            handleVerify(otpCode);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-nexavvy-dark-primary via-nexavvy-dark-secondary to-nexavvy-dark-primary">
            <Card className="w-full max-w-md animate-slide-up">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-nexavvy rounded-full mb-4">
                        <Mail size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-bold gradient-text mb-2">
                        Verify OTP
                    </h1>
                    <p className="text-gray-400">
                        Enter the 6-digit code sent to your email and WhatsApp
                    </p>
                </div>

                {/* Where OTP was sent */}
                <div className="mb-6 p-4 bg-nexavvy-dark-secondary/50 rounded-lg border border-nexavvy-cyan/20">
                    <div className="flex items-center gap-2 text-sm text-gray-300 mb-2">
                        <Mail size={16} className="text-nexavvy-cyan" />
                        <span>{email || 'your email'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                        <MessageCircle size={16} className="text-nexavvy-green" />
                        <span>{mobile || 'your WhatsApp'}</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm">
                            {error}
                        </div>
                    )}

                    {/* OTP Input */}
                    <div className="flex justify-center gap-2">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={index === 0 ? handlePaste : undefined}
                                className="w-12 h-14 text-center text-2xl font-bold bg-nexavvy-dark-secondary border-2 border-nexavvy-cyan/30 rounded-lg focus:border-nexavvy-cyan focus:outline-none transition-colors"
                                disabled={isLoading}
                                autoFocus={index === 0}
                            />
                        ))}
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        className="w-full"
                        disabled={isLoading || otp.some(digit => !digit)}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Verifying...
                            </>
                        ) : (
                            'Verify OTP'
                        )}
                    </Button>

                    {/* Resend OTP */}
                    <div className="text-center">
                        {canResend ? (
                            <button
                                type="button"
                                onClick={handleResend}
                                className="text-nexavvy-cyan hover:text-nexavvy-green transition-colors text-sm font-medium"
                                disabled={isLoading}
                            >
                                Resend OTP
                            </button>
                        ) : (
                            <p className="text-sm text-gray-400">
                                Resend OTP in <span className="text-nexavvy-cyan font-medium">{countdown}s</span>
                            </p>
                        )}
                    </div>
                </form>

                {/* Back to Login */}
                <div className="mt-6 pt-6 border-t border-nexavvy-cyan/20">
                    <Link href="/login">
                        <Button variant="secondary" className="w-full">
                            <ArrowLeft size={20} />
                            Back to Login
                        </Button>
                    </Link>
                </div>
            </Card>
        </div>
    );
}
