
import React, { useState } from 'react';
import { ProductImage } from '../types';

interface ImageGalleryProps {
  images: ProductImage[];
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(images[0]?.url || '');

  if (!images || images.length === 0) {
    return <div className="aspect-square bg-slate-200 rounded-lg flex items-center justify-center text-slate-500">No hay imágenes</div>;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="aspect-square w-full bg-white border border-slate-200 rounded-lg flex items-center justify-center overflow-hidden shadow-sm">
        <img 
          src={selectedImage} 
          alt="Vista principal del producto" 
          className="w-full h-full object-contain transition-transform duration-300 ease-in-out hover:scale-105"
        />
      </div>
      <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
        {images.map((image) => (
          <button
            key={image.id}
            onClick={() => setSelectedImage(image.url)}
            className={`aspect-square w-full rounded-md overflow-hidden border-2 transition-all duration-200 ${
              selectedImage === image.url
                ? 'border-sky-500 ring-2 ring-sky-300'
                : 'border-slate-200 hover:border-sky-400'
            }`}
          >
            <img 
              src={image.thumbnailUrl} 
              alt={`Thumbnail del producto ${image.id}`} 
              className="w-full h-full object-cover" 
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
