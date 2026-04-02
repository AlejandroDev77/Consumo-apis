import { useState, useCallback } from 'react';
import type { NasaImage } from '../types/types';
import { getRandomImages } from '../services/api';

export default function NasaGallery() {
  const [images, setImages] = useState<NasaImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<NasaImage | null>(null);
  const [count, setCount] = useState(9);

  const loadImages = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getRandomImages(count);
      setImages(data);
    } catch (err) {
      setError('Error al cargar las imágenes aleatorias.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [count]);

  return (
    <div className="w-full flex justify-center animate-in fade-in duration-700">
      <div className="w-full max-w-7xl">
        
        {/* Header Options */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 glass-panel py-5 px-8">
          <h2 className="text-2xl font-bold flex items-center space-x-3 text-purple-200">
            <span className="text-3xl">🪐</span> 
            <span>Exploración Aleatoria</span>
          </h2>
          
          <div className="flex items-center space-x-4 bg-space-900/50 p-2 rounded-xl border border-white/5">
            <div className="flex items-center space-x-3 px-4">
              <label htmlFor="count" className="text-slate-400 font-medium text-sm">Cantidad:</label>
              <select
                id="count"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="bg-transparent text-white font-bold cursor-pointer focus:outline-none appearance-none pr-2"
              >
                <option value={6} className="text-black">6</option>
                <option value={9} className="text-black">9</option>
                <option value={12} className="text-black">12</option>
                <option value={15} className="text-black">15</option>
                <option value={30} className="text-black">30</option>
              </select>
            </div>
            
            <button 
              className={`bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2 px-6 rounded-lg shadow-lg hover:shadow-purple-500/50 transition-all ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-0.5'}`} 
              onClick={loadImages} 
              disabled={loading}
            >
              {loading ? '⏳ Viajando...' : '🎲 Cargar Destinos'}
            </button>
          </div>
        </div>

        {/* States */}
        {error && (
          <div className="glass-panel border-red-500/50 p-6 text-center text-red-400 mb-8 max-w-lg mx-auto flex flex-col items-center">
            <span className="text-3xl mb-2">⚠️</span>
            <p className="mb-4">{error}</p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow transition-colors" onClick={loadImages}>Reintentar</button>
          </div>
        )}

        {images.length === 0 && !loading && !error && (
          <div className="flex flex-col items-center justify-center p-16 glass-panel border-dashed border-2 border-slate-700 max-w-2xl mx-auto rounded-3xl">
            <div className="text-6xl mb-6 animate-bounce">🚀</div>
            <h3 className="text-2xl font-bold text-white mb-2">Comienza la exploración</h3>
            <p className="text-slate-400 mb-8 text-center max-w-md">Presiona el botón para descubrir rincones aleatorios y hermosos de nuestro universo gracias a la API de la NASA.</p>
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 px-10 rounded-xl shadow-2xl transition-transform hover:scale-105" onClick={loadImages}>
              🎲 Lanzar Expedición
            </button>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 ml:grid-cols-3 xl:grid-cols-3 gap-6">
            {[...Array(count)].map((_, i) => (
              <div key={i} className="glass-panel aspect-square flex flex-col items-center justify-center space-y-4 animate-pulse">
                 <div className="text-gray-500/30 text-6xl">🛸</div>
              </div>
            ))}
          </div>
        )}

        {/* Grid Gallery */}
        {!loading && images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((img, index) => (
              <div
                key={`${img.date}-${index}`}
                className="group relative glass-panel overflow-hidden transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer flex flex-col h-[400px]"
                onClick={() => setSelectedImage(img)}
              >
                {/* Image Section */}
                <div className="relative w-full h-full overflow-hidden">
                  {img.media_type === 'video' ? (
                    <div className="w-full h-full bg-black flex items-center justify-center">
                       <img
                          src={img.thumbnail_url || `https://img.youtube.com/vi/${img.url.split('/').pop()?.split('?')[0]}/hqdefault.jpg`}
                          alt={img.title}
                          className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop';
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="bg-black/60 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center border border-white/20 group-hover:bg-purple-600/60 transition-colors">
                              <span className="text-2xl ml-1 text-white">▶</span>
                           </div>
                        </div>
                    </div>
                  ) : (
                    <img
                      src={img.url}
                      alt={img.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop';
                      }}
                    />
                  )}
                  {/* Gradients and badgets inside image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-space-900 via-space-900/40 to-transparent opacity-80 transition-opacity duration-300"></div>
                  
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                     {img.media_type === 'video' && <span className="bg-purple-600/80 backdrop-blur border border-purple-400 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">🎬 Video</span>}
                  </div>
                  
                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col text-left">
                     <span className="text-blue-300 font-bold text-sm tracking-widest mb-1">{img.date}</span>
                     <h4 className="text-xl font-bold text-white leading-tight line-clamp-2 drop-shadow-md">{img.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 z-[100] bg-space-900/90 backdrop-blur-xl flex items-center justify-center p-4 lg:p-10 animate-in fade-in zoom-in-95 duration-200"
            onClick={() => setSelectedImage(null)}
          >
            <div 
              className="bg-space-800 border border-space-700 shadow-2xl rounded-2xl overflow-hidden max-w-6xl w-full max-h-[90vh] flex flex-col lg:flex-row relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors backdrop-blur"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>

              <div className="lg:w-[65%] bg-black flex items-center justify-center min-h-[40vh] lg:min-h-0">
                {selectedImage.media_type === 'video' ? (
                  <iframe
                    src={selectedImage.url}
                    title={selectedImage.title}
                    className="w-full h-full aspect-video border-none"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={selectedImage.hdurl || selectedImage.url}
                    alt={selectedImage.title}
                    className="w-full max-h-[85vh] object-contain"
                  />
                )}
              </div>

              <div className="lg:w-[35%] p-8 overflow-y-auto max-h-[50vh] lg:max-h-full flex flex-col">
                <div className="flex gap-2 mb-4">
                  <span className="text-xs font-bold text-blue-300 bg-blue-900/40 px-3 py-1 rounded-full border border-blue-500/20">{selectedImage.date}</span>
                  <span className="text-xs font-bold text-purple-300 bg-purple-900/40 px-3 py-1 rounded-full border border-purple-500/20">
                    {selectedImage.media_type === 'video' ? 'Video' : 'Imagen'}
                  </span>
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-2 leading-tight">{selectedImage.title}</h3>
                
                {selectedImage.copyright && (
                  <p className="text-slate-400 italic text-sm mb-6 pb-4 border-b border-white/10">© {selectedImage.copyright}</p>
                )}
                
                <div className="text-slate-300 leading-relaxed font-light mb-8">
                  {selectedImage.explanation}
                </div>
                
                {selectedImage.hdurl && selectedImage.media_type === 'image' && (
                  <a
                    href={selectedImage.hdurl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto bg-space-700 hover:bg-space-600 text-white text-center font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 border border-white/5"
                  >
                    <span>🔍</span> Ver Original (Full HD)
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
