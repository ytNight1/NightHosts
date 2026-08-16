
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ShoppingCart, User, LogOut, LogIn, Sun, Moon } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';

const Header = () => {
  const { cart } = useCart();
  const { user, signOut, loading: authLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 50 }}
      className="sticky top-0 z-50 py-4 px-6 md:px-12 bg-background/80 backdrop-blur-md shadow-lg border-b border-border"
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
            NightHosts
          </span>
        </Link>
        <nav className="hidden md:flex space-x-6 items-center">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/planos-hospedagem">Planos</NavLink>
          <NavLink to="/construtor-sites">Construtor</NavLink>
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
          <NavLink to="/contato">Contato</NavLink>
        </nav>
        <div className="flex items-center space-x-3 sm:space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="text-muted-foreground hover:text-accent-foreground transition-colors"
            aria-label={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </Button>
          <Link to="/carrinho" className="relative text-muted-foreground hover:text-cyan-accent transition-colors">
            <ShoppingCart size={22} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-purple-accent text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Link>
          {authLoading ? (
             <div className="w-5 h-5 border-2 border-t-cyan-accent rounded-full animate-spin"></div>
          ) : user ? (
            <>
              <Link to="/area-cliente" className="text-muted-foreground hover:text-cyan-accent transition-colors" title={user.email}>
                <User size={22} />
              </Link>
              <Button onClick={handleSignOut} variant="ghost" size="icon" className="text-muted-foreground hover:text-purple-accent transition-colors" title="Sair">
                <LogOut size={22} />
              </Button>
            </>
          ) : (
            <>
               <Link to="/area-cliente" className="text-muted-foreground hover:text-cyan-accent transition-colors" title="Login / Cadastro">
                 <LogIn size={22} />
               </Link>
            </>
          )}
        </div>
      </div>
    </motion.header>
  );
};

const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="text-muted-foreground hover:text-accent-foreground transition-colors duration-300 relative group text-sm font-medium"
  >
    {children}
    <span className="absolute bottom-[-2px] left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-accent to-purple-accent transition-all duration-300 group-hover:w-full"></span>
  </Link>
);

export default Header;
