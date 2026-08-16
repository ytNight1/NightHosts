
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabaseClient';
import { motion } from 'framer-motion';
import { CalendarDays, UserCircle, ArrowLeft, Loader2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge'; // Assuming you have a Badge component
import { useToast } from '@/components/ui/use-toast';

const SinglePostPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error: fetchError } = await supabase
          .from('posts')
          .select(`
            *,
            author:profiles (
              id,
              username,
              full_name,
              avatar_url
            )
          `)
          .eq('slug', slug)
          .single();

        if (fetchError) {
          if (fetchError.code === 'PGRST116') { // Not found
            setError('Post não encontrado.');
          } else {
            throw fetchError;
          }
        }
        
        if (data) {
          setPost(data);
        } else if (!fetchError) { // Data is null but no error, means not found
           setError('Post não encontrado.');
        }

      } catch (err) {
        console.error("Erro ao buscar post:", err);
        setError(err.message || 'Ocorreu um erro ao carregar o post.');
        toast({
          title: "Erro ao carregar post",
          description: "Não foi possível buscar o artigo. Tente novamente mais tarde.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPost();
    }
  }, [slug, toast]);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[calc(100vh-200px)] text-center py-20 bg-night-dark">
        <Loader2 className="h-16 w-16 animate-spin text-purple-accent mb-6" />
        <p className="text-2xl text-muted-foreground">Carregando artigo...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[calc(100vh-200px)] text-center py-20 bg-night-dark px-4">
        <AlertTriangle className="h-16 w-16 text-red-500 mb-6" />
        <h1 className="text-3xl font-bold text-red-400 mb-4">Oops! Algo deu errado.</h1>
        <p className="text-xl text-muted-foreground mb-8">{error}</p>
        <Link to="/blog">
          <Button variant="outline" className="border-purple-accent text-purple-accent hover:bg-purple-accent hover:text-night-dark">
            <ArrowLeft size={18} className="mr-2" /> Voltar para o Blog
          </Button>
        </Link>
      </div>
    );
  }

  if (!post) {
     // This case should ideally be caught by the error state from fetchPost
    return (
      <div className="flex flex-col justify-center items-center min-h-[calc(100vh-200px)] text-center py-20 bg-night-dark px-4">
         <AlertTriangle className="h-16 w-16 text-yellow-500 mb-6" />
        <h1 className="text-3xl font-bold text-yellow-400 mb-4">Artigo não encontrado</h1>
        <p className="text-xl text-muted-foreground mb-8">O artigo que você está procurando não existe ou foi movido.</p>
        <Link to="/blog">
          <Button variant="outline" className="border-purple-accent text-purple-accent hover:bg-purple-accent hover:text-night-dark">
            <ArrowLeft size={18} className="mr-2" /> Voltar para o Blog
          </Button>
        </Link>
      </div>
    );
  }

  const formattedDate = post.published_at 
    ? new Date(post.published_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    : 'Data não disponível';
  
  const authorName = post.author?.full_name || post.author?.username || 'Autor Desconhecido';

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="py-12 md:py-20 bg-night-dark text-gray-100"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <Link to="/blog">
            <Button variant="ghost" className="text-purple-accent hover:text-cyan-accent hover:bg-purple-accent/10">
              <ArrowLeft size={18} className="mr-2" /> Voltar para todos os artigos
            </Button>
          </Link>
        </div>

        <article className="bg-night-light p-6 sm:p-8 md:p-10 rounded-xl shadow-2xl border border-purple-accent/20">
          {post.cover_image_url && (
            <div className="aspect-video overflow-hidden rounded-lg mb-8 shadow-lg">
              <img  
                src={post.cover_image_url} 
                alt={`Imagem de capa para ${post.title}`} 
                className="w-full h-full object-cover"
               src="https://images.unsplash.com/photo-1490227443806-2b4ed1f6916b" />
            </div>
          )}

          <header className="mb-8">
            {/* Example of using a Badge, if you have one */}
            {/* <Badge variant="outline" className="mb-2 border-cyan-accent text-cyan-accent">Categoria Exemplo</Badge> */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center">
                <CalendarDays size={16} className="mr-1.5 text-purple-accent" />
                <span>Publicado em {formattedDate}</span>
              </div>
              {post.author && (
                <div className="flex items-center">
                  {post.author.avatar_url ? (
                    <img  src={post.author.avatar_url} alt={authorName} className="w-6 h-6 rounded-full mr-2 object-cover" src="https://images.unsplash.com/photo-1672411981696-3b26e8829ee9" />
                  ) : (
                    <UserCircle size={16} className="mr-1.5 text-cyan-accent" />
                  )}
                  <span>Por {authorName}</span>
                </div>
              )}
            </div>
          </header>
          
          <div 
            className="prose prose-invert prose-lg max-w-none 
                       prose-headings:text-transparent prose-headings:bg-clip-text prose-headings:bg-gradient-to-r prose-headings:from-cyan-400 prose-headings:to-purple-500
                       prose-p:text-gray-300 
                       prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline
                       prose-strong:text-gray-100
                       prose-blockquote:border-l-purple-500 prose-blockquote:text-gray-400
                       prose-code:bg-night-dark prose-code:p-1 prose-code:rounded prose-code:text-sm prose-code:text-cyan-300
                       prose-pre:bg-night-dark prose-pre:p-4 prose-pre:rounded-md prose-pre:overflow-x-auto
                       prose-ul:list-disc prose-ul:marker:text-purple-400
                       prose-ol:list-decimal prose-ol:marker:text-purple-400
                       prose-img:rounded-lg prose-img:shadow-md"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />
          
          {/* Placeholder for tags or categories if you add them later */}
          {/* <div className="mt-10 pt-6 border-t border-purple-accent/20">
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">Tags:</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Tecnologia</Badge>
              <Badge variant="secondary">Hospedagem</Badge>
            </div>
          </div> */}

        </article>

        {/* Placeholder for related posts or comments section */}
        {/* <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Artigos Relacionados</h2>
          {/* Render related posts here */}
        {/* </section> */}

      </div>
    </motion.div>
  );
};

export default SinglePostPage;
