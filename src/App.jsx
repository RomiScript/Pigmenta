


import { PIGMENTOS_BASE } from './data/pigments';

function App(){
  return (
    <main className="min-h-screen bg-stone-50 p-6 flex flex-col md:flex-row gap-8 ">
      {/*Sección izquierda*/}
      <section className="flex-1 flex flex-col items-center justify-center bg-white rounded-3xl shadow-sm border border-stone-200 p-10">
        <h2 className="text-stone-400 uppercase tracking-widest text-sm mb-4">
          Color objetivo:
        </h2>
        <div className="w-64 h-64 rounded-full shadow-inner border-4 border-white bg-red-500" /> 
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