
import { ProductData, ProductImage, TechSpecGroup } from '../types';

export const parseProductData = (htmlString: string): Promise<ProductData> => {
  return new Promise((resolve, reject) => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlString, 'text/html');
      
      const scriptTag = doc.getElementById('__PRELOADED_STATE__');
      if (!scriptTag || !scriptTag.textContent) {
        throw new Error('No se pudo encontrar el script con el estado pre-cargado (__PRELOADED_STATE__). Asegúrate de copiar el código fuente completo de la página.');
      }
      
      const preloadedState = JSON.parse(scriptTag.textContent);
      const components = preloadedState?.pageState?.initialState?.components;
      
      if (!components) {
        throw new Error('La estructura del JSON pre-cargado no es la esperada. No se encontró `pageState.initialState.components`.');
      }

      const pictureConfig = components.picture_config;
      const gallery = components.gallery;
      
      const images: ProductImage[] = gallery.pictures.map((pic: any) => ({
        id: pic.id,
        url: pictureConfig.template.replace('{id}', pic.id).replace('{sanitizedTitle}', ''),
        thumbnailUrl: pictureConfig.template_thumbnail.replace('{id}', pic.id).replace('{sanitizedTitle}', ''),
      }));

      const techSpecsComponent = components.highlighted_specs_attrs?.components.find(
        (c: any) => c.id === 'technical_specifications'
      );
      
      const technicalSpecs: TechSpecGroup[] = techSpecsComponent?.specs?.map((group: any) => ({
        title: group.title,
        attributes: group.attributes.map((attr: any) => ({ id: attr.id, text: attr.text })),
      })) || [];

      const priceInfo = components.price.price;
      const price = {
        value: priceInfo.value,
        originalValue: priceInfo.original_value,
        currencySymbol: priceInfo.currency_symbol,
        discount: components.price.discount_label?.value,
      };

      const ratingInfo = components.header.reviews;
      const rating = {
        average: ratingInfo?.rating || 0,
        count: ratingInfo?.amount || 0,
      };

      const productData: ProductData = {
        title: components.header.title,
        subtitle: components.header.subtitle,
        price,
        images,
        description: components.description.content.replace(/<br\s*\/?>/gi, '\n'),
        technicalSpecs,
        seller: components.seller_experiment?.title_value || 'No disponible',
        rating,
        url: components.metadata.url_canonical,
      };

      resolve(productData);

    } catch (error) {
      console.error("Parsing failed:", error);
      if(error instanceof SyntaxError) {
          reject(new Error('El contenido pegado no parece ser un HTML válido. Por favor, verifica y vuelve a intentarlo.'));
      } else if (error instanceof Error) {
          reject(error);
      } else {
          reject(new Error('Un error desconocido ocurrió durante el parseo.'));
      }
    }
  });
};
