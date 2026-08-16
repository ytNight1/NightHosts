
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import AuthForm from '@/components/client-area/AuthForm';
import UserDashboard from '@/components/client-area/UserDashboard';

const ClientAreaPage = () => {
  const { user, loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)] bg-gradient-to-br from-night-dark via-purple-900 to-cyan-900 text-white p-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-t-cyan-accent rounded-full"
        />
      </div>
    );
  }

  return user ? <UserDashboard /> : <AuthForm />;
};

export default ClientAreaPage;
