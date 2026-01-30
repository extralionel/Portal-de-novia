import React, { useState, useRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import emailjs from '@emailjs/browser';
import { Send, HeartCrack, FileHeart, Clock, ChevronDown, Sparkles } from 'lucide-react';
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from '../config';
import SuccessModal from './SuccessModal';
import EmailTemplate from './EmailTemplate';

const ComplaintDashboard = ({ user, onLogout }) => {
    const form = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [ticketNumber, setTicketNumber] = useState(null);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        incident_type: '',
        urgency: 'Regular',
        incident_report: ''
    });

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const incidentTypes = [
        { label: "Defecación en el suelo/pavimento publico", emoji: "🙉" },
        { label: "Desastre doméstico y desorden", emoji: "🌪️" },
        { label: "Chistes Malos", emoji: "🤡" },
        { label: "Olvido de Fecha Importante", emoji: "💔" },
        { label: "Chillar jugando", emoji: "🎮" },
        { label: "Robo o delito grave", emoji: "🥶" },
        { label: "No lava los platos, guarro", emoji: "🍽️" },
        { label: "Solo quejarse por quejar", emoji: "😤" }
    ];

    const generateTicketNumber = () => Math.floor(1000 + Math.random() * 9000);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        const newTicket = generateTicketNumber();
        const date = new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

        // Generate HTML email content
        const emailHtml = renderToStaticMarkup(
            <EmailTemplate
                ticketNumber={newTicket}
                incidentType={formData.incident_type}
                urgency={formData.urgency}
                message={formData.incident_report}
                userName={user?.name || "La Novia"}
                date={date}
            />
        );

        const templateParams = {
            html_message: emailHtml, // Send the full HTML string
            to_name: "Atención al Novio", // Keep strictly required fields if needed by template
        };

        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
            .then((result) => {
                setTicketNumber(newTicket);
                setShowSuccess(true);
                setFormData({
                    incident_type: '',
                    urgency: 'Regular',
                    incident_report: ''
                });
            }, (error) => {
                console.log(error);
                setError("El buzón de quejas está lleno de amor (y errores). Intenta de nuevo.");
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    return (
        <div className="min-h-screen bg-pink-50 text-slate-800 pb-20 relative">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md border-b border-pink-100 sticky top-0 z-30 shadow-sm">
                <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></div>
                        <span className="text-sm font-medium text-pink-500 tracking-wide uppercase">Estado de Amor: Estable</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-slate-700 hidden sm:block">
                            Hola, {user?.name || 'Princesa'}
                        </span>
                        {user?.picture && (
                            <img src={user.picture} alt="Profile" className="w-8 h-8 rounded-full border-2 border-pink-200" />
                        )}
                        <button onClick={onLogout} className="text-xs text-pink-400 hover:text-pink-600 underline">
                            Salir
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-2xl mx-auto px-4 py-10">
                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-bold text-slate-800 mb-2 drop-shadow-sm flex items-center justify-center gap-2">
                        Reporte de Berrinche <HeartCrack className="text-pink-500" />
                    </h1>
                    <p className="text-slate-500 text-lg">Házmelo saber (con cariño). 🤕</p>
                </div>

                <div className="glass-panel rounded-3xl overflow-hidden animate-fade-in-up">
                    <div className="h-2 bg-gradient-to-r from-pink-400 to-rose-400"></div>

                    <form ref={form} onSubmit={sendEmail} className="p-8 space-y-8">

                        {/* Incident Type */}
                        <div className="space-y-3">
                            <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
                                <Sparkles size={16} className="text-yellow-400" />
                                ¿Qué hizo esta vez?
                            </label>
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    type="button"
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className={`w-full text-left appearance-none bg-pink-50/50 border text-slate-700 text-sm rounded-2xl focus:ring-pink-300 focus:border-pink-400 block p-4 pr-10 transition-colors cursor-pointer outline-none flex items-center gap-2
                                        ${isDropdownOpen ? 'border-pink-400 ring-2 ring-pink-100' : 'border-pink-200 hover:bg-pink-50'}
                                    `}
                                >
                                    {formData.incident_type ? (
                                        <>
                                            <span className="text-xl">{incidentTypes.find(t => t.label === formData.incident_type)?.emoji}</span>
                                            <span className="font-medium">{formData.incident_type}</span>
                                        </>
                                    ) : (
                                        <span className="text-slate-400">Selecciona el crimen...</span>
                                    )}
                                </button>

                                <ChevronDown
                                    className={`absolute right-4 top-1/2 transform -translate-y-1/2 text-pink-300 pointer-events-none transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}
                                    size={20}
                                />

                                {/* Dropdown Menu */}
                                {isDropdownOpen && (
                                    <div className="absolute z-50 w-full mt-2 bg-white/90 backdrop-blur-xl border border-pink-100 rounded-2xl shadow-xl max-h-60 overflow-y-auto animate-fade-in-up origin-top">
                                        <div className="p-2 space-y-1">
                                            {incidentTypes.map((type) => (
                                                <div
                                                    key={type.label}
                                                    onClick={() => {
                                                        handleChange({ target: { name: 'incident_type', value: type.label } });
                                                        setIsDropdownOpen(false);
                                                    }}
                                                    className={`
                                                        w-full p-3 rounded-xl flex items-center gap-3 cursor-pointer transition-all
                                                        ${formData.incident_type === type.label
                                                            ? 'bg-pink-100 text-pink-700 border border-pink-200'
                                                            : 'hover:bg-pink-50 text-slate-600 border border-transparent'}
                                                    `}
                                                >
                                                    <span className="text-2xl">{type.emoji}</span>
                                                    <span className="font-medium">{type.label}</span>
                                                    {formData.incident_type === type.label && (
                                                        <Sparkles size={16} className="ml-auto text-pink-500" />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Urgency Level */}
                        <div className="space-y-3">
                            <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
                                <Clock size={16} className="text-rose-400" />
                                Nivel de Drama
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {['Poquito', 'Regular', '¡Ayuda!', '¡S.O.S!'].map((level) => (
                                    <label key={level} className={`
                                        cursor-pointer border-2 rounded-xl p-3 text-center text-sm font-bold transition-all transform hover:scale-105
                                        ${formData.urgency === level
                                            ? 'bg-pink-100 border-pink-400 text-pink-600 shadow-sm'
                                            : 'bg-white border-pink-100 text-slate-400 hover:border-pink-200'}
                                    `}>
                                        <input
                                            type="radio"
                                            name="urgency"
                                            value={level}
                                            checked={formData.urgency === level}
                                            onChange={handleChange}
                                            className="sr-only"
                                        />
                                        {level}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Incident Report */}
                        <div className="space-y-3">
                            <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
                                <FileHeart size={16} className="text-pink-500" />
                                Cuéntamelo todo
                            </label>
                            <textarea
                                name="incident_report"
                                required
                                rows="5"
                                value={formData.incident_report}
                                onChange={handleChange}
                                placeholder="Escribe aquí tu carta de reclamación. Se aceptan exageraciones..."
                                className="block p-4 w-full text-sm text-slate-700 bg-pink-50/50 rounded-2xl border border-pink-200 focus:ring-pink-300 focus:border-pink-400 hover:bg-pink-50 transition-colors resize-none placeholder-pink-300 outline-none"
                            ></textarea>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-50 text-red-500 text-sm p-3 rounded-xl flex items-center gap-2 border border-red-100">
                                <HeartCrack size={16} />
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full flex justify-center items-center gap-2 btn-primary font-bold rounded-2xl text-lg px-5 py-4 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Enviando Queja...
                                </>
                            ) : (
                                <>
                                    <Send size={20} />
                                    Enviar al Buzón
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </main>

            {/* Footer */}
            <footer className="text-center text-pink-300 text-xs py-10">
                <p>&copy; {new Date().getFullYear()} Departamento de Atención a la Novia.</p>
                <p className="mt-1">"Te escucho... a veces."</p>
            </footer>

            <SuccessModal
                isOpen={showSuccess}
                onClose={() => setShowSuccess(false)}
                ticketNumber={ticketNumber}
            />
        </div>
    );
};

export default ComplaintDashboard;
