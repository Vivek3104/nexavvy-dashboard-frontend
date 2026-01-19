'use client';

import { useState, useEffect } from 'react';
import { Users, CheckCircle, XCircle, TrendingUp, Mail, Phone } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

export default function PartnersPage() {
    const [partners, setPartners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        // Mock data - replace with API call
        const mockPartners = [
            {
                _id: '1',
                name: 'Amit Patel',
                email: 'partner@demo.com',
                mobile: '9876543210',
                leadCount: 5,
                convertedCount: 3,
                profileScore: 100,
                kyc: { verified: true },
                createdAt: '2024-01-15T10:00:00Z',
            },
            {
                _id: '2',
                name: 'Sneha Gupta',
                email: 'sneha@demo.com',
                mobile: '9123456789',
                leadCount: 5,
                convertedCount: 1,
                profileScore: 70,
                kyc: { verified: false },
                createdAt: '2024-01-20T10:00:00Z',
            },
        ];

        setTimeout(() => {
            setPartners(mockPartners);
            setLoading(false);
        }, 500);
    }, []);

    const filteredPartners = partners.filter(
        (partner) =>
            partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            partner.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalLeads = partners.reduce((sum, p) => sum + p.leadCount, 0);
    const totalConverted = partners.reduce((sum, p) => sum + p.convertedCount, 0);
    const verifiedPartners = partners.filter((p) => p.kyc?.verified).length;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold gradient-text">Partners</h1>
                <p className="text-gray-400 mt-2">Manage and monitor all partners</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Total Partners</p>
                            <p className="text-2xl font-bold mt-1">{partners.length}</p>
                        </div>
                        <Users className="text-nexavvy-cyan" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Verified KYC</p>
                            <p className="text-2xl font-bold mt-1">{verifiedPartners}</p>
                        </div>
                        <CheckCircle className="text-green-500" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Total Leads</p>
                            <p className="text-2xl font-bold mt-1">{totalLeads}</p>
                        </div>
                        <TrendingUp className="text-nexavvy-green" size={32} />
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Converted</p>
                            <p className="text-2xl font-bold mt-1">{totalConverted}</p>
                        </div>
                        <CheckCircle className="text-nexavvy-green" size={32} />
                    </div>
                </Card>
            </div>

            {/* Search */}
            <Card>
                <input
                    type="text"
                    placeholder="Search partners by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-nexavvy-cyan"
                />
            </Card>

            {/* Partners Table */}
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-nexavvy-cyan/20">
                                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">
                                    Partner
                                </th>
                                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">
                                    Contact
                                </th>
                                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">
                                    Leads
                                </th>
                                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">
                                    Converted
                                </th>
                                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">
                                    Profile Score
                                </th>
                                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">
                                    KYC Status
                                </th>
                                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-8 text-gray-400">
                                        Loading partners...
                                    </td>
                                </tr>
                            ) : filteredPartners.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-8 text-gray-400">
                                        No partners found
                                    </td>
                                </tr>
                            ) : (
                                filteredPartners.map((partner) => (
                                    <tr
                                        key={partner._id}
                                        className="border-b border-nexavvy-cyan/10 hover:bg-nexavvy-dark-secondary/50 transition-colors"
                                    >
                                        <td className="py-4 px-4">
                                            <div>
                                                <p className="font-medium text-white">{partner.name}</p>
                                                <p className="text-sm text-gray-400">{partner.email}</p>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                                <Phone size={14} />
                                                {partner.mobile}
                                            </div>
                                        </td>
                                        <td className="py-4 px-4">
                                            <span className="font-semibold text-white">{partner.leadCount}</span>
                                        </td>
                                        <td className="py-4 px-4">
                                            <span className="font-semibold text-nexavvy-green">
                                                {partner.convertedCount}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 h-2 bg-nexavvy-dark-secondary rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-nexavvy"
                                                        style={{ width: `${partner.profileScore}%` }}
                                                    />
                                                </div>
                                                <span className="text-sm text-gray-400">{partner.profileScore}%</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4">
                                            {partner.kyc?.verified ? (
                                                <Badge variant="success">Verified</Badge>
                                            ) : (
                                                <Badge variant="warning">Pending</Badge>
                                            )}
                                        </td>
                                        <td className="py-4 px-4">
                                            {!partner.kyc?.verified && (
                                                <button className="text-sm text-nexavvy-cyan hover:text-nexavvy-green transition-colors">
                                                    Verify KYC
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
