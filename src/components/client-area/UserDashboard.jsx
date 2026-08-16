
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, CreditCard, Settings, ShoppingBag, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import ProfileForm from '@/components/client-area/ProfileForm';
import OrderHistoryTab from '@/components/client-area/tabs/OrderHistoryTab'; 
import BillingSettingsTab from '@/components/client-area/tabs/BillingSettingsTab';
import AccountSettingsTab from '@/components/client-area/tabs/AccountSettingsTab';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';

const fadeIn = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const UserDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut, user } = useAuth();

  const queryParams = new URLSearchParams(location.search);
  const defaultTab = queryParams.get('tab') || 'profile';

  const handleTabChange = (value) => {
    navigate(`/area-cliente?tab=${value}`, { replace: true });
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const tabItems = [
    { value: "profile", label: "Perfil", icon: User, component: <ProfileForm /> },
    { value: "orders", label: "Meus Pedidos", icon: ShoppingBag, component: <OrderHistoryTab /> },
    { value: "billing", label: "Faturamento", icon: CreditCard, component: <BillingSettingsTab /> },
    { value: "settings", label: "Configurações", icon: Settings, component: <AccountSettingsTab /> },
  ];

  return (
    <motion.div 
      variants={fadeIn} 
      initial="hidden" 
      animate="visible" 
      className="container mx-auto py-8 px-4 md:px-0"
    >
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-0">
          Área do Cliente
        </h1>
        <Button onClick={handleSignOut} variant="outline" className="border-purple-accent text-purple-accent hover:bg-purple-accent hover:text-night-dark">
          <LogOut size={18} className="mr-2" /> Sair
        </Button>
      </div>
      
      <Tabs defaultValue={defaultTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-night-light p-2 rounded-lg gap-2">
          {tabItems.map(tab => (
            <TabsTrigger 
              key={tab.value} 
              value={tab.value} 
              className="data-[state=active]:bg-purple-accent data-[state=active]:text-white data-[state=active]:shadow-lg hover:bg-purple-accent/20 transition-all px-4 py-2.5 rounded-md text-sm font-medium"
            >
              <tab.icon size={18} className="mr-2 hidden sm:inline-block" /> {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabItems.map(tab => (
          <TabsContent key={tab.value} value={tab.value} className="mt-6 p-6 bg-night-light rounded-lg shadow-xl">
            {tab.component}
          </TabsContent>
        ))}
      </Tabs>
    </motion.div>
  );
};

export default UserDashboard;
