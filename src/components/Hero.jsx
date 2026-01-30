import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from './ui/Button';

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10 animate-pulse delay-700" />

            <div className="container mx-auto px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-sm text-sky-400 mb-6 backdrop-blur-sm"
                    >
                        <Sparkles size={16} />
                        <span>Premium Shopify Solutions</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-br from-white via-slate-200 to-slate-400 bg-clip-text text-transparent leading-tight">
                        Supercharge Your <br />
                        <span className="text-sky-500">Shopify Store</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Boost sales, improve customer experience, and streamline operations with our suite of powerful Shopify apps.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <Button
                            onClick={() => document.getElementById('apps').scrollIntoView()}
                            className="w-full md:w-auto justify-center text-lg px-8 py-4"
                        >
                            Explore Apps <ArrowRight size={20} />
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => document.getElementById('contact').scrollIntoView()}
                            className="w-full md:w-auto justify-center text-lg px-8 py-4"
                        >
                            Contact Us
                        </Button>
                    </div>
                </motion.div>

                {/* Floating Elements Animation */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute top-1/2 left-10 hidden lg:block"
                >
                    <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-slate-700 backdrop-blur-md flex items-center justify-center rotate-12 animate-float">
                        <span className="text-2xl">🚀</span>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="absolute top-1/3 right-10 hidden lg:block"
                >
                    <div className="w-20 h-20 rounded-2xl bg-slate-800/50 border border-slate-700 backdrop-blur-md flex items-center justify-center -rotate-6 animate-float-delayed">
                        <span className="text-3xl">💹</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
