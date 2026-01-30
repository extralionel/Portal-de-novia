import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer";

    const variants = {
        primary: "bg-accent text-white hover:bg-sky-500 hover:shadow-lg hover:shadow-sky-500/30",
        secondary: "bg-secondary text-white hover:bg-slate-700 border border-slate-700 hover:border-slate-600",
        outline: "bg-transparent border border-accent text-accent hover:bg-accent/10",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
