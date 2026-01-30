import React from 'react';
import { Twitter, Github, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-950 py-12 border-t border-slate-800">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent mb-4">
                            DevStudio
                        </h3>
                        <p className="text-slate-500">
                            Building the next generation of Shopify apps for modern merchants.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-slate-200">Products</h4>
                        <ul className="space-y-2 text-slate-400">
                            <li><a href="#" className="hover:text-accent transition-colors">Sales Booster</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Speed Optimizer</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Smart Cart</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-slate-200">Company</h4>
                        <ul className="space-y-2 text-slate-400">
                            <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Blog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-slate-200">Legal</h4>
                        <ul className="space-y-2 text-slate-400">
                            <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        &copy; {new Date().getFullYear()} DevStudio. All rights reserved.
                    </p>

                    <div className="flex gap-4">
                        <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                    </div>
                </div>

                <div className="mt-8 text-center text-slate-600 text-sm flex items-center justify-center gap-1">
                    Made with <Heart size={12} className="text-red-500 fill-red-500" /> by DevStudio
                </div>
            </div>
        </footer>
    );
};

export default Footer;
