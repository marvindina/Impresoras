import React from 'react';
import { Product, Benefit, Step } from './types';
import { 
  Printer, 
  Settings, 
  ShieldCheck, 
  Headphones, 
  DollarSign, 
  CheckCircle
} from 'lucide-react';

export const COMPANY_PHONE = "656 123 4567";
export const WHATSAPP_NUMBER = "5216561234567";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

// Webhooks
export const WEBHOOK_MAIN_FORM = "https://hooks.zapier.com/hooks/catch/23995305/ufmcyhg/";
export const WEBHOOK_WHATSAPP_FORM = "https://hooks.zapier.com/hooks/catch/23995305/ufmchy7/";

// Calendly
export const CALENDLY_URL = "https://calendly.com/siapromx/30min";

export const PRODUCTS: Product[] = [
  {
    id: 'im-430f',
    model: 'RICOH IM 430F',
    type: 'B&W',
    tagline: 'Perfecta para equipos pequeños con ritmo de trabajo continuo.',
    specs: [
      '45 ppm',
      'Escaneo rápido',
      'Panel táctil inteligente',
      'Bajo costo por impresión'
    ],
    price: '$1,200',
    image: 'https://www.ricoh-americalatina.com/media-library/im-430f-impresora-multifunci-u00f3n-en-blanco-y-negro-2.jpg?id=31809369&width=980'
  },
  {
    id: 'im-550f',
    model: 'RICOH IM 550F',
    type: 'B&W',
    tagline: 'Para oficinas que necesitan velocidad y confiabilidad.',
    specs: [
      '57 ppm',
      'Ciclo alto mensual',
      'Función de soporte remoto',
      'Menor gasto en insumos'
    ],
    price: '$1,200',
    image: 'https://www.ricoh-americalatina.com/media-library/im-550f-black-and-white-laser-multifunction-printer-2.jpg?id=31809652&width=980'
  },
  {
    id: 'im-c320f',
    model: 'RICOH IM C320F',
    type: 'Color',
    tagline: 'Calidad en color para áreas administrativas o marketing.',
    specs: [
      '32 ppm',
      'Color nítido',
      'Seguridad empresarial integrada',
      'Bajo costo por impresión a color'
    ],
    price: '$1,200',
    image: 'https://http2.mlstatic.com/D_NQ_NP_2X_984738-MLA100038500763_122025-F.webp'
  }
];

export const BENEFITS: Benefit[] = [
  {
    icon: <Headphones className="w-8 h-8 text-brand-green" />,
    title: 'Soporte técnico inmediato'
  },
  {
    icon: <Settings className="w-8 h-8 text-brand-green" />,
    title: 'Mantenimientos incluidos'
  },
  {
    icon: <Printer className="w-8 h-8 text-brand-green" />,
    title: 'Insumos siempre disponibles'
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-brand-green" />,
    title: 'Atención personalizada'
  },
  {
    icon: <DollarSign className="w-8 h-8 text-brand-green" />,
    title: 'Ahorras al no comprar equipo'
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-brand-green" />,
    title: 'Operación estable y segura'
  }
];

export const STEPS: Step[] = [
  {
    number: 1,
    title: 'Diagnóstico gratuito',
    description: 'Te ayudamos a elegir el equipo ideal según tu volumen y área de trabajo.'
  },
  {
    number: 2,
    title: 'Cotización personalizada',
    description: 'Precios claros, sin letras chiquitas. Renta desde $1,200/mes.'
  },
  {
    number: 3,
    title: 'Instalación y soporte',
    description: 'Instalamos y configuramos tu equipo. Tú solo imprimes.'
  }
];
