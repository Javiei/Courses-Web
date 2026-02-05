
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import PageBanner from '@/components/PageBanner';
import LearningPathCard from '@/components/LearningPathCard';
import { learningPathsData } from '@/data/learningPathsData';

const LearningPathsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const filteredPaths = learningPathsData.filter(path => {
    const matchesSearch = path.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         path.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || path.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const handleScrollToGrid = () => {
    document.getElementById('paths-grid').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Rutas de Aprendizaje - Netcom Academy</title>
        <meta name="description" content="Rutas de aprendizaje estructuradas para dominar tecnologías web, backend y ciencia de datos." />
      </Helmet>

      <PageBanner 
        title="Rutas de Aprendizaje"
        subtitle="Caminos estructurados y guiados por expertos para dominar nuevas tecnologías desde cero hasta nivel profesional."
        cta={{ label: "Comenzar una ruta", onClick: handleScrollToGrid }}
        backgroundImage="https://images.unsplash.com/photo-1624388611710-bdf95023d1c2"
      />

      <section id="paths-grid" className="py-16 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4">
          
          {/* Filters */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-10 -mt-24 relative z-20 mx-4 md:mx-0">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Buscar rutas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent transition-all"
                />
              </div>
              
              <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                {['all', 'Principiante', 'Intermedio', 'Avanzado'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      selectedLevel === level
                        ? 'bg-[#0B3D91] text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {level === 'all' ? 'Todos los niveles' : level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Grid */}
          {filteredPaths.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredPaths.map((path, index) => (
                <LearningPathCard key={path.id} path={path} delay={index * 0.1} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500 mb-4">No encontramos rutas que coincidan con tu búsqueda.</p>
              <button 
                onClick={() => {setSearchTerm(''); setSelectedLevel('all');}}
                className="text-[#0B3D91] font-bold hover:underline"
              >
                Ver todas las rutas
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default LearningPathsPage;
