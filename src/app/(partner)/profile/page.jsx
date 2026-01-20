'use client';

import { useState } from 'react';
import { User, FileText, CreditCard, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('personal');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Personal Details State
    const [personalData, setPersonalData] = useState({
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

    // KYC State
    const [kycData, setKycData] = useState({
        documentType: 'aadhaar',
        documentNumber: '',
        documentImage: null,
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

    const handlePersonalSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            // TODO: Call API to update personal details
            console.log('Personal data:', personalData);
            setTimeout(() => {
                setSuccess('Personal details saved successfully!');
                setLoading(false);
            }, 1000);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const handleKYCSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            // TODO: Upload KYC document and submit
            console.log('KYC data:', kycData);
            setTimeout(() => {
                setSuccess('KYC submitted for verification!');
                setLoading(false);
            }, 1000);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const handleBankSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (bankData.accountNumber !== bankData.confirmAccountNumber) {
            setError('Account numbers do not match');
            return;
        }

        setLoading(true);
        try {
            // TODO: Call API to update bank details
            console.log('Bank data:', bankData);
            setTimeout(() => {
                setSuccess('Bank details saved successfully!');
                setLoading(false);
            }, 1000);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const tabs = [
        { id: 'personal', label: 'Personal Details', icon: User },
        { id: 'kyc', label: 'KYC Verification', icon: FileText },
        { id: 'bank', label: 'Bank Details', icon: CreditCard },
    ];

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold gradient-text mb-2">Complete Your Profile</h1>
                <p className="text-gray-400">Fill in your details to unlock all features</p>
            </div>

            {/* Profile Score */}
            <Card className="mb-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold mb-1">Profile Completion</h3>
                        <p className="text-sm text-gray-400">Complete all sections to increase your score</p>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold gradient-text">25%</div>
                        <p className="text-xs text-gray-400 mt-1">Profile Score</p>
                    </div>
                </div>
                <div className="mt-4 bg-nexavvy-dark-secondary rounded-full h-3">
                    <div className="bg-gradient-nexavvy h-3 rounded-full" style={{ width: '25%' }}></div>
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

            {/* Messages */}
            {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm">
                    {error}
                </div>
            )}
            {success && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-500 text-sm flex items-center gap-2">
                    <CheckCircle size={16} />
                    {success}
                </div>
            )}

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
                            <p className="text-sm text-blue-400">
                                <strong>Note:</strong> Your KYC will be verified by our admin team within 24-48 hours.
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
        </div>
    );
}
