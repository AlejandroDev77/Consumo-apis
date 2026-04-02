import { useState, useEffect } from 'react';
import type { NasaImage } from '../types/types';
import { getImageOfTheDay, getImageByDate } from '../services/api';

export default function ApodToday() {
  const [image, setImage] = useState<NasaImage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    loadToday();
  }, []);

  const loadToday = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getImageOfTheDay();
      setImage(data);
      setSelectedDate(data.date);
    } catch (err) {
      setError('Error al cargar la imagen del día. Asegúrate de tener el Backend corriendo y la URL correcta.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = async (date: string) => {
    if (!date) return;
    setSelectedDate(date);
    try {
      setLoading(true);
      setError(null);
      const data = await getImageByDate(date);
      setImage(data);
    } catch (err) {
      setError('Error al cargar la imagen para esa fecha.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
        <p className="text-blue-400 font-medium animate-pulse text-lg">Viajando por el espacio...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-panel p-8 text-center border-red-900/50 max-w-2xl mx-auto">
        <div className="text-5xl mb-4">🛸</div>
        <p className="text-red-400 mb-6 font-semibold">{error}</p>
        <button 
          className="bg-red-600/20 hover:bg-red-600 hover:text-white text-red-500 font-bold py-2 px-6 rounded-lg transition-colors border border-red-600/50"
          onClick={loadToday}
        >
          Intentar Nuevamente
        </button>
      </div>
    );
  }

  if (!image) return null;

  return (
    <div className="w-full flex flex-col items-center animate-in fade-in duration-700">
      
      {/* Header APOD */}
      <div className="w-full max-w-5xl flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 px-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-100 flex items-center gap-3 drop-shadow-md">
          <span className="text-blue-500">🔭</span> Imagen Astronómica del Día
        </h2>
        
        <div className="glass-panel px-4 py-2 flex items-center space-x-3 text-sm focus-within:ring-2 focus-within:ring-blue-500/50 transition-all rounded-lg">
          <label htmlFor="date-picker" className="text-slate-400 cursor-pointer text-lg">📅</label>
          <input
            id="date-picker"
            type="date"
            value={selectedDate}
            max={new Date().toISOString().split('T')[0]}
            min="1995-06-16"
            onChange={(e) => handleDateChange(e.target.value)}
            className="bg-transparent text-slate-200 focus:outline-none cursor-pointer [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
          />
        </div>
      </div>

      {/* Hero Display */}
      <div className="glass-panel w-full max-w-5xl flex flex-col lg:flex-row overflow-hidden group">
        
        {/* Multimedia Area */}
        <div className="relative lg:w-[60%] w-full min-h-[40vh] bg-black flex items-center justify-center">
          {image.media_type === 'video' ? (
            <iframe
              src={image.url}
              title={image.title}
              className="w-full h-full aspect-video border-none"
              allowFullScreen
            />
          ) : (
            <>
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700 cursor-crosshair"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
              {image.hdurl && (
                <a
                  href={image.hdurl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white font-medium py-2 px-4 rounded-full text-sm shadow-xl transition-all hover:scale-105 flex items-center space-x-2"
                >
                  <span>🔍</span> <span>Ver en HD</span>
                </a>
              )}
            </>
          )}
        </div>

        {/* Content Details */}
        <div className="p-8 lg:w-[40%] flex flex-col items-start text-left relative z-10 bg-gradient-to-br from-space-800 to-space-900 border-l border-white/5">
          <div className="flex justify-between items-center w-full mb-4">
            <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-bold tracking-wider">
              {image.date}
            </span>
            <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-full text-xs font-bold tracking-wider">
              {image.media_type === 'video' ? '🎬 Vídeo' : '📷 Imagen'}
            </span>
          </div>
          
          <h3 className="text-3xl font-bold text-white leading-tight mb-2 drop-shadow-sm">
            {image.title}
          </h3>
          
          {image.copyright && (
            <p className="text-slate-400 text-sm italic mb-6">
              © {image.copyright}
            </p>
          )}
          
          <div className="text-slate-300 text-base leading-relaxed font-light scrollbar-hide overflow-y-auto max-h-[250px] pr-2">
            {image.explanation}
          </div>
        </div>
      </div>
    </div>
  );
}
