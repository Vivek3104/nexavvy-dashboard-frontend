import LeadTrendsChart from '@/components/dashboard/LeadTrendsChart';
import LeadStatusChart from '@/components/dashboard/LeadStatusChart';

const MOCK_TRENDS_DATA = [
    { name: 'Week 1', leads: 4 },
    { name: 'Week 2', leads: 7 },
    { name: 'Week 3', leads: 5 },
    { name: 'Week 4', leads: 8 },
];

const MOCK_STATUS_DATA = [
    { name: 'Converted', value: 12 },
    { name: 'Pending', value: 8 },
    { name: 'Rejected', value: 4 },
];

export default function UserDashboard() {
    const [stats, setStats] = useState({
        totalLeads: 0,
        pendingLeads: 0,
        convertedLeads: 0,
        activeClients: 0,
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            // Mock data
            setStats({
                totalLeads: 24,
                pendingLeads: 8,
                convertedLeads: 12,
                activeClients: 10,
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            // Artificial delay to show transitions/skeletons if needed
            setTimeout(() => setIsLoading(false), 800);
        }
    };

    const statCards = [
        {
            title: 'Total Leads',
            value: stats.totalLeads,
            icon: FileText,
            color: 'text-blue-500',
            bgColor: 'bg-blue-500/10',
        },
        {
            title: 'Pending',
            value: stats.pendingLeads,
            icon: TrendingUp,
            color: 'text-yellow-500',
            bgColor: 'bg-yellow-500/10',
        },
        {
            title: 'Converted',
            value: stats.convertedLeads,
            icon: CheckCircle,
            color: 'text-green-500',
            bgColor: 'bg-green-500/10',
        },
        {
            title: 'Active Clients',
            value: stats.activeClients,
            icon: Users,
            color: 'text-nexavvy-cyan',
            bgColor: 'bg-nexavvy-cyan/10',
        },
    ];

    return (
        <div className="p-6 space-y-6">
            <Topbar title="Dashboard" />

            {/* Profile Completion Banner */}
            <ProfileCompletionBanner profileScore={25} />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.title} hover delay={index * 0.1}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                                    {isLoading ? (
                                        <Skeleton className="h-8 w-16 mt-1" />
                                    ) : (
                                        <p className="text-3xl font-bold text-white">
                                            {stat.value}
                                        </p>
                                    )}
                                </div>
                                <div className={`p-4 rounded-lg ${stat.bgColor}`}>
                                    <Icon className={stat.color} size={32} />
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Analytics Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2" delay={0.4}>
                    <h3 className="text-lg font-semibold text-white mb-6">Lead Submission Trends</h3>
                    {isLoading ? <Skeleton className="h-[300px] w-full" /> : <LeadTrendsChart data={MOCK_TRENDS_DATA} />}
                </Card>
                <Card delay={0.5}>
                    <h3 className="text-lg font-semibold text-white mb-6">Lead Status Distribution</h3>
                    {isLoading ? <Skeleton className="h-[300px] w-full" /> : <LeadStatusChart data={MOCK_STATUS_DATA} />}
                </Card>
            </div>

            {/* Welcome Section */}
            <Card className="bg-gradient-nexavvy" delay={0.6}>
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-2">
                            Welcome to Nexavvy NBP Dashboard! 🎉
                        </h2>
                        <p className="text-white/90">
                            Start submitting leads and earn 5% monthly recurring income for every converted client.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <a
                            href="/leads/new"
                            className="px-6 py-3 bg-white text-nexavvy-cyan font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            Submit New Lead
                        </a>
                    </div>
                </div>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
                <Card delay={0.7}>
                    <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-nexavvy-dark rounded-lg">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <div className="flex-1">
                                <p className="text-sm text-white">Lead converted to client</p>
                                <p className="text-xs text-gray-400">2 hours ago</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-nexavvy-dark rounded-lg">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <div className="flex-1">
                                <p className="text-sm text-white">New lead submitted</p>
                                <p className="text-xs text-gray-400">5 hours ago</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-nexavvy-dark rounded-lg">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                            <div className="flex-1">
                                <p className="text-sm text-white">Lead status updated</p>
                                <p className="text-xs text-gray-400">1 day ago</p>
                            </div>
                        </div>
                    </div>
                </Card>

                <Card delay={0.8}>
                    <h3 className="text-lg font-semibold text-white mb-4">Earning Summary</h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm text-gray-400">Monthly Earnings</span>
                                <span className="text-xl font-bold gradient-text">₹7,500</span>
                            </div>
                            <div className="w-full bg-nexavvy-dark rounded-full h-2">
                                <div className="bg-gradient-nexavvy h-2 rounded-full" style={{ width: '60%' }}></div>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-nexavvy-cyan/20">
                            <p className="text-sm text-gray-400 mb-2">Based on {stats.activeClients} active clients</p>
                            <p className="text-xs text-gray-500">
                                Earn 5% commission on every client for as long as they stay with us
                            </p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
