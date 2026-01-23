'use client';

import { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Camera, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import ProfileScore from '@/components/registration/ProfileScore';
import Topbar from '@/components/layout/Topbar';
import axios from 'axios';

export default function AdminProfilePage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [profileScore, setProfileScore] = useState(60);

    // Profile Data State
    const [profileData, setProfileData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        profilePic: null,
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5000';
            const token = localStorage.getItem('token');

            const response = await axios.get(`${API_URL}/admin/profile`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (response.data.data) {
                const data = response.data.data;
                // Convert backend profilePic URL to full URL
                if (data.profilePic && typeof data.profilePic === 'string' && data.profilePic.startsWith('/uploads')) {
                    data.profilePic = `${BASE_URL}${data.profilePic}`;
                }
                setProfileData(data);
                calculateProfileScore(data);
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
            // Set default values if API fails
            setProfileData({
                name: 'Admin User',
                email: 'admin@nexavvy.com',
                phone: '',
                address: '',
                city: '',
                state: '',
                pincode: '',
                profilePic: null,
            });
        }
    };

    const calculateProfileScore = (data) => {
        let score = 0;
        const fields = ['name', 'email', 'phone', 'address', 'city', 'state', 'pincode'];
        const filledFields = fields.filter(field => data[field] && data[field].trim() !== '');
        score = Math.round((filledFields.length / fields.length) * 100);

        // Add bonus for profile picture
        if (data.profilePic) {
            score = Math.min(100, score + 10);
        }

        setProfileScore(score);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const token = localStorage.getItem('token');

            const formData = new FormData();
            Object.keys(profileData).forEach(key => {
                if (profileData[key]) {
                    // Only append File objects or non-URL strings for profilePic
                    if (key === 'profilePic') {
                        if (profileData[key] instanceof File) {
                            formData.append(key, profileData[key]);
                        }
                    } else {
                        formData.append(key, profileData[key]);
                    }
                }
            });

            await axios.put(`${API_URL}/admin/profile`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            setSuccess('Profile updated successfully!');
            // Refetch profile to get the updated profilePic URL from backend
            await fetchProfile();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
            setTimeout(() => setError(''), 3000);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (field, value) => {
        const updatedData = { ...profileData, [field]: value };
        setProfileData(updatedData);
        calculateProfileScore(updatedData);
    };

    return (
        <div className="p-6 space-y-6">
            <Topbar title="Admin Profile" />

            {/* Profile Score Card */}
            <Card className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold gradient-text mb-2">Profile Completion</h2>
                        <p className="text-gray-400">
                            Complete your profile to unlock all features and improve your account security.
                        </p>
                        <div className="mt-4 bg-nexavvy-dark-secondary rounded-full h-3">
                            <div
                                className="bg-gradient-nexavvy h-3 rounded-full transition-all duration-500"
                                style={{ width: `${profileScore}%` }}
                            ></div>
                        </div>
                        <p className="text-sm text-gray-400 mt-2">
                            {profileScore < 50 && 'Add more details to increase your profile score'}
                            {profileScore >= 50 && profileScore < 80 && 'Great progress! Keep going to complete your profile'}
                            {profileScore >= 80 && 'Excellent! Your profile is nearly complete'}
                        </p>
                    </div>
                    <div className="flex-shrink-0">
                        <ProfileScore score={profileScore} />
                    </div>
                </div>
            </Card>

            {/* Messages */}
            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm">
                    {error}
                </div>
            )}
            {success && (
                <div className="p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-500 text-sm flex items-center gap-2">
                    <CheckCircle size={16} />
                    {success}
                </div>
            )}

            {/* Profile Form */}
            <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full bg-gradient-nexavvy flex items-center justify-center text-white text-3xl font-bold overflow-hidden">
                                {profileData.profilePic ? (
                                    <img
                                        src={typeof profileData.profilePic === 'string' ? profileData.profilePic : URL.createObjectURL(profileData.profilePic)}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    profileData.name?.charAt(0)?.toUpperCase() || 'A'
                                )}
                            </div>
                            <label className="absolute bottom-0 right-0 p-2 bg-nexavvy-cyan rounded-full cursor-pointer hover:bg-nexavvy-cyan/80 transition-colors">
                                <Camera size={16} className="text-white" />
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleInputChange('profilePic', e.target.files[0])}
                                    className="hidden"
                                />
                            </label>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-white">{profileData.name || 'Admin User'}</h3>
                            <p className="text-sm text-gray-400">{profileData.email || 'admin@nexavvy.com'}</p>
                            <p className="text-xs text-gray-500 mt-1">Click camera icon to upload profile picture</p>
                        </div>
                    </div>

                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Full Name"
                            icon={User}
                            value={profileData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            placeholder="Enter your full name"
                            required
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            icon={Mail}
                            value={profileData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            placeholder="admin@nexavvy.com"
                            required
                        />
                    </div>

                    <Input
                        label="Phone Number"
                        type="tel"
                        icon={Phone}
                        value={profileData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                    />

                    {/* Address Information */}
                    <div className="pt-4 border-t border-nexavvy-cyan/20">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <MapPin size={20} className="text-nexavvy-cyan" />
                            Address Details
                        </h3>

                        <div className="space-y-4">
                            <Input
                                label="Street Address"
                                value={profileData.address}
                                onChange={(e) => handleInputChange('address', e.target.value)}
                                placeholder="123 Main Street"
                            />

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Input
                                    label="City"
                                    value={profileData.city}
                                    onChange={(e) => handleInputChange('city', e.target.value)}
                                    placeholder="Mumbai"
                                />
                                <Input
                                    label="State"
                                    value={profileData.state}
                                    onChange={(e) => handleInputChange('state', e.target.value)}
                                    placeholder="Maharashtra"
                                />
                                <Input
                                    label="Pincode"
                                    value={profileData.pincode}
                                    onChange={(e) => handleInputChange('pincode', e.target.value)}
                                    placeholder="400001"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Profile'}
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => fetchProfile()}
                            disabled={loading}
                        >
                            Reset
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
