import React, { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import { PRODUCTS, WEBHOOK_MAIN_FORM } from '../constants';
import { UTMParams } from '../types';

interface ContactFormProps {
  selectedModel?: string;
  utms: UTMParams;
  onSuccess: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ selectedModel, utms, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    model: '',
    printerType: 'Blanco y Negro',
    volume: 'menos-600',
    timeline: 'inmediato'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (selectedModel) {
      const product = PRODUCTS.find(p => p.model === selectedModel);
      setFormData(prev => ({
        ...prev,
        model: selectedModel,
        printerType: product?.type === 'Color' ? 'Color' : 'Blanco y Negro'
      }));
    }
  }, [selectedModel]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
        ...formData,
        ...utms,
        timestamp: new Date().toISOString(),
        source: 'Landing Page Main Form'
    };

    try {
        await fetch(WEBHOOK_MAIN_FORM, {
            method: 'POST',
            body: JSON.stringify(payload),
            headers: { 'Content-Type': 'application/json' },
            mode: 'no-cors' // Webhook triggers opaque response often
        });
        // Always redirect regardless of cors response type
        onSuccess();
    } catch (error) {
        console.error("Submission error", error);
        // Fallback success behavior
        onSuccess();
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-brand-dark py-8 px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Solicita tu cotización sin compromiso</h2>
            <p className="text-gray-300">Completa el formulario y te responderemos hoy mismo.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-semibold text-brand-dark">Nombre completo</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-brand-border focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                  placeholder="Tu nombre"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-semibold text-brand-dark">Teléfono / WhatsApp</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-brand-border focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                  placeholder="55 1234 5678"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-brand-dark">Correo electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-brand-border focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                  placeholder="tu@empresa.com"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="company" className="block text-sm font-semibold text-brand-dark">Empresa</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  required
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-brand-border focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                  placeholder="Nombre de tu negocio"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-gray-100">
                <p className="font-bold text-brand-dark text-lg">Detalles del requerimiento</p>
                
                <div className="space-y-2">
                    <label htmlFor="model" className="block text-sm font-semibold text-gray-600">Modelo de interés (Opcional)</label>
                    <select
                        id="model"
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border outline-none transition-all bg-white ${formData.model ? 'border-brand-green ring-2 ring-brand-green/10 bg-brand-light font-medium' : 'border-brand-border focus:border-brand-green focus:ring-2 focus:ring-brand-green/20'}`}
                    >
                        <option value="">Aún no estoy seguro / Requiero asesoría</option>
                        {PRODUCTS.map(product => (
                            <option key={product.id} value={product.model}>{product.model}</option>
                        ))}
                        <option value="Otro">Otro modelo específico</option>
                    </select>
                </div>

                <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-600">¿Qué tipo de impresora necesitas?</label>
                    <div className="flex flex-wrap gap-4">
                        {['Blanco y Negro', 'Color', 'Ambas'].map((opt) => (
                            <label key={opt} className="flex items-center gap-2 cursor-pointer">
                                <input 
                                    type="radio" 
                                    name="printerType" 
                                    value={opt}
                                    checked={formData.printerType === opt}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-brand-green focus:ring-brand-green border-gray-300"
                                />
                                <span className="text-gray-700">{opt}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="volume" className="block text-sm font-semibold text-gray-600">Volumen mensual estimado</label>
                        <select
                            id="volume"
                            name="volume"
                            value={formData.volume}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-brand-border focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all bg-white"
                        >
                            <option value="menos-600">Menos de 600 impresiones</option>
                            <option value="600-3000">600 a 3,000 impresiones</option>
                            <option value="mas-3000">Más de 3,000 impresiones</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="timeline" className="block text-sm font-semibold text-gray-600">¿Cuándo necesitas el equipo?</label>
                        <select
                            id="timeline"
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-brand-border focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all bg-white"
                        >
                            <option value="inmediato">De inmediato</option>
                            <option value="semana">Esta semana</option>
                            <option value="mes">Este mes</option>
                        </select>
                    </div>
                </div>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-brand-green text-white font-bold text-lg py-4 rounded-lg hover:bg-brand-hover transition-colors shadow-lg flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Enviando...' : (
                  <>
                    <Send size={20} />
                    Enviar solicitud
                  </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};