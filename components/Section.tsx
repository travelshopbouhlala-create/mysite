import React from 'react';
import { SectionData } from '../types';
import { BookOpen, Mic, Info, Star, Link as LinkIcon, ExternalLink } from 'lucide-react';

interface Props {
  data: SectionData;
  bgColor?: string;
}

export const Section: React.FC<Props> = ({ data, bgColor = 'bg-white' }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'book': return <BookOpen className="w-6 h-6" />;
      case 'mic': return <Mic className="w-6 h-6" />;
      case 'info': return <Info className="w-6 h-6" />;
      case 'star': return <Star className="w-6 h-6" />;
      default: return <LinkIcon className="w-6 h-6" />;
    }
  };

  return (
    <section id={data.id} className={`py-16 ${bgColor}`}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-islamic-dark font-serif mb-4 relative inline-block">
            {data.title}
            <span className="block h-1 w-1/2 bg-islamic-gold mx-auto mt-2 rounded-full"></span>
          </h2>
          {data.description && (
            <p className="text-gray-600 max-w-2xl mx-auto">{data.description}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item) => (
            <a 
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-2 h-full bg-islamic-cream group-hover:bg-islamic-gold transition-colors"></div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-islamic-primary/10 rounded-xl flex items-center justify-center text-islamic-primary group-hover:bg-islamic-primary group-hover:text-white transition-colors">
                  {getIcon(item.icon)}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-800 mb-1 group-hover:text-islamic-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-islamic-gold" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};