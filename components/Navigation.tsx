import React from 'react';
import { AppSection } from '../types';
import { Home, Square, Box, Scale, BookOpen, Puzzle, BrainCircuit, Star } from 'lucide-react';

interface NavigationProps {
  currentSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentSection, onNavigate }) => {
  const navItems = [
    { id: AppSection.HOME, label: 'Beranda', icon: Home },
    { id: AppSection.LEARN_2D, label: 'Bangun Datar', icon: Square },
    { id: AppSection.LEARN_3D, label: 'Bangun Ruang', icon: Box },
    { id: AppSection.COMPARE, label: 'Perbedaan', icon: Scale },
    { id: AppSection.STORY, label: 'Cerita', icon: BookOpen },
    { id: AppSection.ACTIVITY, label: 'Bermain', icon: Puzzle },
    { id: AppSection.QUIZ, label: 'Kuis', icon: Star },
    { id: AppSection.TUTOR, label: 'Si Pintar', icon: BrainCircuit },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-secondary md:static md:border-none md:w-64 md:h-screen md:bg-white md:shadow-lg z-50">
      <div className="flex flex-row md:flex-col justify-around md:justify-start md:p-4 h-16 md:h-auto overflow-x-auto md:overflow-visible">
        <div className="hidden md:block mb-8 text-center">
          <h1 className="font-comic text-2xl font-bold text-primary">Geometri<br/>Ceria!</h1>
        </div>
        {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`
                  flex flex-col md:flex-row items-center md:p-3 rounded-xl transition-all duration-200
                  min-w-[60px] md:min-w-full justify-center md:justify-start md:mb-2
                  ${isActive 
                    ? 'text-primary md:bg-blue-50 font-bold scale-110 md:scale-100' 
                    : 'text-gray-400 hover:text-secondary'
                  }
                `}
              >
                <Icon size={24} className={isActive ? "fill-current" : ""} />
                <span className={`text-[10px] md:text-sm md:ml-3 mt-1 md:mt-0 ${isActive ? 'block' : 'hidden md:block'}`}>
                  {item.label}
                </span>
              </button>
            );
        })}
      </div>
    </nav>
  );
};

export default Navigation;