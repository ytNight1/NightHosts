
import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Toaster } from '@/components/ui/toaster';
import { motion } from 'framer-motion';
import { CartProvider } from '@/contexts/CartContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
// ThemeProvider is now in main.jsx, wrapping App
// import { ThemeProvider } from '@/contexts/ThemeContext'; 

const HomePage = lazy(() => import('@/pages/HomePage'));
const HostingPlansPage = lazy(() => import('@/pages/HostingPlansPage'));
const SiteBuilderPage = lazy(() => import('@/pages/SiteBuilderPage'));
const ClientAreaPage = lazy(() => import('@/pages/ClientAreaPage'));
const BlogPage = lazy(() => import('@/pages/BlogPage'));
const SinglePostPage = lazy(() => import('@/pages/SinglePostPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const TermsPage = lazy(() => import('@/pages/TermsPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const CartPage = lazy(() => import('@/pages/CartPage'));
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'));


const PageLoader = () => (
  <div className="flex items-center justify-center h-screen bg-background">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-16 h-16 border-4 border-t-cyan-accent border-r-purple-accent border-b-cyan-accent border-l-purple-accent rounded-full"
    />
  </div>
);

function App() {
  const { toast } = useToast();

  useEffect(() => {
    const checkSupabaseClient = () => {
      if (supabase) {
        // console.log("Cliente Supabase Inicializado.");
      } else {
        console.error("Supabase client initialization failed");
        toast({
          title: "Erro ao Inicializar Supabase",
          description: "O cliente Supabase não pôde ser inicializado.",
          variant: "destructive",
        });
      }
    };
    checkSupabaseClient();
  }, [toast]);

  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          {/* ThemeProvider is now in main.jsx */}
          <Layout>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/planos-hospedagem" element={<HostingPlansPage />} />
                <Route path="/construtor-sites" element={<SiteBuilderPage />} />
                <Route path="/area-cliente" element={<ClientAreaPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<SinglePostPage />} />
                <Route path="/sobre" element={<AboutPage />} />
                <Route path="/contato" element={<ContactPage />} />
                <Route path="/termos-de-uso" element={<TermsPage />} />
                <Route path="/politica-de-privacidade" element={<PrivacyPage />} />
                <Route path="/carrinho" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
              </Routes>
            </Suspense>
            <Toaster />
          </Layout>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
