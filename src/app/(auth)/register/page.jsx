'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import StepIndicator from '@/components/registration/StepIndicator';

export default function RegisterPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Step 1 data
    const [step1Data, setStep1Data] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        mobile: '',
    });

    // Step 2 data
    const [step2Data, setStep2Data] = useState({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: '',
        street: '',
        city: '',
        state: '',
        pincode: '',
        profilePic: null,
    });

    // Step 3 data
    const [step3Data, setStep3Data] = useState({
        documentType: 'aadhaar',
        documentNumber: '',
        documentImage: null,
        accountHolderName: '',
        bankName: '',
        accountNumber: '',
        confirmAccountNumber: '',
        branch: '',
        ifscCode: '',
        accountType: 'savings',
    });

    const handleStep1Submit = async (e) => {
        e.preventDefault();
        setError('');

        if (step1Data.password !== step1Data.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            // TODO: Call API /api/auth/register/step1
            console.log('Step 1 data:', step1Data);
            setTimeout(() => {
                setCurrentStep(2);
                setLoading(false);
            }, 500);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const handleStep2Submit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // TODO: Upload profile pic if selected
            // TODO: Call API /api/auth/register/step2
            console.log('Step 2 data:', step2Data);
            setTimeout(() => {
                setCurrentStep(3);
                setLoading(false);
            }, 500);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const handleStep3Submit = async (e) => {
        e.preventDefault();
        setError('');

        if (step3Data.accountNumber !== step3Data.confirmAccountNumber) {
            setError('Account numbers do not match');
            return;
        }

        setLoading(true);
        try {
            // TODO: Upload KYC document
            // TODO: Call API /api/auth/register/step3
            console.log('Step 3 data:', step3Data);
            setTimeout(() => {
                router.push('/dashboard');
            }, 1000);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const handleProfilePicChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setStep2Data({ ...step2Data, profilePic: file });
        }
    };

    const handleDocumentChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setStep3Data({ ...step3Data, documentImage: file });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                {/* Logo */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold gradient-text mb-2">FT Nexavvy</h1>
                    <p className="text-gray-400">Partner Registration</p>
                </div>

                {/* Step Indicator */}
                <StepIndicator currentStep={currentStep} />

                {/* Form Card */}
                <div className="bg-nexavvy-dark-card border border-nexavvy-cyan/30 rounded-xl p-8">
                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    {/* Step 1: Basic Info */}
                    {currentStep === 1 && (
                        <form onSubmit={handleStep1Submit} className="space-y-4">
                            <h2 className="text-2xl font-bold mb-6">Basic Information</h2>

                            <Input
                                label="Email Address"
                                type="email"
                                value={step1Data.email}
                                onChange={(e) => setStep1Data({ ...step1Data, email: e.target.value })}
                                placeholder="your@email.com"
                                required
                            />

                            <Input
                                label="Mobile Number"
                                type="tel"
                                value={step1Data.mobile}
                                onChange={(e) => setStep1Data({ ...step1Data, mobile: e.target.value })}
                                placeholder="9876543210"
                                required
                            />

                            <Input
                                label="Password"
                                type="password"
                                value={step1Data.password}
                                onChange={(e) => setStep1Data({ ...step1Data, password: e.target.value })}
                                placeholder="••••••••"
                                required
                            />

                            <Input
                                label="Confirm Password"
                                type="password"
                                value={step1Data.confirmPassword}
                                onChange={(e) =>
                                    setStep1Data({ ...step1Data, confirmPassword: e.target.value })
                                }
                                placeholder="••••••••"
                                required
                            />

                            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                                {loading ? 'Processing...' : 'Next Step'}
                            </Button>

                            <p className="text-center text-sm text-gray-400 mt-4">
                                Already have an account?{' '}
                                <Link href="/login" className="text-nexavvy-cyan hover:text-nexavvy-green">
                                    Sign in
                                </Link>
                            </p>
                        </form>
                    )}

                    {/* Step 2: Personal Details */}
                    {currentStep === 2 && (
                        <form onSubmit={handleStep2Submit} className="space-y-4">
                            <h2 className="text-2xl font-bold mb-6">Personal Details</h2>

                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="First Name"
                                    value={step2Data.firstName}
                                    onChange={(e) => setStep2Data({ ...step2Data, firstName: e.target.value })}
                                    placeholder="John"
                                    required
                                />

                                <Input
                                    label="Last Name"
                                    value={step2Data.lastName}
                                    onChange={(e) => setStep2Data({ ...step2Data, lastName: e.target.value })}
                                    placeholder="Doe"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Date of Birth"
                                    type="date"
                                    value={step2Data.dateOfBirth}
                                    onChange={(e) =>
                                        setStep2Data({ ...step2Data, dateOfBirth: e.target.value })
                                    }
                                    required
                                />

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Gender
                                    </label>
                                    <select
                                        value={step2Data.gender}
                                        onChange={(e) => setStep2Data({ ...step2Data, gender: e.target.value })}
                                        className="w-full bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-nexavvy-cyan"
                                        required
                                    >
                                        <option value="">Select...</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <Input
                                label="Street Address"
                                value={step2Data.street}
                                onChange={(e) => setStep2Data({ ...step2Data, street: e.target.value })}
                                placeholder="123 Main Street"
                                required
                            />

                            <div className="grid grid-cols-3 gap-4">
                                <Input
                                    label="City"
                                    value={step2Data.city}
                                    onChange={(e) => setStep2Data({ ...step2Data, city: e.target.value })}
                                    placeholder="Mumbai"
                                    required
                                />

                                <Input
                                    label="State"
                                    value={step2Data.state}
                                    onChange={(e) => setStep2Data({ ...step2Data, state: e.target.value })}
                                    placeholder="Maharashtra"
                                    required
                                />

                                <Input
                                    label="Pincode"
                                    value={step2Data.pincode}
                                    onChange={(e) => setStep2Data({ ...step2Data, pincode: e.target.value })}
                                    placeholder="400001"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Profile Picture (Optional)
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleProfilePicChange}
                                    className="w-full bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-nexavvy file:text-white file:cursor-pointer"
                                />
                                {step2Data.profilePic && (
                                    <p className="text-sm text-gray-400 mt-2">
                                        Selected: {step2Data.profilePic.name}
                                    </p>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => setCurrentStep(1)}
                                    className="flex-1"
                                >
                                    Back
                                </Button>
                                <Button type="submit" variant="primary" className="flex-1" disabled={loading}>
                                    {loading ? 'Processing...' : 'Next Step'}
                                </Button>
                            </div>
                        </form>
                    )}

                    {/* Step 3: KYC & Bank Details */}
                    {currentStep === 3 && (
                        <form onSubmit={handleStep3Submit} className="space-y-4">
                            <h2 className="text-2xl font-bold mb-6">KYC & Bank Details</h2>

                            {/* KYC Section */}
                            <div className="p-4 bg-nexavvy-dark-secondary rounded-lg border border-nexavvy-cyan/20">
                                <h3 className="font-semibold mb-4">KYC Verification</h3>

                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">
                                            Document Type
                                        </label>
                                        <select
                                            value={step3Data.documentType}
                                            onChange={(e) =>
                                                setStep3Data({ ...step3Data, documentType: e.target.value })
                                            }
                                            className="w-full bg-nexavvy-dark border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-nexavvy-cyan"
                                            required
                                        >
                                            <option value="aadhaar">Aadhaar Card</option>
                                            <option value="pan">PAN Card</option>
                                        </select>
                                    </div>

                                    <Input
                                        label="Document Number"
                                        value={step3Data.documentNumber}
                                        onChange={(e) =>
                                            setStep3Data({ ...step3Data, documentNumber: e.target.value })
                                        }
                                        placeholder="XXXX XXXX XXXX"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Upload Document
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*,application/pdf"
                                        onChange={handleDocumentChange}
                                        className="w-full bg-nexavvy-dark border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-nexavvy file:text-white file:cursor-pointer"
                                        required
                                    />
                                    {step3Data.documentImage && (
                                        <p className="text-sm text-gray-400 mt-2">
                                            Selected: {step3Data.documentImage.name}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Bank Details Section */}
                            <div className="p-4 bg-nexavvy-dark-secondary rounded-lg border border-nexavvy-cyan/20">
                                <h3 className="font-semibold mb-4">Bank Details</h3>

                                <Input
                                    label="Account Holder Name"
                                    value={step3Data.accountHolderName}
                                    onChange={(e) =>
                                        setStep3Data({ ...step3Data, accountHolderName: e.target.value })
                                    }
                                    placeholder="As per bank records"
                                    required
                                />

                                <div className="grid grid-cols-2 gap-4 mt-4">
                                    <Input
                                        label="Bank Name"
                                        value={step3Data.bankName}
                                        onChange={(e) =>
                                            setStep3Data({ ...step3Data, bankName: e.target.value })
                                        }
                                        placeholder="HDFC Bank"
                                        required
                                    />

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">
                                            Account Type
                                        </label>
                                        <select
                                            value={step3Data.accountType}
                                            onChange={(e) =>
                                                setStep3Data({ ...step3Data, accountType: e.target.value })
                                            }
                                            className="w-full bg-nexavvy-dark border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-nexavvy-cyan"
                                            required
                                        >
                                            <option value="savings">Savings</option>
                                            <option value="current">Current</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-4">
                                    <Input
                                        label="Account Number"
                                        value={step3Data.accountNumber}
                                        onChange={(e) =>
                                            setStep3Data({ ...step3Data, accountNumber: e.target.value })
                                        }
                                        placeholder="XXXXXXXXXXXX"
                                        required
                                    />

                                    <Input
                                        label="Confirm Account Number"
                                        value={step3Data.confirmAccountNumber}
                                        onChange={(e) =>
                                            setStep3Data({ ...step3Data, confirmAccountNumber: e.target.value })
                                        }
                                        placeholder="XXXXXXXXXXXX"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-4">
                                    <Input
                                        label="IFSC Code"
                                        value={step3Data.ifscCode}
                                        onChange={(e) =>
                                            setStep3Data({ ...step3Data, ifscCode: e.target.value })
                                        }
                                        placeholder="HDFC0001234"
                                        required
                                    />

                                    <Input
                                        label="Branch"
                                        value={step3Data.branch}
                                        onChange={(e) => setStep3Data({ ...step3Data, branch: e.target.value })}
                                        placeholder="Andheri West"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => setCurrentStep(2)}
                                    className="flex-1"
                                >
                                    Back
                                </Button>
                                <Button type="submit" variant="primary" className="flex-1" disabled={loading}>
                                    {loading ? 'Completing Registration...' : 'Complete Registration'}
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
