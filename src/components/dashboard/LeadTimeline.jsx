'use client';

import { CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';

const STATUS_CONFIG = {
    submitted: { icon: Clock, color: 'text-blue-500', bgColor: 'bg-blue-500/10' },
    reviewing: { icon: AlertCircle, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10' },
    converted: { icon: CheckCircle, color: 'text-green-500', bgColor: 'bg-green-500/10' },
    rejected: { icon: XCircle, color: 'text-red-500', bgColor: 'bg-red-500/10' },
};

export default function LeadTimeline({ events }) {
    return (
        <div className="space-y-6">
            {events.map((event, index) => {
                const config = STATUS_CONFIG[event.status] || STATUS_CONFIG.submitted;
                const Icon = config.icon;
                const isLast = index === events.length - 1;

                return (
                    <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                            <div className={`p-2 rounded-full ${config.bgColor} ${config.color} z-10`}>
                                <Icon size={16} />
                            </div>
                            {!isLast && <div className="w-0.5 h-full bg-nexavvy-cyan/10 -mt-2"></div>}
                        </div>
                        <div className="pb-6">
                            <p className="font-medium text-white capitalize">{event.status}</p>
                            <p className="text-xs text-gray-400 mt-1">
                                {new Date(event.date).toLocaleDateString(undefined, {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </p>
                            {event.note && (
                                <div className="mt-2 p-3 bg-nexavvy-dark-secondary rounded-lg border border-nexavvy-cyan/10">
                                    <p className="text-sm text-gray-300 italic">"{event.note}"</p>
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
