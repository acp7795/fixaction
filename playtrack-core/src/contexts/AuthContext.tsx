import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User } from "@/types/api";
import { api } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Check current user on mount
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      api
        .getCurrentUser()
        .then(setUser)
        .catch(() => localStorage.removeItem("authToken"))
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  // LOGIN
  const login = async (username: string, password: string) => {
    try {
      const response = await api.login({ username, password });

      if (response.token) localStorage.setItem("authToken", response.token);
      setUser(response.user);

      toast({
        title: "Welcome back!",
        description: `Logged in as ${response.user.username}`,
      });
    } catch (error: any) {
      let message = "Invalid credentials";
      if (error instanceof Error) {
        message = error.message;

        // Try parsing JSON message from backend
        try {
          const parsed = JSON.parse(message);
          if (parsed.message) message = parsed.message;
        } catch {
          // leave message as-is
        }
      }

      toast({
        title: "Login failed",
        description: message,
        variant: "destructive",
      });

      throw error;
    }
  };

  // REGISTER
  const register = async (username: string, email: string, password: string) => {
    try {
      const response = await api.register({ username, email, password });
      if (response.token) localStorage.setItem("authToken", response.token);
      setUser(response.user);

      toast({
        title: "Account created!",
        description: `Welcome, ${response.user.username}!`,
      });
    } catch (error: any) {
      let message = "Could not create account";
      if (error instanceof Error) message = error.message;

      toast({
        title: "Registration failed",
        description: message,
        variant: "destructive",
      });

      throw error;
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await api.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("authToken");
      setUser(null);

      toast({
        title: "Logged out",
        description: "See you next time!",
      });
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
