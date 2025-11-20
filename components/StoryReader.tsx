import React, { useState } from 'react';
import { STORY_PAGES } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StoryReader: React.FC = () => {
  const [pageIndex, setPageIndex] = useState(0);

  const nextPage = () => {
    if (pageIndex < STORY_PAGES.length - 1) setPageIndex(pageIndex + 1);
  };

  const prevPage = () => {
    if (pageIndex > 0) setPageIndex(pageIndex - 1);
  };

  // Placeholder Illustrations (using simple shapes/emojis as visuals)
  const renderVisual = (placeholder: string) => {
      if (placeholder.includes('bola')) {
          return (
              <div className="flex items-center justify-center h-48 bg-blue-50 rounded-xl overflow-hidden relative">
                  <motion.div 
                    className="w-20 h-20 rounded-full bg-orange-500 shadow-lg"
                    animate={{ x: [0, 100, 0], rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  {placeholder.includes('kubus') && (
                      <div className="w-20 h-20 bg-green-500 ml-8 border-4 border-green-700"></div>
                  )}
              </div>
          );
      }
      if (placeholder.includes('kubus_stack')) {
           return (
              <div className="flex flex-col items-center justify-end h-48 bg-blue-50 rounded-xl pb-4">
                  <div className="w-12 h-12 bg-green-500 border-2 border-green-700 mb-1"></div>
                  <div className="flex gap-1">
                    <div className="w-12 h-12 bg-green-500 border-2 border-green-700"></div>
                    <div className="w-12 h-12 bg-green-500 border-2 border-green-700"></div>
                  </div>
              </div>
          );
      }
      return (
          <div className="flex items-center justify-center h-48 bg-blue-50 rounded-xl">
              <span className="text-6xl">🌟</span>
          </div>
      );
  };

  return (
    <div className="max-w-3xl mx-auto p-4 h-full flex flex-col">
      <h2 className="text-center font-comic text-3xl text-primary mb-6">Si Bola dan Si Kubus</h2>
      
      <div className="flex-grow flex items-center justify-center">
          <div className="bg-white w-full rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col relative overflow-hidden border-4 border-accent">
             <AnimatePresence mode="wait">
                <motion.div
                    key={pageIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col h-full"
                >
                    <div className="mb-6">
                        {renderVisual(STORY_PAGES[pageIndex].imagePlaceholder)}
                    </div>
                    <p className="text-lg md:text-2xl font-medium text-gray-700 leading-relaxed text-center">
                        {STORY_PAGES[pageIndex].text}
                    </p>
                </motion.div>
             </AnimatePresence>
             
             <div className="absolute bottom-4 left-0 right-0 flex justify-between px-8">
                 <button 
                    onClick={prevPage} 
                    disabled={pageIndex === 0}
                    className={`p-3 rounded-full ${pageIndex === 0 ? 'text-gray-300' : 'bg-secondary text-white shadow-md hover:bg-teal-500'}`}
                 >
                     <ChevronLeft size={24} />
                 </button>
                 <span className="font-bold text-gray-400 self-center">{pageIndex + 1} / {STORY_PAGES.length}</span>
                 <button 
                    onClick={nextPage} 
                    disabled={pageIndex === STORY_PAGES.length - 1}
                    className={`p-3 rounded-full ${pageIndex === STORY_PAGES.length - 1 ? 'text-gray-300' : 'bg-secondary text-white shadow-md hover:bg-teal-500'}`}
                 >
                     <ChevronRight size={24} />
                 </button>
             </div>
          </div>
      </div>
    </div>
  );
};

export default StoryReader;