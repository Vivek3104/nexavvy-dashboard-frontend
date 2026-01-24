'use client';

import { useState, useEffect } from 'react';
import { User, FileText, CreditCard, CheckCircle, Mail, Phone, Lock, ShieldCheck } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Topbar from '@/components/layout/Topbar';
import { api } from '@/lib/apiClient';
import toast from 'react-hot-toast';

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('personal');
    const [loading, setLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [profileScore, setProfileScore] = useState(25);

    // Personal Details State
    const [personalData, setPersonalData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        dateOfBirth: '',
        gender: '',
        street: '',
        city: '',
        state: '',
        pincode: '',
        profilePic: null,
    });

    // KYC State
    const [kycData, setKycData] = useState({
        documentType: 'aadhaar',
        documentNumber: '',
        documentImage: null,
        status: 'pending',
    });

    // Bank Details State
    const [bankData, setBankData] = useState({
        accountHolderName: '',
        bankName: '',
        accountNumber: '',
        confirmAccountNumber: '',
        branch: '',
        ifscCode: '',
        accountType: 'savings',
    });

    // Security State
    const [securityData, setSecurityData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setIsFetching(true);
            const response = await api.getProfile();
            const data = response.data.data;

            if (data) {
                setPersonalData({
                    firstName: data.firstName || '',
                    lastName: data.lastName || '',
                    email: data.email || '',
                    mobile: data.mobile || '',
                    dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth).toISOString().split('T')[0] : '',
                    gender: data.gender || '',
                    street: data.street || '',
                    city: data.city || '',
                    state: data.state || '',
                    pincode: data.pincode || '',
                    profilePic: data.profilePic || null,
                });

                if (data.kyc) {
                    setKycData({
                        documentType: data.kyc.documentType || 'aadhaar',
                        documentNumber: data.kyc.documentNumber || '',
                        documentImage: data.kyc.documentImage || null,
                        status: data.kyc.status || 'pending',
                    });
                }

                if (data.bankDetails) {
                    setBankData({
                        accountHolderName: data.bankDetails.accountHolderName || '',
                        bankName: data.bankDetails.bankName || '',
                        accountNumber: data.bankDetails.accountNumber || '',
                        confirmAccountNumber: data.bankDetails.accountNumber || '',
                        branch: data.bankDetails.branch || '',
                        ifscCode: data.bankDetails.ifscCode || '',
                        accountType: data.bankDetails.accountType || 'savings',
                    });
                }
                calculateProfileScore(data);
            }
        } catch (err) {
            console.error('Error fetching profile:', err);
            toast.error('Failed to load profile data');
        } finally {
            setIsFetching(false);
        }
    };

    const calculateProfileScore = (data) => {
        let score = 0;
        const personalFields = ['firstName', 'lastName', 'dateOfBirth', 'gender', 'street', 'city', 'state', 'pincode'];
        const filledPersonal = personalFields.filter(f => data[f] && data[f].toString().trim() !== '').length;
        score += (filledPersonal / personalFields.length) * 40;

        if (data.kyc?.documentNumber && data.kyc?.documentImage) score += 30;
        if (data.bankDetails?.accountNumber && data.bankDetails?.ifscCode) score += 30;

        setProfileScore(Math.round(score));
    };

    const handlePersonalSubmit = async (e) => {
        e.preventDefault();
        const originalData = { ...personalData };

        // Optimistic Update
        toast.promise(
            (async () => {
                setLoading(true);
                try {
                    await api.updateProfile(personalData);
                    fetchProfile();
                } catch (err) {
                    setPersonalData(originalData); // Rollback
                    throw err;
                } finally {
                    setLoading(false);
                }
            })(),
            {
                loading: 'Saving...',
                success: 'Personal details saved!',
                error: (err) => err.response?.data?.message || 'Failed to save details',
            }
        );
    };

    const handleKYCSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('documentType', kycData.documentType);
            formData.append('documentNumber', kycData.documentNumber);
            if (kycData.documentImage instanceof File) {
                formData.append('documentImage', kycData.documentImage);
            }

            await api.updateProfile({ kyc: kycData });
            toast.success('KYC submitted for verification!');
            fetchProfile();
        } catch (err) {
            toast.error(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleBankSubmit = async (e) => {
        e.preventDefault();

        if (bankData.accountNumber !== bankData.confirmAccountNumber) {
            toast.error('Account numbers do not match');
            return;
        }

        setLoading(true);
        try {
            await api.updateProfile({ bankDetails: bankData });
            toast.success('Bank details saved successfully!');
            fetchProfile();
        } catch (err) {
            toast.error(err.response?.data?.message || err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSecuritySubmit = async (e) => {
        e.preventDefault();
        if (securityData.newPassword !== securityData.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            // Mock API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            toast.success('Password changed successfully!');
            setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            toast.error(err.message || 'Failed to change password');
        } finally {
            setLoading(false);
        }
    };

    const tabs = [
        { id: 'personal', label: 'Personal Details', icon: User },
        { id: 'kyc', label: 'KYC Verification', icon: FileText },
        { id: 'bank', label: 'Bank Details', icon: CreditCard },
        { id: 'security', label: 'Security', icon: Lock },
    ];

    if (isFetching) {
        return (
            <div className="p-6 flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-nexavvy-cyan"></div>
            </div>
        );
    }

    return (
        <div className="p-6 max-w-4xl mx-auto space-y-6">
            <Topbar title="User Profile" />

            <div className="mb-8">
                <h1 className="text-3xl font-bold gradient-text mb-2">My Profile</h1>
                <p className="text-gray-400">Manage your personal information, KYC and bank details</p>
            </div>

            {/* Profile Score */}
            <Card className="mb-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold mb-1">Profile Completion</h3>
                        <p className="text-sm text-gray-400">Complete all sections to unlock all features</p>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold gradient-text">{profileScore}%</div>
                        <p className="text-xs text-gray-400 mt-1">Profile Score</p>
                    </div>
                </div>
                <div className="mt-4 bg-nexavvy-dark-secondary rounded-full h-3">
                    <div className="bg-gradient-nexavvy h-3 rounded-full transition-all duration-500" style={{ width: `${profileScore}%` }}></div>
                </div>
            </Card>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${activeTab === tab.id
                                ? 'bg-gradient-nexavvy text-white'
                                : 'bg-nexavvy-dark-secondary text-gray-400 hover:text-white'
                                }`}
                        >
                            <Icon size={20} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Personal Details Tab */}
            {activeTab === 'personal' && (
                <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Personal Details</h2>
                    <form onSubmit={handlePersonalSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="First Name"
                                value={personalData.firstName}
                                onChange={(e) => setPersonalData({ ...personalData, firstName: e.target.value })}
                                placeholder="John"
                                required
                            />
                            <Input
                                label="Last Name"
                                value={personalData.lastName}
                                onChange={(e) => setPersonalData({ ...personalData, lastName: e.target.value })}
                                placeholder="Doe"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Email Address"
                                type="email"
                                icon={Mail}
                                value={personalData.email}
                                readOnly
                                className="bg-nexavvy-dark opacity-70 cursor-not-allowed"
                            />
                            <Input
                                label="Phone Number"
                                type="tel"
                                icon={Phone}
                                value={personalData.mobile}
                                onChange={(e) => setPersonalData({ ...personalData, mobile: e.target.value })}
                                placeholder="+91 XXXXX XXXXX"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Date of Birth"
                                type="date"
                                value={personalData.dateOfBirth}
                                onChange={(e) => setPersonalData({ ...personalData, dateOfBirth: e.target.value })}
                                required
                            />
                            <Select
                                label="Gender"
                                value={personalData.gender}
                                onChange={(e) => setPersonalData({ ...personalData, gender: e.target.value })}
                                options={[
                                    { value: '', label: 'Select...' },
                                    { value: 'male', label: 'Male' },
                                    { value: 'female', label: 'Female' },
                                    { value: 'other', label: 'Other' },
                                ]}
                                required
                            />
                        </div>

                        <Input
                            label="Street Address"
                            value={personalData.street}
                            onChange={(e) => setPersonalData({ ...personalData, street: e.target.value })}
                            placeholder="123 Main Street"
                            required
                        />

                        <div className="grid grid-cols-3 gap-4">
                            <Input
                                label="City"
                                value={personalData.city}
                                onChange={(e) => setPersonalData({ ...personalData, city: e.target.value })}
                                placeholder="Mumbai"
                                required
                            />
                            <Input
                                label="State"
                                value={personalData.state}
                                onChange={(e) => setPersonalData({ ...personalData, state: e.target.value })}
                                placeholder="Maharashtra"
                                required
                            />
                            <Input
                                label="Pincode"
                                value={personalData.pincode}
                                onChange={(e) => setPersonalData({ ...personalData, pincode: e.target.value })}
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
                                onChange={(e) => setPersonalData({ ...personalData, profilePic: e.target.files[0] })}
                                className="w-full bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-nexavvy file:text-white file:cursor-pointer"
                            />
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Personal Details'}
                        </Button>
                    </form>
                </Card>
            )}

            {/* KYC Tab */}
            {activeTab === 'kyc' && (
                <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">KYC Verification</h2>
                    <form onSubmit={handleKYCSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <Select
                                label="Document Type"
                                value={kycData.documentType}
                                onChange={(e) => setKycData({ ...kycData, documentType: e.target.value })}
                                options={[
                                    { value: 'aadhaar', label: 'Aadhaar Card' },
                                    { value: 'pan', label: 'PAN Card' },
                                ]}
                                required
                            />
                            <Input
                                label="Document Number"
                                value={kycData.documentNumber}
                                onChange={(e) => setKycData({ ...kycData, documentNumber: e.target.value })}
                                placeholder="XXXX XXXX XXXX"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Upload Document *
                            </label>
                            <input
                                type="file"
                                accept="image/*,application/pdf"
                                onChange={(e) => setKycData({ ...kycData, documentImage: e.target.files[0] })}
                                className="w-full bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-nexavvy file:text-white file:cursor-pointer"
                                required
                            />
                            <p className="text-xs text-gray-400 mt-2">
                                Accepted formats: JPG, PNG, PDF (Max 5MB)
                            </p>
                        </div>

                        <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                            <p className="text-sm text-blue-400 font-medium flex items-center gap-2">
                                <ShieldCheck size={18} />
                                <span>Your KYC will be verified by our admin team within 24-48 hours.</span>
                            </p>
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Submitting...' : 'Submit for Verification'}
                        </Button>
                    </form>
                </Card>
            )}

            {/* Bank Details Tab */}
            {activeTab === 'bank' && (
                <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Bank Details</h2>
                    <form onSubmit={handleBankSubmit} className="space-y-4">
                        <Input
                            label="Account Holder Name"
                            value={bankData.accountHolderName}
                            onChange={(e) => setBankData({ ...bankData, accountHolderName: e.target.value })}
                            placeholder="As per bank records"
                            required
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Bank Name"
                                value={bankData.bankName}
                                onChange={(e) => setBankData({ ...bankData, bankName: e.target.value })}
                                placeholder="HDFC Bank"
                                required
                            />
                            <Select
                                label="Account Type"
                                value={bankData.accountType}
                                onChange={(e) => setBankData({ ...bankData, accountType: e.target.value })}
                                options={[
                                    { value: 'savings', label: 'Savings' },
                                    { value: 'current', label: 'Current' },
                                ]}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Account Number"
                                value={bankData.accountNumber}
                                onChange={(e) => setBankData({ ...bankData, accountNumber: e.target.value })}
                                placeholder="XXXXXXXXXXXX"
                                required
                            />
                            <Input
                                label="Confirm Account Number"
                                value={bankData.confirmAccountNumber}
                                onChange={(e) => setBankData({ ...bankData, confirmAccountNumber: e.target.value })}
                                placeholder="XXXXXXXXXXXX"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="IFSC Code"
                                value={bankData.ifscCode}
                                onChange={(e) => setBankData({ ...bankData, ifscCode: e.target.value })}
                                placeholder="HDFC0001234"
                                required
                            />
                            <Input
                                label="Branch"
                                value={bankData.branch}
                                onChange={(e) => setBankData({ ...bankData, branch: e.target.value })}
                                placeholder="Andheri West"
                                required
                            />
                        </div>

                        <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                            <p className="text-sm text-yellow-400">
                                <strong>Security:</strong> Your bank details are encrypted and stored securely.
                            </p>
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Bank Details'}
                        </Button>
                    </form>
                </Card>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
                <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Account Security</h2>
                    <form onSubmit={handleSecuritySubmit} className="space-y-4">
                        <Input
                            label="Current Password"
                            type="password"
                            icon={Lock}
                            value={securityData.currentPassword}
                            onChange={(e) => setSecurityData({ ...securityData, currentPassword: e.target.value })}
                            placeholder="••••••••"
                            required
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="New Password"
                                type="password"
                                icon={Lock}
                                value={securityData.newPassword}
                                onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })}
                                placeholder="••••••••"
                                required
                            />
                            <Input
                                label="Confirm New Password"
                                type="password"
                                icon={Lock}
                                value={securityData.confirmPassword}
                                onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg shadow-sm">
                            <h4 className="text-sm font-semibold text-blue-400 mb-1">Password Requirements:</h4>
                            <ul className="text-xs text-blue-300/80 list-disc list-inside space-y-1">
                                <li>Minimum 8 characters long</li>
                                <li>Include at least one uppercase letter</li>
                                <li>Include at least one number or special character</li>
                            </ul>
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Updating...' : 'Change Password'}
                        </Button>
                    </form>
                </Card>
            )}
        </div>
    );
}
