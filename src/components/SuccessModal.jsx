import React from 'react';
import { Heart, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SuccessModal = ({ isOpen, onClose, ticketNumber }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-pink-900/40 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center overflow-hidden border-4 border-pink-100"
                    >
                        {/* Confetti effect background image could go here */}

                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-pink-300 hover:text-pink-500 transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="flex justify-center mb-6">
                            <div className="bg-pink-100 p-4 rounded-full animate-bounce">
                                <Heart className="w-12 h-12 text-pink-500 fill-pink-500" />
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-slate-800 mb-2">
                            ¡Queja Recibida! 💌
                        </h2>

                        <div className="bg-pink-50 rounded-2xl p-6 mb-8 border border-pink-100">
                            <p className="text-slate-600 text-lg leading-relaxed font-medium">
                                Tu reporte #{ticketNumber} ha sido enviado al Departamento de Atención al Novio.
                                <br /><br />
                                <span className="text-pink-500 text-sm">Se revisará pronto (entre partidas del juego).</span>
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full btn-primary font-bold py-4 px-6 rounded-2xl text-lg flex items-center justify-center gap-2"
                        >
                            Entendido, mi amor
                        </button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default SuccessModal;
