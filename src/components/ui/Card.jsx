import { motion } from 'framer-motion';

export default function Card({
    children,
    className = '',
    hover = false,
    delay = 0,
    ...props
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: delay }}
            whileHover={hover ? { y: -5, boxShadow: '0 10px 30px rgba(0, 188, 212, 0.2)' } : {}}
            className={`
        bg-nexavvy-dark-card 
        border border-nexavvy-cyan/20 
        rounded-xl 
        p-6 
        transition-shadow
        ${className}
      `}
            {...props}
        >
            {children}
        </motion.div>
    );
}
