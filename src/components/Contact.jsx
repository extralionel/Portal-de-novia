import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MessageSquare, User } from 'lucide-react';
import Button from './ui/Button';

const InputField = ({ icon, ...props }) => (
    <div className="relative mb-6 group">
        <div className="absolute left-4 top-4 text-slate-400 group-focus-within:text-accent transition-colors">
            {icon}
        </div>
        <input
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-slate-200 outline-none focus:border-accent transition-colors placeholder:text-slate-500"
            {...props}
        />
    </div>
);

const TextArea = ({ icon, ...props }) => (
    <div className="relative mb-6 group">
        <div className="absolute left-4 top-4 text-slate-400 group-focus-within:text-accent transition-colors">
            {icon}
        </div>
        <textarea
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-slate-200 outline-none focus:border-accent transition-colors placeholder:text-slate-500 min-h-[150px] resize-y"
            {...props}
        />
    </div>
);

const Contact = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle submission logic
        console.log('Form submitted:', formState);
        alert('Thanks for contacting us!');
        setFormState({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2" />

            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h2>
                        <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                            Have a question about our apps or need a custom solution? We're here to help you grow your store.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-slate-300">
                                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-accent">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Email Us</p>
                                    <p className="font-medium">support@devstudio.com</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-secondary/50 backdrop-blur-md p-8 rounded-3xl border border-slate-700 shadow-xl"
                        onSubmit={handleSubmit}
                    >
                        <h3 className="text-2xl font-bold mb-6">Send a Message</h3>

                        <InputField
                            icon={<User size={20} />}
                            type="text"
                            placeholder="Your Name"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        />
                        <InputField
                            icon={<Mail size={20} />}
                            type="email"
                            placeholder="Your Email"
                            required
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        />
                        <TextArea
                            icon={<MessageSquare size={20} />}
                            placeholder="How can we help?"
                            required
                            value={formState.message}
                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        />

                        <Button type="submit" className="w-full justify-center">
                            Send Message <Send size={18} />
                        </Button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
