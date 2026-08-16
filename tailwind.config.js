/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: 'class', // Changed from ['class'] to 'class'
	content: [
		'./pages/**/*.{js,jsx}',
		'./components/**/*.{js,jsx}',
		'./app/**/*.{js,jsx}',
		'./src/**/*.{js,jsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
				'night-dark': 'hsl(var(--night-dark))',
				'night-light': 'hsl(var(--night-light))',
				'cyan-accent': 'hsl(var(--cyan-accent))',
				'purple-accent': 'hsl(var(--purple-accent))',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0px' }, // Changed from 0 to '0px'
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0px' }, // Changed from 0 to '0px'
				},
        'subtle-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'gradient-flow': {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        },
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
        'subtle-pulse': 'subtle-pulse 3s ease-in-out infinite',
        'gradient-flow': 'gradient-flow 15s ease infinite',
			},
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, hsl(var(--night-dark)) 0%, hsl(var(--primary)) 50%, hsl(var(--purple-accent)) 100%)',
        'cta-gradient': 'linear-gradient(to right, hsl(var(--cyan-accent)), hsl(var(--purple-accent)))',
      },
      backgroundSize: {
        '200%': '200% 200%',
        '400%': '400% 400%', // Added for animated-gradient-bg
      }
		},
	},
	plugins: [require('tailwindcss-animate')],
};