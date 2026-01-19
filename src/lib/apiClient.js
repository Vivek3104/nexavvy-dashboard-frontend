import axios from 'axios';

// Create axios instance
const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor - Add auth token to requests
apiClient.interceptors.request.use(
    (config) => {
        // Get token from localStorage
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - Handle errors globally
apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response) {
            // Handle 401 Unauthorized
            if (error.response.status === 401) {
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                }
            }

            // Handle other errors
            const errorMessage = error.response.data?.message || 'An error occurred';
            console.error('API Error:', errorMessage);
        } else if (error.request) {
            console.error('Network Error:', error.message);
        } else {
            console.error('Error:', error.message);
        }

        return Promise.reject(error);
    }
);

// API methods
export const api = {
    // Auth
    login: (credentials) => apiClient.post('/auth/login', credentials),
    logout: () => apiClient.post('/auth/logout'),

    // Leads
    getLeads: (params) => apiClient.get('/leads', { params }),
    getLeadById: (id) => apiClient.get(`/leads/${id}`),
    createLead: (data) => apiClient.post('/leads', data),
    updateLead: (id, data) => apiClient.put(`/leads/${id}`, data),
    deleteLead: (id) => apiClient.delete(`/leads/${id}`),

    // Partner specific
    getMyLeads: (params) => apiClient.get('/partner/leads', { params }),
    getMyStats: () => apiClient.get('/partner/stats'),

    // Admin specific
    getAllLeads: (params) => apiClient.get('/admin/leads', { params }),
    getAdminStats: () => apiClient.get('/admin/stats'),
    updateLeadStatus: (id, status) => apiClient.patch(`/admin/leads/${id}/status`, { status }),

    // User
    getProfile: () => apiClient.get('/user/profile'),
    updateProfile: (data) => apiClient.put('/user/profile', data),
};

export default apiClient;
