import React, { useState } from 'react';
import { ShapeData, ShapeType } from '../types';
import { motion } from 'framer-motion';
import { Maximize2, RotateCw } from 'lucide-react';

interface ShapeCardProps {
  shape: ShapeData;
}

const ShapeCard: React.FC<ShapeCardProps> = ({ shape }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // Simple visual representation based on ID
  const renderShapeVisual = () => {
    const commonClasses = "w-24 h-24 md:w-32 md:h-32 shadow-lg transition-transform duration-500 hover:scale-110";
    
    switch (shape.id) {
      case 'persegi':
        return <div className={`${commonClasses} bg-red-400 rounded-md border-4 border-red-600`} />;
      case 'segitiga':
        return (
          <div className={`${commonClasses} bg-transparent border-b-[100px] border-l-[60px] border-r-[60px] border-b-yellow-400 border-l-transparent border-r-transparent w-0 h-0 drop-shadow-lg`} />
        );
      case 'lingkaran':
        return <div className={`${commonClasses} bg-blue-400 rounded-full border-4 border-blue-600`} />;
      case 'kubus':
        return (
          <div className="relative w-24 h-24 md:w-32 md:h-32 preserve-3d animate-spin-slow">
             <div className="absolute inset-0 bg-green-400 opacity-90 border-2 border-green-600 translate-z-12"></div>
             <div className="absolute inset-0 bg-green-400 opacity-90 border-2 border-green-600 -translate-x-1/2 rotate-y-90"></div>
             <div className="absolute inset-0 bg-green-400 opacity-90 border-2 border-green-600 translate-x-1/2 rotate-y-90"></div>
          </div>
        );
      case 'balok':
        return <div className={`${commonClasses} bg-purple-400 rounded-sm w-32 h-20 border-4 border-purple-600`} />;
      case 'bola':
        return <div className={`${commonClasses} bg-gradient-to-br from-orange-300 to-orange-600 rounded-full`} />;
      case 'kerucut':
         return (
           <div className="w-0 h-0 border-l-[50px] border-r-[50px] border-b-[100px] border-l-transparent border-r-transparent border-b-pink-400 drop-shadow-xl rounded-[50%]"></div>
         );
      default:
        return <div className={`${commonClasses} bg-gray-400`} />;
    }
  };

  return (
    <div className="relative w-full h-80 perspective-1000 cursor-pointer group" onClick={handleFlip}>
      <motion.div
        className="w-full h-full relative preserve-3d transition-all duration-700"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-2xl shadow-xl border-b-8 border-gray-200 p-6 flex flex-col items-center justify-between">
          <h3 className={`font-comic text-2xl font-bold ${shape.type === ShapeType.FLAT ? 'text-blue-600' : 'text-green-600'}`}>
            {shape.name}
          </h3>
          
          <div className="flex-grow flex items-center justify-center my-4">
            {renderShapeVisual()}
          </div>

          <p className="text-center text-gray-600 text-sm">{shape.description}</p>
          
          <div className="mt-2 flex items-center text-xs text-gray-400">
            <RotateCw size={16} className="mr-1" /> Klik untuk melihat ciri-ciri
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-yellow-50 to-white rounded-2xl shadow-xl border-b-8 border-yellow-200 p-6 rotate-y-180 flex flex-col justify-center">
           <h4 className="font-bold text-lg text-yellow-600 mb-2 text-center">Ciri-ciri {shape.name}</h4>
           <ul className="space-y-2 mb-4">
             {shape.properties.map((prop, idx) => (
               <li key={idx} className="flex items-start text-sm text-gray-700">
                 <span className="mr-2 text-yellow-500">•</span> {prop}
               </li>
             ))}
           </ul>
           
           <div className="bg-white p-3 rounded-lg border border-gray-100">
             <h5 className="text-xs font-bold text-gray-400 uppercase mb-1">Contoh Benda:</h5>
             <div className="flex flex-wrap gap-2">
               {shape.examples.map((ex, idx) => (
                 <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                   {ex}
                 </span>
               ))}
             </div>
           </div>
           <div className="mt-auto flex items-center justify-center text-xs text-gray-400">
            <RotateCw size={16} className="mr-1" /> Klik untuk kembali
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ShapeCard;