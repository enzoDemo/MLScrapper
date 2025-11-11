
import React from 'react';
import { ProductData } from '../types';
import ImageGallery from './ImageGallery';
import TechSpecs from './TechSpecs';
import { StarIcon } from './Icons';

interface ProductDisplayProps {
  product: ProductData;
}

const ProductDisplay: React.FC<ProductDisplayProps> = ({ product }) => {
  
  const formatCurrency = (value: number, symbol: string) => {
    return `${symbol} ${value.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      <div className="lg:col-span-2">
        <ImageGallery images={product.images} />
      </div>

      <div className="lg:col-span-3">
        <div className="border-b border-slate-200 pb-4 mb-4">
            <p className="text-sm text-slate-500">{product.subtitle}</p>
            <h1 className="text-2xl font-bold text-slate-800 mt-1">{product.title}</h1>
            <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-800 text-xs mt-1 block">Ver en Mercado Libre ↗</a>
        </div>

        {product.rating.count > 0 && (
            <div className="flex items-center space-x-2 text-sm text-slate-600 mb-4">
                <div className="flex items-center">
                    <span className="font-bold text-lg text-slate-700 mr-1">{product.rating.average.toFixed(1)}</span>
                    {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} filled={i < Math.round(product.rating.average)} />
                    ))}
                </div>
                <span>({product.rating.count} opiniones)</span>
            </div>
        )}
        
        <div className="mb-6">
            {product.price.originalValue && product.price.discount && (
                 <div className="flex items-center space-x-3">
                    <s className="text-slate-400 text-lg">{formatCurrency(product.price.originalValue, product.price.currencySymbol)}</s>
                    <span className="text-green-600 font-bold text-lg">{product.price.discount}% OFF</span>
                 </div>
            )}
            <p className="text-4xl font-light text-slate-800 mt-1">
                {formatCurrency(product.price.value, product.price.currencySymbol)}
            </p>
        </div>

        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b pb-2 mb-3">Descripción</h3>
                <p className="text-slate-600 whitespace-pre-wrap leading-relaxed text-sm">{product.description}</p>
            </div>
            
            {product.technicalSpecs.length > 0 && (
                <TechSpecs specs={product.technicalSpecs} />
            )}
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
