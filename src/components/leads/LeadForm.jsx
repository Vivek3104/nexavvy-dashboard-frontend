'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Input from '@/components/ui/Input';
import PhoneInput from '@/components/ui/PhoneInput';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { leadSchema } from '@/lib/validators';
import { api } from '@/lib/apiClient';
import { Loader2 } from 'lucide-react';

export default function LeadForm({ onSuccess }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        setError('');

        try {
            // Validate with Zod
            const validated = leadSchema.parse(data);

            // Submit to API
            await api.createLead(validated);

            // Success
            reset();
            if (onSuccess) onSuccess();
        } catch (err) {
            if (err.errors) {
                // Zod validation errors
                setError(err.errors[0]?.message || 'Validation failed');
            } else {
                setError(err.response?.data?.message || 'Failed to submit lead');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const businessTypes = [
        { value: 'retail', label: 'Retail' },
        { value: 'ecommerce', label: 'E-commerce' },
        { value: 'services', label: 'Services' },
        { value: 'manufacturing', label: 'Manufacturing' },
        { value: 'technology', label: 'Technology' },
        { value: 'healthcare', label: 'Healthcare' },
        { value: 'education', label: 'Education' },
        { value: 'hospitality', label: 'Hospitality' },
        { value: 'real-estate', label: 'Real Estate' },
        { value: 'other', label: 'Other' },
    ];

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500 rounded-lg text-red-500">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="Contact Name *"
                    placeholder="John Doe"
                    {...register('name', { required: 'Name is required' })}
                    error={errors.name?.message}
                />

                <PhoneInput
                    label="Mobile Number *"
                    placeholder="9876543210"
                    {...register('mobile', { required: 'Mobile number is required' })}
                    error={errors.mobile?.message}
                />

                <Input
                    label="Email Address *"
                    type="email"
                    placeholder="john@example.com"
                    {...register('email', { required: 'Email is required' })}
                    error={errors.email?.message}
                />

                <Input
                    label="City *"
                    placeholder="Mumbai"
                    {...register('city', { required: 'City is required' })}
                    error={errors.city?.message}
                />

                <Input
                    label="Business Name *"
                    placeholder="ABC Enterprises"
                    {...register('businessName', { required: 'Business name is required' })}
                    error={errors.businessName?.message}
                />

                <Select
                    label="Business Type *"
                    options={businessTypes}
                    placeholder="Select business type"
                    {...register('businessType', { required: 'Business type is required' })}
                    error={errors.businessType?.message}
                />

                <Input
                    label="Website URL (Optional)"
                    type="url"
                    placeholder="https://example.com"
                    {...register('website')}
                    error={errors.website?.message}
                />
            </div>

            <Textarea
                label="Products / Services *"
                placeholder="Describe the products or services offered by this business..."
                rows={5}
                {...register('productServices', { required: 'Please describe products/services' })}
                error={errors.productServices?.message}
            />

            <div className="flex gap-4 justify-end">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => reset()}
                    disabled={isSubmitting}
                >
                    Reset
                </Button>

                <Button
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            Submitting...
                        </>
                    ) : (
                        'Submit Lead'
                    )}
                </Button>
            </div>
        </form>
    );
}
