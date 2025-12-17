import React from 'react';
import { PRODUCTS } from '../constants';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

interface ProductGalleryProps {
  onSelectModel: (model: string) => void;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ onSelectModel }) => {
  return (
    <section id="equipos" className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">
            Equipos Disponibles
          </h2>
          <p className="text-xl text-brand-text">
            Tecnología <span className="text-brand-ricoh font-bold">Ricoh</span> de última generación para tu oficina
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-brand-border flex flex-col"
            >
              {/* Image Area */}
              <div className="h-64 bg-gray-50 p-6 flex items-center justify-center relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.model} 
                  className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-brand-dark shadow-sm uppercase tracking-wide">
                  {product.type === 'B&W' ? 'Blanco y Negro' : 'Color'}
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-brand-dark mb-2">
                  <span className="text-brand-ricoh">RICOH</span> {product.model.replace('RICOH ', '')}
                </h3>
                <p className="text-brand-text text-sm mb-6 h-10">{product.tagline}</p>
                
                <div className="space-y-3 mb-8 flex-1">
                  {product.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-1 bg-brand-light p-0.5 rounded-full">
                        <Check size={14} className="text-brand-green" strokeWidth={3} />
                      </div>
                      <span className="text-gray-600 text-sm font-medium">{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <div className="bg-brand-light/50 p-2 rounded mb-4 text-xs font-semibold text-brand-green flex items-center gap-2">
                    <ShieldCheck size={14} className="flex-shrink-0" />
                    <span>Con insumos y soporte incluidos<br/>Cero inversión inicial</span>
                  </div>

                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-sm text-gray-500">Precio desde:</span>
                    <span className="text-2xl font-extrabold text-brand-green">{product.price}</span>
                    <span className="text-sm text-gray-500">/mes</span>
                  </div>
                  
                  <button 
                    onClick={() => onSelectModel(product.model)}
                    className="w-full bg-brand-green text-white py-3 rounded-lg font-bold hover:bg-brand-hover transition-colors flex items-center justify-center gap-2 group-hover:gap-3"
                  >
                    Cotizar {product.model.replace('RICOH ', '')}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};