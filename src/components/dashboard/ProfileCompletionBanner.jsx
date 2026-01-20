'use client';

import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ProfileCompletionBanner({ profileScore = 25 }) {
    const router = useRouter();

    if (profileScore >= 100) {
        return null; // Don't show if profile is complete
    }

    return (
        <div className="mb-6 p-6 bg-gradient-to-r from-nexavvy-cyan/10 to-nexavvy-green/10 border border-nexavvy-cyan/30 rounded-xl">
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                    <div className="p-2 bg-nexavvy-cyan/20 rounded-lg">
                        <AlertCircle className="text-nexavvy-cyan" size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-1">Complete Your Profile</h3>
                        <p className="text-sm text-gray-400 mb-3">
                            Your profile is {profileScore}% complete. Complete all sections to unlock full access and start submitting leads.
                        </p>
                        <div className="bg-nexavvy-dark-secondary rounded-full h-2 w-64 mb-2">
                            <div
                                className="bg-gradient-nexavvy h-2 rounded-full transition-all duration-500"
                                style={{ width: `${profileScore}%` }}
                            ></div>
                        </div>
                        <p className="text-xs text-gray-500">
                            {profileScore < 50 && 'Add personal details and KYC to increase your score'}
                            {profileScore >= 50 && profileScore < 100 && 'Almost there! Complete bank details to finish'}
                        </p>
                    </div>
                </div>
                <Button
                    onClick={() => router.push('/profile')}
                    variant="primary"
                    className="whitespace-nowrap"
                >
                    Complete Profile
                    <ArrowRight size={18} />
                </Button>
            </div>
        </div>
    );
}
