


import { useState, useEffect } from 'react';
import { PIGMENTOS_BASE } from './data/pigments';
import { getDailyColor } from './utils/dailyColor';

function App(){
  const [mode, setMode] = useState('daily'); // 'daily' | 'free'
  const [dailyColor, setDailyColor] = useState('#ff0000');
  const [customColor, setCustomColor] = useState('#34d399'); // Default free color

  useEffect(() => {
    setDailyColor(getDailyColor());
  }, []);
  return (
    <main className="min-h-screen bg-stone-50 p-6 flex flex-col md:flex-row gap-8 ">
      {/*Sección izquierda*/}
      <section className="flex-1 flex flex-col items-center justify-center bg-white rounded-3xl shadow-sm border border-stone-200 p-10">
        <div className="flex gap-4 mb-6">
          <button 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${mode === 'daily' ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'}`}
            onClick={() => setMode('daily')}
          >
            Desafío del Día
          </button>
          <button 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${mode === 'free' ? 'bg-stone-800 text-white' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'}`}
            onClick={() => setMode('free')}
          >
            Modo Libre
          </button>
        </div>

        <h2 className="text-stone-400 uppercase tracking-widest text-sm mb-4">
          {mode === 'daily' ? 'Color objetivo:' : 'Elegí un color:'}
        </h2>
        
        <div className="relative">
          <div 
            className="w-64 h-64 rounded-full shadow-inner border-4 border-white transition-colors duration-500"
            style={{ backgroundColor: mode === 'daily' ? dailyColor : customColor }}
          /> 
          {mode === 'free' && (
            <input 
              type="color" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              value={customColor}
              onChange={(e) => setCustomColor(e.target.value)}
              title="Elegir color"
            />
          )}
        </div>
        {/* Ese div será el que cambie de color */}
      </section>

      {/*Sección derecha*/}
      <section className="w-full md:w-96 space-y-6">
        <h1 className="text-3xl font-serif text-stone-800">Pigmenta</h1>
        <p className="text-stone-500 italic">Mezclador de pigmentos profesional.</p>
      </section>

      {/*Acá pondré los pocillos con los colores*/}
      <section className="grid grid-cols-3 gap-6">
        <div className="grid grid-cols-3 gap-4">
          {PIGMENTOS_BASE.map(pigmento => (
            <div key={pigmento.id} className="flex flex-col items-center gap-2">
              <button 
                className="w-16 h-16 rounded-full shadow-md border-2 border-white transition-transform hover:scale-110"
                style={{ backgroundColor: pigmento.hex }}
                title={pigmento.name}
              />
              <span className="text-xs font-medium text-stone-600">{pigmento.name}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
export default App;