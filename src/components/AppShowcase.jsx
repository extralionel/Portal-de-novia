import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Zap, TrendingUp, ExternalLink } from 'lucide-react';
import Button from './ui/Button';

const apps = [
    {
        id: 1,
        title: "Sales Booster Pro",
        description: "Increase your average order value with intelligent product recommendations and upsells.",
        icon: <TrendingUp size={32} className="text-emerald-400" />,
        color: "bg-emerald-500/10",
        rating: 4.9,
        reviews: 120,
    },
    {
        id: 2,
        title: "Speed Optimizer",
        description: "Automatically optimize images and lazy load content to make your store lightning fast.",
        icon: <Zap size={32} className="text-amber-400" />,
        color: "bg-amber-500/10",
        rating: 4.8,
        reviews: 85,
    },
    {
        id: 3,
        title: "Smart Cart Drawer",
        description: "A beautiful, customizable cart drawer that reduces abandonment and encourages more purchases.",
        icon: <ShoppingBag size={32} className="text-purple-400" />,
        color: "bg-purple-500/10",
        rating: 5.0,
        reviews: 42,
    }
];

const AppCard = ({ app, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-3xl hover:border-slate-600 transition-colors group relative overflow-hidden"
        >
            <div className={`absolute top-0 right-0 p-32 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity opacity-20 group-hover:opacity-40 ${app.color}`}></div>

            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${app.color}`}>
                {app.icon}
            </div>

            <h3 className="text-2xl font-bold mb-3">{app.title}</h3>
            <p className="text-slate-400 mb-6 leading-relaxed">{app.description}</p>

            <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-1 bg-slate-900/50 px-3 py-1 rounded-full text-sm font-medium">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span>{app.rating}</span>
                </div>
                <span className="text-slate-500 text-sm">({app.reviews} reviews)</span>
            </div>

            <Button variant="outline" className="w-full justify-center group-hover:bg-accent group-hover:text-white group-hover:border-accent">
                View on App Store <ExternalLink size={16} />
            </Button>
        </motion.div>
    );
};

const AppShowcase = () => {
    return (
        <section id="apps" className="py-24 bg-secondary/30">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Built for Growth</h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Discover powerful tools designed to help you scale your Shopify business.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {apps.map((app, index) => (
                        <AppCard key={app.id} app={app} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AppShowcase;
