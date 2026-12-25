import PropTypes from "prop-types";
import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
const TOKEN_KEY = "survey-vista-token";
const USER_KEY = "survey-vista-user";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const saveSession = useCallback((session) => {
    localStorage.setItem(TOKEN_KEY, session.token);
    localStorage.setItem(USER_KEY, JSON.stringify(session.user));
    setUser(session.user);
  }, []);

  const authenticate = useCallback(
    async (path, credentials) => {
      setLoading(true);
      try {
        const { data } = await api.post(path, credentials);
        saveSession(data);
        return data.user;
      } finally {
        setLoading(false);
      }
    },
    [saveSession]
  );

  const createUser = useCallback(
    (account) => authenticate("/auth/register", account),
    [authenticate]
  );

  const signIn = useCallback(
    (email, password) => authenticate("/auth/login", { email, password }),
    [authenticate]
  );

  const signInWithGoogle = useCallback(
    (credential) => authenticate("/auth/google", { credential }),
    [authenticate]
  );

  const logOut = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;

    const { data } = await api.get("/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return undefined;
    }

    let cachedUser = null;
    try {
      cachedUser = JSON.parse(localStorage.getItem(USER_KEY) || "null");
    } catch {
      localStorage.removeItem(USER_KEY);
    }

    let mounted = true;
    api
      .get("/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(({ data }) => {
        if (mounted) {
          localStorage.setItem(USER_KEY, JSON.stringify(data.user));
          setUser(data.user);
        }
      })
      .catch((error) => {
        if (!mounted) return;
        if (error.response?.status === 401 || error.response?.status === 404) {
          logOut();
          return;
        }
        console.error("Unable to restore the signed-in session:", error);
        setUser(cachedUser);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [logOut]);

  const authInfo = useMemo(
    () => ({
      user,
      loading,
      createUser,
      signIn,
      signInWithGoogle,
      logOut,
      refreshUser,
    }),
    [user, loading, createUser, signIn, signInWithGoogle, logOut, refreshUser]
  );

  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthProvider;
