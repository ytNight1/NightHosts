
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

const AuthForm = () => {
  const { signUp, signInWithPassword, loading: authLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    await signInWithPassword(email, password);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    await signUp(email, password);
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] bg-gradient-to-br from-night-dark via-purple-900 to-cyan-900 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Tabs defaultValue="login" className="w-[400px]">
          <TabsList className="grid w-full grid-cols-2 bg-purple-accent/20 p-1 rounded-lg">
            <TabsTrigger value="login" className="px-3 py-1.5 text-sm font-medium rounded-md data-[state=active]:bg-cyan-accent data-[state=active]:text-night-dark text-gray-300 hover:bg-purple-accent/30 transition-colors">Login</TabsTrigger>
            <TabsTrigger value="signup" className="px-3 py-1.5 text-sm font-medium rounded-md data-[state=active]:bg-cyan-accent data-[state=active]:text-night-dark text-gray-300 hover:bg-purple-accent/30 transition-colors">Cadastro</TabsTrigger>
          </TabsList>
          <TabsContent value="login" className="mt-4">
            <Card className="bg-night-light border-purple-accent/30 shadow-xl">
              <CardHeader>
                <CardTitle className="text-cyan-accent text-2xl">Acessar Conta</CardTitle>
                <CardDescription className="text-gray-400">
                  Entre com suas credenciais para gerenciar seus serviços.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email-login" className="text-gray-300">Email</Label>
                    <Input id="email-login" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent placeholder-gray-500" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-login" className="text-gray-300">Senha</Label>
                    <Input id="password-login" type="password" placeholder="********" value={password} onChange={(e) => setPassword(e.target.value)} required className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent placeholder-gray-500" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full bg-gradient-to-r from-cyan-accent to-purple-accent hover:opacity-90 text-white font-semibold py-3" disabled={authLoading}>
                    {authLoading ? 'Entrando...' : 'Entrar'}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          <TabsContent value="signup" className="mt-4">
            <Card className="bg-night-light border-purple-accent/30 shadow-xl">
              <CardHeader>
                <CardTitle className="text-cyan-accent text-2xl">Criar Conta</CardTitle>
                <CardDescription className="text-gray-400">
                  Cadastre-se para começar a usar nossos serviços.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleSignup}>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email-signup" className="text-gray-300">Email</Label>
                    <Input id="email-signup" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent placeholder-gray-500" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-signup" className="text-gray-300">Senha</Label>
                    <Input id="password-signup" type="password" placeholder="********" value={password} onChange={(e) => setPassword(e.target.value)} required className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent placeholder-gray-500" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full bg-gradient-to-r from-cyan-accent to-purple-accent hover:opacity-90 text-white font-semibold py-3" disabled={authLoading}>
                    {authLoading ? 'Criando...' : 'Criar Conta'}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

export default AuthForm;
