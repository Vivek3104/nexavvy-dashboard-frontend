'use client';

import { useState, useEffect } from 'react';
import EmptyState from '@/components/ui/EmptyState';
import { useRouter } from 'next/navigation';

export default function PartnersPage() {
    const router = useRouter();
    const [partners, setPartners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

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
        }, 800);
    }, []);

    const filteredPartners = partners.filter(
        (partner) => {
            const matchesSearch = partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                partner.email.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === 'all' ||
                (statusFilter === 'verified' && partner.kyc?.verified) ||
                (statusFilter === 'pending' && !partner.kyc?.verified);
            return matchesSearch && matchesStatus;
        }
    );

    const totalLeads = partners.reduce((sum, p) => sum + p.leadCount, 0);
    const totalConverted = partners.reduce((sum, p) => sum + p.convertedCount, 0);
    const verifiedPartners = partners.filter((p) => p.kyc?.verified).length;

    const stats = [
        { label: 'Total Partners', value: partners.length, icon: Users, color: 'text-nexavvy-cyan' },
        { label: 'Verified KYC', value: verifiedPartners, icon: CheckCircle, color: 'text-green-500' },
        { label: 'Total Leads', value: totalLeads, icon: TrendingUp, color: 'text-nexavvy-green' },
        { label: 'Converted', value: totalConverted, icon: CheckCircle, color: 'text-nexavvy-green' },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h1 className="text-3xl font-bold gradient-text">Partners</h1>
                    <p className="text-gray-400 mt-2">Manage and monitor all partners</p>
                </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.label} delay={index * 0.1}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400">{stat.label}</p>
                                    {loading ? (
                                        <Skeleton className="h-8 w-12 mt-1" />
                                    ) : (
                                        <p className="text-2xl font-bold mt-1">{stat.value}</p>
                                    )}
                                </div>
                                <Icon className={stat.color} size={32} />
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Search and Filters */}
            <Card className="p-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="Search partners by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-nexavvy-cyan"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-nexavvy-dark-secondary border border-nexavvy-cyan/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-nexavvy-cyan"
                    >
                        <option value="all">All Status</option>
                        <option value="verified">Verified</option>
                        <option value="pending">Pending</option>
                    </select>
                </div>
            </Card>

            {/* Partners Table */}
            <Card>
                <div className="overflow-x-auto min-h-[300px]">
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
                                Array(3).fill(0).map((_, i) => (
                                    <tr key={i} className="border-b border-nexavvy-cyan/10">
                                        <td className="py-4 px-4"><Skeleton className="h-10 w-32" /></td>
                                        <td className="py-4 px-4"><Skeleton className="h-5 w-24" /></td>
                                        <td className="py-4 px-4"><Skeleton className="h-5 w-12" /></td>
                                        <td className="py-4 px-4"><Skeleton className="h-5 w-12" /></td>
                                        <td className="py-4 px-4"><Skeleton className="h-2 w-24" /></td>
                                        <td className="py-4 px-4"><Skeleton className="h-6 w-16" /></td>
                                        <td className="py-4 px-4"><Skeleton className="h-8 w-20" /></td>
                                    </tr>
                                ))
                            ) : filteredPartners.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="py-12">
                                        <EmptyState
                                            title="No partners found"
                                            description={searchTerm ? `No matches for "${searchTerm}"` : "You haven't added any partners yet."}
                                        />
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
