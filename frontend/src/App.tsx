import { useState } from "react";
import ApodToday from "./components/ApodToday";
import NasaGallery from "./components/NasaGallery";
import "./App.css";

type Tab = "apod" | "gallery";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("apod");

  return (
    <div className="min-h-screen text-slate-100 font-sans tracking-wide">
      {/* Header */}
      <header className="w-full pt-10 pb-6 mb-8 border-b border-space-700/50 bg-space-800/40 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-4xl filter drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]">
              🛸
            </span>
            <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300">
              EXPLORAR NASA
            </h1>
          </div>
          +
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Tab Navigation */}
        <nav className="flex justify-center space-x-2 md:space-x-6 mb-12">
          <button
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 shadow-lg ${
              activeTab === "apod"
                ? "bg-blue-600 text-white shadow-blue-500/25 scale-105"
                : "bg-space-800 text-slate-400 hover:bg-space-700 hover:text-slate-200"
            }`}
            onClick={() => setActiveTab("apod")}
          >
            <span className="text-xl">🔭</span>
            <span>Imagen del Día</span>
          </button>
          <button
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 shadow-lg ${
              activeTab === "gallery"
                ? "bg-purple-600 text-white shadow-purple-500/25 scale-105"
                : "bg-space-800 text-slate-400 hover:bg-space-700 hover:text-slate-200"
            }`}
            onClick={() => setActiveTab("gallery")}
          >
            <span className="text-xl">🪐</span>
            <span>Galería Aleatoria</span>
          </button>
        </nav>

        {/* Content */}
        <main className="w-full">
          {activeTab === "apod" && <ApodToday />}
          {activeTab === "gallery" && <NasaGallery />}
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center text-slate-500 text-sm border-t border-space-700/30">
        <p>
          🚀 Proyecto Práctica · Clean Architecture · Spring Boot + React +
          TailwindCSS
        </p>
      </footer>
    </div>
  );
}

export default App;
