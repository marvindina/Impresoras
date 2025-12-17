import React from 'react';
import { BENEFITS, STEPS } from '../constants';
import { Check, Search, ArrowRight, ShieldCheck, Clock, Settings } from 'lucide-react';

interface HeroProps {
  onCotizarClick: () => void;
  onOpenWhatsApp: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCotizarClick, onOpenWhatsApp }) => {
  return (
    <section className="relative pt-20 pb-24 md:pt-32 md:pb-40 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://tienda.ricoh-americalatina.com/media/wysiwyg/Nueva_L_nea_de_Impresoras_a_Color_Ricoh_eficiencia_y_Sostenibilidad_para_tu_Negocio_blog_1_.jpg" 
          alt="Impresora Ricoh Profesional" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/80 md:bg-white/70 backdrop-blur-[2px]"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-brand-dark tracking-tight mb-8 leading-[1.1]">
              ¿Tu impresora falla justo <br className="hidden md:block"/> cuando más la necesitas?
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-brand-text max-w-3xl mx-auto mb-12 font-medium">
              Rentamos equipos multifuncionales <span className="font-bold text-brand-dark"><span className="text-brand-ricoh">RICOH</span> desde $1,200/mes</span>. Insumos y soporte técnico incluidos.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
              <button 
                onClick={onCotizarClick}
                className="w-full sm:w-auto px-10 py-5 bg-brand-green text-white rounded-xl font-bold text-xl hover:bg-brand-hover transition-all shadow-xl shadow-green-500/20 transform hover:scale-105 active:scale-95"
              >
                Cotizar mi renta ahora
              </button>
              
              <button 
                onClick={onOpenWhatsApp}
                className="w-full sm:w-auto px-10 py-5 border-2 border-brand-green text-brand-green rounded-xl font-bold text-xl hover:bg-brand-green hover:text-white transition-all text-center bg-white/50 flex items-center justify-center gap-3"
              >
                Hablar por WhatsApp
              </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export const ServiceShowcase: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <img 
                src="https://www.excelcopiers.com.ar/wp-content/uploads/2019/02/servicio-tecnico-fotocopiadora.jpg" 
                alt="Soporte Técnico Ricoh SIAPRO" 
                className="rounded-3xl shadow-2xl w-full object-cover aspect-video lg:aspect-square"
              />
              <div className="absolute -bottom-6 -right-6 bg-brand-green text-white p-6 rounded-2xl shadow-xl hidden md:block">
                <p className="text-4xl font-black">24h</p>
                <p className="text-sm font-bold uppercase tracking-widest">Respuesta Técnica</p>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-8">
            <h2 className="text-3xl md:text-4xl font-black text-brand-dark leading-tight">
              Soporte Especializado
            </h2>
            <p className="text-lg text-brand-text leading-relaxed">
              No solo te rentamos una máquina, te entregamos continuidad operativa. Nuestros técnicos certificados en <span className="text-brand-ricoh font-semibold">Ricoh</span> aseguran que tu flujo de trabajo nunca se detenga.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-brand-light p-3 rounded-xl text-brand-green"><Settings size={24} /></div>
                <div>
                  <h4 className="font-bold text-brand-dark">Mantenimiento Preventivo</h4>
                  <p className="text-brand-text text-sm">Programamos visitas periódicas para evitar fallos antes de que ocurran.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-light p-3 rounded-xl text-brand-green"><Clock size={24} /></div>
                <div>
                  <h4 className="font-bold text-brand-dark">Atención Urgente</h4>
                  <p className="text-brand-text text-sm">Si algo falla, nuestro equipo responde el mismo día.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-light p-3 rounded-xl text-brand-green"><ShieldCheck size={24} /></div>
                <div>
                  <h4 className="font-bold text-brand-dark">Piezas Originales</h4>
                  <p className="text-brand-text text-sm">Solo utilizamos refacciones <span className="text-brand-ricoh font-semibold">Ricoh</span> auténticas para mayor durabilidad.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const NotFoundModelSection: React.FC<{ onCotizarOtro: () => void }> = ({ onCotizarOtro }) => {
  return (
    <section className="bg-brand-light/40 py-20 border-t border-brand-border">
      <div className="container mx-auto px-6 lg:px-16 text-center">
        <div className="bg-white p-8 md:p-16 rounded-[2rem] shadow-xl border border-brand-green/10 max-w-5xl mx-auto">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-light rounded-full text-brand-green mb-8">
            <Search className="w-10 h-10" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-4 tracking-tight">🔍 ¿No encontraste el modelo ideal?</h2>
          <h3 className="text-2xl font-bold text-brand-green mb-6">Podemos cotizar cualquier equipo <span className="text-brand-ricoh">Ricoh</span> bajo pedido.</h3>
          <p className="text-xl text-brand-text mb-10 max-w-3xl mx-auto leading-relaxed">
            Si tu empresa requiere alta producción, gran formato o funciones avanzadas de marketing, conseguimos el equipo y diseñamos un plan de renta a tu medida.
          </p>
          <button 
            onClick={onCotizarOtro}
            className="bg-brand-dark text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-gray-800 transition-all shadow-xl flex items-center justify-center gap-3 mx-auto transform hover:-translate-y-1"
          >
            Cotizar un modelo específico <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export const TrustSection: React.FC = () => {
  return (
    <section className="bg-gray-50 py-20 border-y border-gray-100">
      <div className="container mx-auto px-6 lg:px-16 text-center">
        <h2 className="text-3xl font-black text-brand-dark mb-6">
          Distribuidor Autorizado <span className="text-brand-ricoh">RICOH</span>
        </h2>
        <p className="text-xl text-brand-text max-w-3xl mx-auto mb-12">
          Con <span className="font-bold text-brand-dark">SIAPRO</span> obtienes soporte certificado y equipos originales en todo Chihuahua.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
          {[
            'Equipos auténticos',
            'Soporte Certificado',
            'Insumos Originales',
            'Garantía Total'
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center gap-4">
              <div className="bg-brand-light p-2 rounded-full text-brand-green"><Check size={24} strokeWidth={3}/></div>
              <span className="font-bold text-brand-dark">{item}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <img 
            src="https://assets.rbl.ms/32963373/origin.png" 
            alt="Ricoh Certified Partner" 
            className="h-20 md:h-24 object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export const WhyUs: React.FC = () => {
  return (
    <section id="beneficios" className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-brand-dark mb-6">
            ¿Por qué rentar con SIAPRO?
          </h2>
          <div className="w-24 h-2 bg-brand-green mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {BENEFITS.map((benefit, index) => (
            <div key={index} className="group flex flex-col items-center text-center p-8 rounded-[2.5rem] bg-gray-50 hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-brand-green/10">
              <div className="w-20 h-20 bg-white group-hover:bg-brand-light rounded-2xl flex items-center justify-center mb-8 shadow-sm transition-colors">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-black text-brand-dark mb-2 tracking-tight">{benefit.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HowItWorks: React.FC = () => {
  return (
    <section id="proceso" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Proceso de Instalación
          </h2>
          <p className="text-gray-400 text-lg">Tu empresa imprimiendo en tiempo récord</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {STEPS.map((step, index) => (
            <div key={index} className="relative bg-white/5 p-10 rounded-3xl border border-white/10 h-full backdrop-blur-sm group hover:bg-white/10 transition-colors">
              <div className="text-8xl font-black text-brand-green/10 absolute -top-4 -right-2 select-none">
                0{step.number}
              </div>
              <h3 className="text-2xl font-black text-brand-green mb-6 mt-4 relative z-10">{step.title}</h3>
              <p className="text-gray-300 text-lg leading-relaxed relative z-10">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};