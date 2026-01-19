'use client';

import { useRouter } from 'next/navigation';
import Topbar from '@/components/layout/Topbar';
import Card from '@/components/ui/Card';
import LeadForm from '@/components/leads/LeadForm';
import { CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function NewLeadPage() {
    const router = useRouter();
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSuccess = () => {
        setShowSuccess(true);
        setTimeout(() => {
            router.push('/leads');
        }, 2000);
    };

    return (
        <div className="p-6 space-y-6">
            <Topbar title="Submit New Lead" />

            {showSuccess ? (
                <Card className="text-center py-12 animate-slide-up">
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="text-green-500" size={48} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Lead Submitted Successfully!</h2>
                    <p className="text-gray-400">Redirecting to your leads...</p>
                </Card>
            ) : (
                <>
                    <Card className="bg-gradient-nexavvy/10 border-nexavvy-cyan">
                        <h2 className="text-xl font-semibold text-white mb-2">
                            Submit a New Business Lead
                        </h2>
                        <p className="text-gray-300 text-sm">
                            Fill in the details below to submit a new business lead. Once the lead converts to a client,
                            you'll earn 5% monthly recurring income for as long as they stay with us.
                        </p>
                    </Card>

                    <Card>
                        <LeadForm onSuccess={handleSuccess} />
                    </Card>
                </>
            )}
        </div>
    );
}
