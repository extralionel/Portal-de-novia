import React from 'react';
import { Heart } from 'lucide-react';

const Login = ({ onSuccess }) => {
    const [email, setEmail] = React.useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email.trim()) {
            onSuccess({ email, name: email.split('@')[0], picture: null });
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-red-50 to-rose-100 p-4 relative overflow-hidden">
            {/* Floating Background Hearts */}
            <div className="absolute top-20 left-20 text-pink-300 opacity-50 floating">
                <Heart size={48} fill="currentColor" />
            </div>
            <div className="absolute bottom-20 right-20 text-rose-300 opacity-50 floating-delayed">
                <Heart size={64} fill="currentColor" />
            </div>

            <div className="glass-panel rounded-3xl p-8 max-w-sm w-full text-center relative z-10 mx-4">
                <div className="flex justify-center mb-6">
                    <div className="bg-pink-100 p-4 rounded-full shadow-inner animate-bounce-slow">
                        <Heart className="w-12 h-12 text-pink-500" fill="currentColor" />
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-slate-800 mb-2">
                    Portal de Love ❤️
                </h1>

                <p className="text-slate-500 mb-8 text-lg">
                    ¿Alguien se portó mal? <br />
                    <span className="text-sm">Ingresa para reportar una falta de cariño.</span>
                </p>

                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
                    <input
                        type="email"
                        placeholder="Tu correo bonito"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-6 py-4 rounded-full border-2 border-pink-100 focus:border-pink-400 focus:ring-4 focus:ring-pink-200 outline-none transition-all bg-white/80 text-center placeholder-pink-300 text-pink-600"
                    />
                    <button
                        type="submit"
                        className="w-full btn-primary font-bold py-4 rounded-full text-lg flex items-center justify-center gap-2"
                    >
                        Entrar al Corazón
                        <Heart size={20} fill="white" />
                    </button>
                </form>

                <p className="mt-8 text-xs text-pink-400 font-medium">
                    Acceso exclusivo para la novia más bonita.
                </p>
            </div>
        </div>
    );
};

export default Login;
