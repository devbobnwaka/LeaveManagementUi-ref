import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  useEffect,
} from "react";
import { refreshAccessToken } from "@/api/auth";
import { setStoredAccessToken } from "@/lib/authToken";
import { parseUserFromToken } from "@/lib/utils";
import type { UserClaim } from "@/types/user";

import { jwtDecode } from "jwt-decode";

type User = {
  id: string;
  email: string;
  name: string;
  role?: string; // optional for role-based routes
};

type AuthContextType = {
  accessToken: string | null;
  user: UserClaim | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserClaim | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAuth = async () => {
      try {
        const token = await refreshAccessToken(); // returns the JSON object you showed

        const decodedClaims: any = jwtDecode(token.access);
        const { exp, iat, jti, ...userClaims } = decodedClaims; // exclude standard JWT claims
        const user = parseUserFromToken(userClaims);

        setAccessToken(token);
        setUser(user);
        setStoredAccessToken(token);
      } catch (err) {
        setAccessToken(null);
        setUser(null);
        setStoredAccessToken(null);
        console.error("Failed to refresh access token:", err);
      } finally {
        setLoading(false);
      }
    };

    loadAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{ accessToken, user, loading, setUser, setAccessToken }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
