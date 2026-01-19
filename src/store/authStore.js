import { create } from 'zustand';
import { getUser, setUser as saveUser, removeUser, setToken, removeToken } from '@/lib/auth';

const useAuthStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    isLoading: true,

    // Initialize auth state from localStorage
    initialize: () => {
        const user = getUser();
        set({
            user,
            isAuthenticated: !!user,
            isLoading: false
        });
    },

    // Login action
    login: (user, token) => {
        saveUser(user);
        setToken(token);
        set({ user, isAuthenticated: true });
    },

    // Logout action
    logout: () => {
        removeUser();
        removeToken();
        set({ user: null, isAuthenticated: false });
    },

    // Update user
    updateUser: (userData) => {
        set((state) => {
            const updatedUser = { ...state.user, ...userData };
            saveUser(updatedUser);
            return { user: updatedUser };
        });
    },
}));

export default useAuthStore;
