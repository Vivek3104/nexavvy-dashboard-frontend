'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { api } from '@/lib/apiClient';
import useAuthStore from '@/store/authStore';
import { Loader2, LogIn } from 'lucide-react';

export default function LoginPage() {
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

            // Save to store
            login(user, token);

            // Redirect based on role
            if (user.role === 'admin') {
                router.push('/admin');
            } else {
                router.push('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials');
        } finally {
            setIsLoading(false);
        }
    };

    // Demo credentials helper
    const fillDemoCredentials = (role) => {
        const demoCredentials = {
            partner: { email: 'partner@demo.com', password: 'partner123' },
            admin: { email: 'admin@demo.com', password: 'admin123' },
        };

        document.querySelector('input[name="email"]').value = demoCredentials[role].email;
        document.querySelector('input[name="password"]').value = demoCredentials[role].password;
    };

    return (
        <Card className="animate-slide-up">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold gradient-text mb-2">
                    FT Nexavvy
                </h1>
                <p className="text-gray-400">NBP Partner Dashboard</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm">
                        {error}
                    </div>
                )}

                <Input
                    label="Email Address"
                    type="email"
                    placeholder="your@email.com"
                    {...register('email', {
                        required: 'Email is required',
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                        }
                    })}
                    error={errors.email?.message}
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

            {/* Demo Credentials */}
            <div className="mt-6 pt-6 border-t border-nexavvy-cyan/20">
                <p className="text-sm text-gray-400 mb-3 text-center">Demo Credentials:</p>
                <div className="flex gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => fillDemoCredentials('partner')}
                    >
                        Partner Demo
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => fillDemoCredentials('admin')}
                    >
                        Admin Demo
                    </Button>
                </div>
            </div>
        </Card>
    );
}
