import { create } from "zustand";
import { persist } from "zustand/middleware";
import {jwtDecode} from "jwt-decode"; 

export const useAuthStore = create(
  persist(
    (set, get) => ({
      role: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      rememberMe: false,
       userProfile: null, 
      setUserProfile: (profile) => set({ userProfile: profile }),

      login: (accessToken, refreshToken, role,id, rememberMe) => {
        set({ accessToken, refreshToken, role, isAuthenticated: true, rememberMe });

        if (rememberMe) {
          localStorage.setItem("refreshToken", refreshToken);
        } else {
          localStorage.removeItem("refreshToken");
        }
        localStorage.setItem("UserRole",role)
        localStorage.setItem("UserId",id)
      },

      logout: () => {
        set({
          accessToken: null,
          refreshToken: null,
          role: null,
          isAuthenticated: false,
          rememberMe: false,
        });
        localStorage.removeItem("refreshToken");
      },

      
      isTokenExpired: () => {
        const token = get().accessToken;
        if (!token) return true; // Token yoksa süresi dolmuş demektir.

        try {
          const decoded = jwtDecode(token); 
          const currentTime = Date.now() / 1000; 
          return decoded.exp < currentTime; 
        } catch (error) {
          return true; 
        }
      },

      getStoredRefreshToken: () => {
        return localStorage.getItem("refreshToken") || get().refreshToken;
      },
    }),
    {
      name: "auth-storage",
      getStorage: () => localStorage,
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
        rememberMe: state.rememberMe,
        userProfile: state.userProfile,
        setUserProfile:state.setUserProfile
      }),
    }
  )
);
