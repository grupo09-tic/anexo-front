import React from 'react';

declare const __APP_VERSION__: string;

export const HeaderLogo = () => (
  <div className="flex items-center hidden md:flex text-gray-900 dark:text-white font-medium">
    <img 
      src={'/logos/anexo_tecnologia_logo.png'} 
      alt="Anexo Tecnologia" 
      className="h-16 w-auto object-contain" 
    />
    AnexoTecnologia
    <span className="text-[10px] text-gray-500 dark:text-gray-400 font-normal tracking-wider ml-2 pt-1">
        {typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.0.0'}
    </span>
  </div>
);