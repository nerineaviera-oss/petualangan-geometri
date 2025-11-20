import React, { useState } from 'react';
import { Trash2, Plus, RefreshCw } from 'lucide-react';

interface CanvasItem {
  id: number;
  type: 'square' | 'triangle' | 'circle';
  x: number;
  y: number;
  color: string;
}

const ShapeBuilder: React.FC = () => {
  const [items, setItems] = useState<CanvasItem[]>([]);

  const addShape = (type: CanvasItem['type']) => {
    const newItem: CanvasItem = {
      id: Date.now(),
      type,
      x: Math.random() * 200 + 50, // Random pos
      y: Math.random() * 200 + 50,
      color: ['bg-red-500', 'bg-blue-500', 'bg-yellow-500', 'bg-green-500', 'bg-purple-500'][Math.floor(Math.random() * 5)]
    };
    setItems([...items, newItem]);
  };

  const clearCanvas = () => setItems([]);

  return (
    <div className="flex flex-col h-full p-4 max-w-4xl mx-auto">
      <div className="bg-white p-4 rounded-2xl shadow-sm mb-4 text-center">
        <h2 className="text-xl font-bold text-primary mb-2">Susun Bentuk Baru!</h2>
        <p className="text-gray-600">Klik tombol di bawah untuk menambahkan bentuk, lalu bayangkan mereka menjadi sebuah gambar!</p>
      </div>

      <div className="flex-grow bg-white rounded-2xl shadow-inner border-4 border-dashed border-gray-300 relative overflow-hidden min-h-[400px]">
          {items.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-gray-300 pointer-events-none">
                  <span className="text-4xl opacity-20 font-bold">Area Kreasi</span>
              </div>
          )}
          {items.map((item) => (
              <div
                key={item.id}
                className="absolute transition-all duration-300 hover:scale-110 cursor-move"
                style={{ left: item.x, top: item.y }}
              >
                 {item.type === 'square' && <div className={`w-16 h-16 ${item.color} shadow-md`}></div>}
                 {item.type === 'circle' && <div className={`w-16 h-16 rounded-full ${item.color} shadow-md`}></div>}
                 {item.type === 'triangle' && (
                     <div className="w-0 h-0 border-l-[32px] border-r-[32px] border-b-[64px] border-l-transparent border-r-transparent border-b-yellow-400 drop-shadow-md"></div>
                 )}
              </div>
          ))}
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-4 bg-white p-4 rounded-2xl shadow-lg">
          <button onClick={() => addShape('square')} className="flex items-center px-4 py-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 font-bold">
             <Plus size={16} className="mr-1" /> Persegi
          </button>
          <button onClick={() => addShape('triangle')} className="flex items-center px-4 py-2 bg-yellow-100 text-yellow-600 rounded-full hover:bg-yellow-200 font-bold">
             <Plus size={16} className="mr-1" /> Segitiga
          </button>
          <button onClick={() => addShape('circle')} className="flex items-center px-4 py-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 font-bold">
             <Plus size={16} className="mr-1" /> Lingkaran
          </button>
          <div className="w-px h-8 bg-gray-300 mx-2"></div>
          <button onClick={clearCanvas} className="flex items-center px-4 py-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 font-bold">
             <Trash2 size={16} className="mr-1" /> Hapus Semua
          </button>
      </div>
    </div>
  );
};

export default ShapeBuilder;