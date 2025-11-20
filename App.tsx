import React, { useState } from 'react';
import { AppSection, ShapeType } from './types';
import { SHAPES } from './constants';
import Navigation from './components/Navigation';
import ShapeCard from './components/ShapeCard';
import Quiz from './components/Quiz';
import StoryReader from './components/StoryReader';
import ShapeBuilder from './components/ShapeBuilder';
import GeminiTutor from './components/GeminiTutor';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.HOME);

  const renderContent = () => {
    switch (currentSection) {
      case AppSection.HOME:
        return (
          <div className="flex flex-col items-center justify-center text-center p-8 h-full">
             <motion.div 
               initial={{ y: -50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               className="mb-8"
             >
               <span className="inline-block px-4 py-2 rounded-full bg-yellow-200 text-yellow-800 font-bold mb-4 text-sm uppercase tracking-wide">Matematika Kelas 2 SD</span>
               <h1 className="font-comic text-5xl md:text-7xl font-bold text-primary mb-2">Petualangan</h1>
               <h2 className="font-comic text-4xl md:text-6xl font-bold text-secondary">Geometri</h2>
             </motion.div>
             
             <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              delay={0.5}
              className="text-xl text-gray-600 max-w-md mx-auto mb-12"
             >
               Ayo belajar Bangun Datar dan Bangun Ruang sambil bermain dan bercerita!
             </motion.p>

             <div className="grid grid-cols-2 gap-4 max-w-md w-full">
                <button onClick={() => setCurrentSection(AppSection.LEARN_2D)} className="p-6 bg-white rounded-2xl shadow-lg border-b-8 border-blue-100 hover:bg-blue-50 transition-all group">
                   <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">🟦</div>
                   <span className="font-bold text-gray-700">Bangun Datar</span>
                </button>
                <button onClick={() => setCurrentSection(AppSection.LEARN_3D)} className="p-6 bg-white rounded-2xl shadow-lg border-b-8 border-green-100 hover:bg-green-50 transition-all group">
                   <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">📦</div>
                   <span className="font-bold text-gray-700">Bangun Ruang</span>
                </button>
             </div>
          </div>
        );

      case AppSection.LEARN_2D:
        return (
          <div className="p-4 md:p-8">
            <h2 className="text-3xl font-comic text-blue-600 font-bold mb-2">Bangun Datar</h2>
            <p className="mb-8 text-gray-600">Benda gepeng di atas kertas. Cuma punya panjang dan lebar!</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SHAPES.filter(s => s.type === ShapeType.FLAT).map(shape => (
                <ShapeCard key={shape.id} shape={shape} />
              ))}
            </div>
          </div>
        );

      case AppSection.LEARN_3D:
        return (
          <div className="p-4 md:p-8">
             <h2 className="text-3xl font-comic text-green-600 font-bold mb-2">Bangun Ruang</h2>
             <p className="mb-8 text-gray-600">Benda nyata yang bisa dipegang. Punya ruang di dalamnya!</p>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SHAPES.filter(s => s.type === ShapeType.SOLID).map(shape => (
                <ShapeCard key={shape.id} shape={shape} />
              ))}
            </div>
          </div>
        );

      case AppSection.COMPARE:
        return (
          <div className="p-4 md:p-8 h-full flex flex-col">
            <h2 className="text-3xl font-comic text-purple-600 font-bold mb-6 text-center">Apa Bedanya?</h2>
            <div className="flex flex-col md:flex-row gap-8 flex-grow">
              <div className="flex-1 bg-blue-50 rounded-3xl p-6 border-2 border-blue-200">
                 <h3 className="text-xl font-bold text-blue-600 mb-4 text-center">2D (Bangun Datar)</h3>
                 <div className="flex justify-center mb-4">
                   <div className="w-24 h-24 bg-blue-400"></div>
                 </div>
                 <ul className="space-y-2 text-sm md:text-base text-gray-700">
                   <li>✅ Datar / Gepeng</li>
                   <li>✅ Hanya punya Panjang & Lebar</li>
                   <li>✅ Tidak punya isi/volume</li>
                   <li>❌ Tidak bisa dipegang seperti bola</li>
                 </ul>
              </div>
              <div className="flex-1 bg-green-50 rounded-3xl p-6 border-2 border-green-200">
                 <h3 className="text-xl font-bold text-green-600 mb-4 text-center">3D (Bangun Ruang)</h3>
                 <div className="flex justify-center mb-4">
                    {/* CSS Cube */}
                   <div className="w-16 h-16 relative preserve-3d animate-spin-slow transform-style-3d">
                      <div className="absolute inset-0 bg-green-400 opacity-80 translate-z-8 border border-green-600"></div>
                      <div className="absolute inset-0 bg-green-400 opacity-80 -translate-z-8 border border-green-600"></div>
                      <div className="absolute inset-0 bg-green-400 opacity-80 rotate-y-90 translate-z-8 border border-green-600"></div>
                      <div className="absolute inset-0 bg-green-400 opacity-80 rotate-y-90 -translate-z-8 border border-green-600"></div>
                      <div className="absolute inset-0 bg-green-400 opacity-80 rotate-x-90 translate-z-8 border border-green-600"></div>
                      <div className="absolute inset-0 bg-green-400 opacity-80 rotate-x-90 -translate-z-8 border border-green-600"></div>
                   </div>
                 </div>
                 <ul className="space-y-2 text-sm md:text-base text-gray-700">
                   <li>✅ Memiliki Ruang/Isi</li>
                   <li>✅ Punya Panjang, Lebar, & Tinggi</li>
                   <li>✅ Bisa diisi air atau udara</li>
                   <li>✅ Bisa dipegang dari segala arah</li>
                 </ul>
              </div>
            </div>
             <div className="mt-8 bg-yellow-50 p-4 rounded-xl border border-yellow-200 text-center">
                <p className="font-bold text-yellow-800">💡 Tips: Coba pegang buku (Balok) dan gambar persegi di kertas. Rasakan bedanya!</p>
             </div>
          </div>
        );

      case AppSection.STORY:
        return <StoryReader />;

      case AppSection.ACTIVITY:
        return <ShapeBuilder />;

      case AppSection.QUIZ:
        return <Quiz />;

      case AppSection.TUTOR:
        return (
            <div className="p-4 md:p-8">
                <div className="mb-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-comic font-bold text-secondary mb-2 flex items-center justify-center">
                        <Sparkles className="mr-2 text-yellow-400"/> Tanya Si Pintar
                    </h2>
                    <p className="text-gray-600">Bingung? Jangan malu bertanya sama robot pintarku!</p>
                </div>
                <GeminiTutor />
            </div>
        );

      default:
        return <div>Halaman tidak ditemukan</div>;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      <Navigation currentSection={currentSection} onNavigate={setCurrentSection} />
      <main className="flex-grow h-screen overflow-y-auto pb-20 md:pb-0 relative">
         {/* Background decoration */}
         <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10 opacity-30">
            <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
            <div className="absolute top-10 right-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
         </div>

         <div className="container mx-auto max-w-5xl h-full md:p-6">
           {renderContent()}
         </div>
      </main>
      
      {/* Add some global styles for 3D transforms that Tailwind misses out of box sometimes without plugins */}
      <style>{`
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .rotate-y-90 { transform: rotateY(90deg); }
        .rotate-x-90 { transform: rotateX(90deg); }
        .translate-z-8 { transform: translateZ(2rem); }
        .-translate-z-8 { transform: translateZ(-2rem); }
        .translate-z-12 { transform: translateZ(3rem); }
        
        @keyframes spin-slow {
          from { transform: rotateX(0) rotateY(0); }
          to { transform: rotateX(360deg) rotateY(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
        
        @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
            animation: blob 7s infinite;
        }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
};

export default App;