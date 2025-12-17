import React from 'react';
import { Menu, Phone, MessageCircle, MapPin, Facebook, Linkedin, Instagram, X } from 'lucide-react';

interface LayoutProps {
  onOpenWhatsApp: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<LayoutProps> = ({ onOpenWhatsApp, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40 transition-all duration-300">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo (Left) */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
             <img src="https://impresiones.siapromx.com/assets/logo.png" alt="SIAPRO Logo" className="h-10 md:h-12 w-auto object-contain" />
          </div>

          {/* Desktop Nav (Center/Right aligned correctly) */}
          <div className="hidden lg:flex items-center flex-1 justify-end gap-12">
            <nav className="flex items-center gap-10">
                <button onClick={() => handleNavClick('equipos')} className="text-brand-text hover:text-brand-green font-semibold transition-colors text-[15px] uppercase tracking-wide">Equipos</button>
                <button onClick={() => handleNavClick('beneficios')} className="text-brand-text hover:text-brand-green font-semibold transition-colors text-[15px] uppercase tracking-wide">Beneficios</button>
                <button onClick={() => handleNavClick('proceso')} className="text-brand-text hover:text-brand-green font-semibold transition-colors text-[15px] uppercase tracking-wide">Proceso</button>
                <button onClick={() => handleNavClick('contacto')} className="text-brand-text hover:text-brand-green font-semibold transition-colors text-[15px] uppercase tracking-wide">Contacto</button>
            </nav>

            <div className="h-8 w-px bg-gray-200"></div>

            <button 
              onClick={onOpenWhatsApp}
              className="bg-brand-green text-white px-7 py-3.5 rounded-full font-bold hover:bg-brand-hover transition-all flex items-center gap-2 whitespace-nowrap shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              COTIZAR AHORA
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-brand-dark hover:text-brand-green p-2 focus:outline-none transition-colors"
            >
              {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full z-50 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="px-6 pt-4 pb-8 space-y-2">
            <button onClick={() => handleNavClick('equipos')} className="block w-full text-left px-4 py-4 text-brand-dark hover:bg-brand-light hover:text-brand-green rounded-xl font-bold text-lg border-b border-gray-50">Equipos</button>
            <button onClick={() => handleNavClick('beneficios')} className="block w-full text-left px-4 py-4 text-brand-dark hover:bg-brand-light hover:text-brand-green rounded-xl font-bold text-lg border-b border-gray-50">Beneficios</button>
            <button onClick={() => handleNavClick('proceso')} className="block w-full text-left px-4 py-4 text-brand-dark hover:bg-brand-light hover:text-brand-green rounded-xl font-bold text-lg border-b border-gray-50">Cómo funciona</button>
            <button onClick={() => handleNavClick('contacto')} className="block w-full text-left px-4 py-4 text-brand-dark hover:bg-brand-light hover:text-brand-green rounded-xl font-bold text-lg">Contacto</button>
            
            <div className="pt-4">
              <button 
                onClick={onOpenWhatsApp}
                className="w-full bg-brand-green text-white py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-6 h-6" />
                Cotizar por WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC<{ onOpenWhatsApp: () => void }> = ({ onOpenWhatsApp }) => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-28 md:pb-16">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
             <div className="bg-white w-fit p-3 rounded-xl shadow-inner">
                 <img src="https://impresiones.siapromx.com/assets/logo.png" alt="SIAPRO Logo" className="h-10 w-auto" />
             </div>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Soluciones inteligentes de impresión y digitalización para empresas que buscan eficiencia y ahorro. Distribuidor autorizado <span className="text-brand-ricoh">Ricoh</span>.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white relative inline-block">
              Contacto
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-brand-green rounded-full"></span>
            </h3>
            <ul className="space-y-4 pt-2">
              <li className="flex items-center gap-4 text-gray-300 hover:text-brand-green transition-colors group">
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-brand-green/20">
                  <Phone size={20} className="text-brand-green" />
                </div>
                <span className="font-medium text-lg">656 123 4567</span>
              </li>
              <li className="flex items-center gap-4 text-gray-300 hover:text-brand-green transition-colors group">
                <div className="bg-gray-800 p-2 rounded-lg group-hover:bg-brand-green/20">
                  <MessageCircle size={20} className="text-brand-green" />
                </div>
                <button onClick={onOpenWhatsApp} className="hover:underline text-left font-medium text-lg">WhatsApp Directo</button>
              </li>
              <li className="flex items-start gap-4 text-gray-300 group">
                <div className="bg-gray-800 p-2 rounded-lg mt-1">
                  <MapPin size={20} className="text-brand-green" />
                </div>
                <span className="font-medium">Ciudad Juárez, Chihuahua</span>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white relative inline-block">
              Síguenos
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-brand-green rounded-full"></span>
            </h3>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="bg-gray-800 p-3 rounded-xl hover:bg-brand-green hover:text-white transition-all transform hover:-translate-y-1">
                <Facebook size={24} />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-xl hover:bg-brand-green hover:text-white transition-all transform hover:-translate-y-1">
                <Instagram size={24} />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-xl hover:bg-brand-green hover:text-white transition-all transform hover:-translate-y-1">
                <Linkedin size={24} />
              </a>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-800">
               <p className="text-xs text-gray-500 font-medium uppercase tracking-widest mb-2">Certificación</p>
               <img 
                src="https://assets.rbl.ms/32963373/origin.png" 
                alt="Ricoh Certified" 
                className="h-10 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer"
              />
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-16 pt-8 text-center">
          <p className="text-gray-500 text-sm font-medium">&copy; {new Date().getFullYear()} SIAPRO - Distribuidor Autorizado <span className="text-brand-ricoh">RICOH</span>. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export const StickyCTA: React.FC<{ onOpenWhatsApp: () => void }> = ({ onOpenWhatsApp }) => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-8px_30px_rgb(0,0,0,0.12)] z-40 px-4 py-4 md:py-5">
      <div className="container mx-auto px-4 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="hidden sm:block">
          <p className="font-extrabold text-brand-dark text-lg leading-tight uppercase tracking-tight">Renta de impresoras <span className="text-brand-ricoh">RICOH</span></p>
          <p className="text-brand-green font-bold flex items-center gap-2">
            <span className="text-sm bg-brand-light px-2 py-0.5 rounded text-brand-green uppercase">Oferta</span>
            Desde $1,200/mes con todo incluido
          </p>
        </div>
        <button 
          onClick={onOpenWhatsApp}
          className="w-full sm:w-auto bg-brand-green text-white px-10 py-4 rounded-2xl font-black uppercase tracking-wider hover:bg-brand-hover transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-green-500/20 transform hover:scale-[1.02] active:scale-95"
        >
          <MessageCircle size={24} strokeWidth={2.5} />
          Cotizar por WhatsApp
        </button>
      </div>
    </div>
  );
};