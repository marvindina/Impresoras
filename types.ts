import React from 'react';

export interface Product {
  id: string;
  model: string;
  type: 'B&W' | 'Color';
  tagline: string;
  specs: string[];
  price: string;
  image: string;
}

export interface Benefit {
  icon: React.ReactNode;
  title: string;
}

export interface Step {
  number: number;
  title: string;
  description: string;
}

export interface Testimonial {
  text: string;
  author: string;
}

export interface UTMParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
}