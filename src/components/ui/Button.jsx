import { motion } from 'framer-motion';

export const Button = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const variants = {
    primary: 'bg-text-primary text-white hover:bg-accent-hover',
    secondary: 'bg-bg-card text-text-primary border border-border hover:bg-text-primary hover:text-white',
    outline: 'border border-border text-text-primary hover:bg-text-primary hover:text-white',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`px-8 py-4 font-semibold rounded-xl transition-all duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
