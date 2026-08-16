
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserCircle } from 'lucide-react';

const ProfileForm = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [bio, setBio] = useState(''); 

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        setLoading(true);
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('full_name, username, avatar_url, bio')
            .eq('id', user.id)
            .single();

          if (error && error.code !== 'PGRST116') { 
            throw error;
          }

          if (data) {
            setFullName(data.full_name || '');
            setUsername(data.username || '');
            setAvatarUrl(data.avatar_url || '');
            setBio(data.bio || ''); 
          }
        } catch (error) {
          toast({
            title: 'Erro ao buscar perfil',
            description: error.message,
            variant: 'destructive',
          });
        } finally {
          setLoading(false);
        }
      }
    };
    fetchProfile();
  }, [user, toast]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updates = {
        id: user.id,
        full_name: fullName,
        username,
        avatar_url: avatarUrl,
        bio, 
        updated_at: new Date(),
      };

      const { error } = await supabase.from('profiles').upsert(updates);

      if (error) {
        throw error;
      }
      toast({
        title: 'Perfil Atualizado!',
        description: 'Suas informações foram salvas com sucesso.',
      });
    } catch (error) {
      toast({
        title: 'Erro ao atualizar perfil',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (event) => {
    try {
      setLoading(true);
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('Você deve selecionar uma imagem para upload.');
      }

      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}.${fileExt}`;
      const filePath = `${fileName}`;

      let { error: uploadError } = await supabase.storage.from('avatars').upload(filePath, file, { upsert: true });

      if (uploadError) {
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(filePath);
      
      setAvatarUrl(publicUrl);
      
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl, updated_at: new Date() })
        .eq('id', user.id);

      if (updateError) throw updateError;

      toast({ title: 'Avatar atualizado!', description: 'Seu novo avatar foi salvo.' });

    } catch (error) {
      toast({ title: 'Erro no Upload do Avatar', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };


  if (loading && !fullName && !username && !bio) {
    return (
      <div className="flex justify-center items-center p-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-t-cyan-accent rounded-full"
        />
      </div>
    );
  }

  return (
    <Card className="bg-night-light border-purple-accent/30 shadow-xl">
      <CardHeader>
        <CardTitle className="text-cyan-accent text-2xl">Editar Perfil</CardTitle>
        <CardDescription className="text-gray-400">Atualize suas informações pessoais.</CardDescription>
      </CardHeader>
      <form onSubmit={handleProfileUpdate}>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4">
            <Avatar className="w-24 h-24 border-2 border-purple-accent">
              <AvatarImage src={avatarUrl || undefined} alt={fullName || username || 'Avatar do usuário'} />
              <AvatarFallback className="bg-night-dark text-cyan-accent">
                <UserCircle size={48} />
              </AvatarFallback>
            </Avatar>
            <div>
              <Label htmlFor="avatar-upload" className="text-gray-300 block mb-2">Alterar Avatar</Label>
              <Input 
                id="avatar-upload" 
                type="file" 
                accept="image/*" 
                onChange={handleAvatarUpload} 
                disabled={loading}
                className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-accent file:text-white hover:file:bg-purple-accent/80"
              />
               <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF até 2MB.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-gray-300">Nome Completo</Label>
              <Input 
                id="fullName" 
                type="text" 
                placeholder="Seu nome completo" 
                value={fullName} 
                onChange={(e) => setFullName(e.target.value)} 
                className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="username" className="text-gray-300">Nome de Usuário</Label>
              <Input 
                id="username" 
                type="text" 
                placeholder="Seu nome de usuário" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio" className="text-gray-300">Biografia Curta</Label>
            <Textarea 
              id="bio" 
              placeholder="Conte-nos um pouco sobre você..." 
              value={bio} 
              onChange={(e) => setBio(e.target.value)} 
              className="bg-night-dark border-purple-accent/50 text-white focus:border-cyan-accent min-h-[100px]" 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email-profile" className="text-gray-300">Email</Label>
            <Input id="email-profile" type="email" value={user?.email || ''} disabled className="bg-night-dark/50 border-purple-accent/30 text-gray-400 cursor-not-allowed" />
          </div>

          <Button type="submit" className="w-full md:w-auto bg-gradient-to-r from-cyan-accent to-purple-accent hover:opacity-90 text-white" disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar Alterações'}
          </Button>
        </CardContent>
      </form>
    </Card>
  );
};

export default ProfileForm;
