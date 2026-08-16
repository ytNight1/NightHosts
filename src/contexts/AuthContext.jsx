
import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const handleAuthError = (error, specificMessage) => {
    console.error("Auth Error:", error.message);
    let description = error.message;
    if (error.message.includes("Invalid Refresh Token") || error.message.includes("Refresh Token Not Found")) {
      description = specificMessage || "Sua sessão expirou ou tornou-se inválida. Por favor, faça login novamente.";
      // Forçar logout para limpar estado inválido
      supabase.auth.signOut().catch(signOutError => {
        console.error("Error during forced sign out:", signOutError);
      });
      setUser(null);
      setSession(null);
    }
    toast({ 
      title: "Erro de Autenticação", 
      description: description, 
      variant: "destructive",
      duration: 7000
    });
  };

  useEffect(() => {
    const getSession = async () => {
      setLoading(true);
      const { data: { session: currentSession }, error } = await supabase.auth.getSession();
      if (error) {
        handleAuthError(error, "Não foi possível recuperar sua sessão. Por favor, tente fazer login.");
      } else {
        setSession(currentSession);
        setUser(currentSession?.user ?? null);
      }
      setLoading(false);
    };

    getSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {
        // console.log("Auth event:", event, newSession);
        if (event === "SIGNED_OUT") {
          setUser(null);
          setSession(null);
        } else if (event === "TOKEN_REFRESHED" && !newSession) {
           // This case can happen if token refresh fails.
           console.warn("Token refresh event occurred but no new session was provided. This might indicate a problem.");
           // Attempt to get session again or treat as signed out if user is not set.
           if (!user) {
             setUser(null);
             setSession(null);
           }
        } else if (event === "INITIAL_SESSION" || event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") {
            // For TOKEN_REFRESHED, sometimes newSession might be null if it fails silently before this point
            // or if the Supabase client handles it internally and then this event fires.
            // If newSession is null but we had a user, it might indicate a refresh failure.
            if (event === "TOKEN_REFRESHED" && !newSession && user) {
                console.warn("Token refresh failed, session is null. Attempting to sign out.");
                handleAuthError(new Error("Invalid Refresh Token"), "Sua sessão não pôde ser renovada. Por favor, faça login novamente.");
            } else {
                setSession(newSession);
                setUser(newSession?.user ?? null);
            }
        }
        setLoading(false);
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Removed toast from dependencies to avoid re-running on toast change, which is not needed here.

  const signUp = async (email, password, fullName) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        }
      }
    });
    setLoading(false);
    if (error) {
      handleAuthError(error);
    } else if (data.user && data.user.identities && data.user.identities.length === 0) {
       toast({ title: "Usuário já existe", description: "Um usuário com este e-mail já está cadastrado.", variant: "destructive" });
    } else if (data.user) {
      toast({ title: "Cadastro Realizado!", description: "Verifique seu e-mail para confirmar a conta." });
    }
    return { user: data.user, error };
  };

  const signInWithPassword = async (email, password) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      if (error.message.includes('Email not confirmed')) {
        toast({ 
          title: "E-mail não confirmado", 
          description: "Por favor, verifique sua caixa de entrada e confirme seu e-mail antes de fazer login.", 
          variant: "destructive",
          duration: 7000 
        });
      } else {
        handleAuthError(error);
      }
    } else if (data.session) {
      setSession(data.session);
      setUser(data.session.user);
      toast({ title: "Login Realizado!", description: "Bem-vindo de volta!" });
    }
    return { session: data.session, user: data.user, error };
  };

  const signOut = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setLoading(false);
    if (error) {
      handleAuthError(error);
    } else {
      toast({ title: "Desconectado", description: "Você saiu da sua conta." });
    }
  };

  const updatePassword = async (newPassword) => {
    setLoading(true);
    const { data, error } = await supabase.auth.updateUser({ password: newPassword });
    setLoading(false);
    if (error) {
      console.error("Error updating password:", error);
      handleAuthError(error, "Não foi possível atualizar sua senha.");
    } else {
      toast({ title: "Senha Atualizada", description: "Sua senha foi alterada com sucesso." });
    }
    return { data, error };
  };
  
  const value = {
    user,
    session,
    signUp,
    signInWithPassword,
    signOut,
    updatePassword,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
