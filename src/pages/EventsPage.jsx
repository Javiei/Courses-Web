
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import EventCard from '@/components/EventCard';
import PageBanner from '@/components/PageBanner';
import { Search, Filter, CalendarOff } from 'lucide-react';
import { mockEvents } from '@/data/mockEvents';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('all');

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setEvents(mockEvents);
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterDate === 'all') return matchesSearch;
    
    const eventDate = new Date(event.date);
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    const nextMonth = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

    if (filterDate === 'week') return matchesSearch && eventDate <= nextWeek && eventDate >= today;
    if (filterDate === 'month') return matchesSearch && eventDate <= nextMonth && eventDate >= today;
    if (filterDate === 'past') return matchesSearch && eventDate < today;
    
    return matchesSearch;
  });

  const scrollToEvents = () => {
    document.getElementById('events-list').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Eventos y Webinars - Netcom Academy</title>
        <meta name="description" content="Únete a nuestros eventos educativos y aprende de expertos en la industria tecnológica. Webinars, talleres y conferencias." />
      </Helmet>

      <PageBanner 
        title="Eventos y Webinars"
        subtitle="Únete a nuestros eventos educativos exclusivos y aprende directamente de expertos líderes en la industria tecnológica."
        backgroundImage="https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        cta={{ label: "Ver calendario", onClick: scrollToEvents }}
        height="h-[350px] md:h-[450px]"
      />

      <div id="events-list" className="min-h-screen bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-[1200px]">
          
          {/* Controls */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0B3D91] transition-colors" size={20} />
              <input
                type="text"
                placeholder="Buscar por título o tema..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] transition-all text-sm font-medium"
              />
            </div>
            
            <div className="relative w-full md:w-auto">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={18} />
              <select
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full md:w-56 pl-10 pr-10 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B3D91]/20 focus:border-[#0B3D91] cursor-pointer text-sm font-semibold text-gray-700 appearance-none hover:bg-gray-50 transition-colors"
              >
                <option value="all">Todos los eventos</option>
                <option value="week">Próxima semana</option>
                <option value="month">Próximo mes</option>
                <option value="past">Eventos pasados</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none border-l border-gray-200 pl-2">
                 <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="w-12 h-12 border-4 border-[#0B3D91]/30 border-t-[#0B3D91] rounded-full animate-spin mb-4"></div>
              <p className="text-gray-500 font-medium">Cargando eventos...</p>
            </div>
          ) : filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event, index) => (
                <EventCard key={event.id} event={event} delay={index * 0.1} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                <CalendarOff size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No se encontraron eventos</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                No hay eventos que coincidan con tu búsqueda "{searchTerm}" o el filtro seleccionado.
              </p>
              <button 
                onClick={() => {setSearchTerm(''); setFilterDate('all');}}
                className="mt-6 text-[#0B3D91] font-semibold hover:underline"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default EventsPage;
