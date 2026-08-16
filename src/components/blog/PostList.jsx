
import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import PostCard from '@/components/blog/PostCard';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const POSTS_PER_PAGE = 6;

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const { toast } = useToast();

  const fetchPosts = async (currentPage) => {
    setLoading(true);
    setError(null);
    try {
      const from = currentPage * POSTS_PER_PAGE;
      const to = from + POSTS_PER_PAGE - 1;

      const { data, error: fetchError, count } = await supabase
        .from('posts')
        .select(`
          *,
          author:profiles (
            id,
            username,
            full_name,
            avatar_url
          )
        `, { count: 'exact' })
        .order('published_at', { ascending: false })
        .range(from, to)
        .lte('published_at', new Date().toISOString()); // Only show published posts

      if (fetchError) throw fetchError;

      setPosts(prevPosts => currentPage === 0 ? data : [...prevPosts, ...data]);
      
      const totalPosts = count || 0;
      if ((currentPage + 1) * POSTS_PER_PAGE >= totalPosts) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }

    } catch (err) {
      console.error("Erro ao buscar posts:", err);
      setError(err.message);
      toast({
        title: "Erro ao carregar posts",
        description: "Não foi possível buscar os artigos do blog. Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts(0); // Fetch initial posts
  }, []);

  const loadMorePosts = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchPosts(nextPage);
  };

  if (loading && posts.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-purple-accent" />
        <p className="ml-4 text-lg text-muted-foreground">Carregando artigos...</p>
      </div>
    );
  }

  if (error && posts.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-red-500">Ocorreu um erro ao carregar os posts.</p>
        <p className="text-muted-foreground">{error}</p>
        <Button onClick={() => fetchPosts(0)} className="mt-4">Tentar Novamente</Button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-foreground">Nenhum Artigo Encontrado</h2>
        <p className="text-muted-foreground mt-2">Parece que ainda não publicamos nada. Volte em breve!</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </motion.div>
      {hasMore && (
        <div className="text-center mt-12">
          <Button 
            onClick={loadMorePosts} 
            disabled={loading}
            size="lg"
            className="bg-gradient-to-r from-cyan-accent to-purple-accent text-white hover:opacity-90 transition-opacity"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Carregando...
              </>
            ) : (
              'Carregar Mais Artigos'
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default PostList;
