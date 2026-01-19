import { z } from 'zod';

// Login validation schema
export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Lead submission validation schema
export const leadSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
    mobile: z.string()
        .regex(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
        .or(z.string().regex(/^\+[0-9]{1,3}[0-9]{10}$/, 'Invalid mobile number format')),
    email: z.string().email('Invalid email address'),
    city: z.string().min(2, 'City is required').max(100, 'City name is too long'),
    businessName: z.string().min(2, 'Business name is required').max(200, 'Business name is too long'),
    businessType: z.string().min(2, 'Business type is required').max(100, 'Business type is too long'),
    website: z.string().url('Invalid website URL').optional().or(z.literal('')),
    productServices: z.string().min(10, 'Please provide at least 10 characters').max(1000, 'Description is too long'),
});

// Lead update schema (for admin)
export const leadUpdateSchema = z.object({
    status: z.enum(['pending', 'contacted', 'converted', 'rejected']),
    activeClient: z.boolean().optional(),
});

// Profile update schema
export const profileUpdateSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
    phone: z.string()
        .regex(/^[0-9]{10}$/, 'Phone number must be 10 digits')
        .or(z.string().regex(/^\+[0-9]{1,3}[0-9]{10}$/, 'Invalid phone number format'))
        .optional(),
    avatar: z.string().url('Invalid avatar URL').optional(),
});

// Validation helper function
export const validateData = (schema, data) => {
    try {
        const validatedData = schema.parse(data);
        return { success: true, data: validatedData };
    } catch (error) {
        if (error instanceof z.ZodError) {
            const errors = error.errors.reduce((acc, err) => {
                acc[err.path[0]] = err.message;
                return acc;
            }, {});
            return { success: false, errors };
        }
        return { success: false, errors: { general: 'Validation failed' } };
    }
};
