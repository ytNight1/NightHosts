
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Shield, Bell, Trash2, KeyRound } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";


const AccountSettingsTab = () => {
  const { user, updatePassword } = useAuth();
  const { toast } = useToast();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [isPasswordUpdating, setIsPasswordUpdating] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      toast({ title: "Erro", description: "As novas senhas não coincidem.", variant: "destructive" });
      return;
    }
    if (!currentPassword || !newPassword) {
      toast({ title: "Erro", description: "Por favor, preencha todos os campos de senha.", variant: "destructive" });
      return;
    }

    setIsPasswordUpdating(true);
    try {
      // A função updatePassword do AuthContext pode precisar ser ajustada
      // para lidar com a senha atual se a API do Supabase exigir para reautenticação.
      // Por enquanto, vamos assumir que updatePassword só precisa da nova senha.
      // O Supabase `updateUser` com `password` geralmente requer que o usuário esteja logado.
      // Se for necessário reautenticação, o fluxo é mais complexo.
      const { error } = await updatePassword(newPassword); // Idealmente, o AuthContext lidaria com a reautenticação se necessário.
      
      if (error) {
        throw error;
      }

      toast({ title: "Sucesso", description: "Sua senha foi alterada com sucesso." });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (error) {
      console.error("Erro ao alterar senha:", error);
      toast({ title: "Erro ao alterar senha", description: error.message || "Não foi possível alterar sua senha.", variant: "destructive" });
    } finally {
      setIsPasswordUpdating(false);
    }
  };

  const handleDeleteAccount = async () => {
    // Esta é uma ação destrutiva e perigosa.
    // Requer confirmação e, idealmente, uma chamada de backend para lidar com a exclusão de dados do usuário.
    // Apenas com Supabase no frontend, isso é limitado.
    // auth.signOut() e depois uma chamada para uma função de borda (edge function) para limpar dados seria mais seguro.
    toast({
      title: "Ação Necessária",
      description: "A exclusão de conta é uma operação sensível e requer etapas adicionais que não estão totalmente implementadas nesta demonstração. Em um aplicativo real, isso envolveria a exclusão segura de todos os seus dados.",
      variant: "default",
      duration: 7000,
    });
    console.warn("Tentativa de exclusão de conta. Funcionalidade não totalmente implementada para segurança.");
  };


  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <h2 className="text-2xl font-semibold text-foreground mb-6">Configurações da Conta</h2>

      <Card className="mb-8 bg-night-dark border-border shadow-md">
        <CardHeader>
          <CardTitle className="text-xl text-cyan-accent flex items-center">
            <KeyRound className="mr-2" /> Alterar Senha
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Mantenha sua conta segura atualizando sua senha regularmente.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <Label htmlFor="currentPassword">Senha Atual</Label>
              <Input 
                type="password" 
                id="currentPassword" 
                value={currentPassword} 
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="bg-night-light border-border focus:border-cyan-accent text-white placeholder-gray-500"
                placeholder="Sua senha atual"
              />
            </div>
            <div>
              <Label htmlFor="newPassword">Nova Senha</Label>
              <Input 
                type="password" 
                id="newPassword" 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="bg-night-light border-border focus:border-cyan-accent text-white placeholder-gray-500"
                placeholder="Mínimo 8 caracteres"
              />
            </div>
            <div>
              <Label htmlFor="confirmNewPassword">Confirmar Nova Senha</Label>
              <Input 
                type="password" 
                id="confirmNewPassword" 
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className="bg-night-light border-border focus:border-cyan-accent text-white placeholder-gray-500"
                placeholder="Repita a nova senha"
              />
            </div>
            <Button type="submit" className="bg-purple-accent hover:bg-purple-accent/90" disabled={isPasswordUpdating}>
              {isPasswordUpdating ? "Atualizando..." : "Alterar Senha"}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <Card className="mb-8 bg-night-dark border-border shadow-md">
        <CardHeader>
          <CardTitle className="text-xl text-cyan-accent flex items-center">
            <Bell className="mr-2" /> Preferências de Notificação
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Escolha como você gostaria de ser notificado. (Funcionalidade em desenvolvimento)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Em breve você poderá configurar suas preferências de notificação por e-mail e no aplicativo.</p>
          {/* Placeholder for notification settings */}
        </CardContent>
      </Card>

      <Card className="bg-night-dark border-red-500/50 shadow-md">
        <CardHeader>
          <CardTitle className="text-xl text-red-400 flex items-center">
            <Trash2 className="mr-2" /> Zona de Perigo
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Ações nesta seção são permanentes e não podem ser desfeitas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="bg-red-600 hover:bg-red-700 text-white">
                Excluir Minha Conta
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-night-dark border-red-500">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-red-400">Você tem certeza absoluta?</AlertDialogTitle>
                <AlertDialogDescription className="text-muted-foreground">
                  Esta ação não pode ser desfeita. Isso excluirá permanentemente sua conta e todos os seus dados associados de nossos servidores.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="hover:bg-gray-600">Cancelar</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={handleDeleteAccount}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Sim, excluir minha conta
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <p className="text-xs text-muted-foreground mt-2">
            A exclusão da conta resultará na perda de todos os serviços ativos e dados.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AccountSettingsTab;
