'use client';

import { SearchX, Plus } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function EmptyState({
    title = "No items found",
    description = "Get started by creating a new entry.",
    actionLabel,
    onAction
}) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-nexavvy-dark-secondary/30 rounded-2xl border border-dashed border-nexavvy-cyan/20">
            <div className="p-4 bg-nexavvy-dark-secondary rounded-full mb-4">
                <SearchX size={48} className="text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
            <p className="text-gray-400 max-w-xs mb-6">{description}</p>
            {actionLabel && (
                <Button onClick={onAction} className="flex items-center gap-2">
                    <Plus size={18} />
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}
