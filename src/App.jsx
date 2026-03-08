import React, { useState, useEffect } from 'react';
import { Sprout, TreePine, Flame, Heart, Moon, Sun, Wind, BookOpen, Quote } from 'lucide-react';

const App = () => {
  const [growth, setGrowth] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeStanza, setActiveStanza] = useState(0);

  useEffect(() => {
    if (growth >= 100) setIsRevealed(true);
  }, [growth]);

  const tributeLines = [
    {
      text: "In the Wooburn chapel, where the symbols fade,",
      context: "A space for Wiccans, Catholics, and the unmade."
    },
    {
      text: "Mykyl sits in silence, grounding every fear,",
      context: "Communing with the ghost of Cassie, ever near."
    },
    {
      text: "We speak of Asherath, the Wife they tried to hide,",
      context: "The Mother Goddess walking at the Creator's side."
    },
    {
      text: "They cut down every 'grove' and called her 'sacred pole',",
      context: "Attempting to erase the feminine of the soul."
    },
    {
      text: "But the pottery remains, the ink is in the earth,",
      context: "Announcing Yahweh's Consort, and the Starlight's birth."
    },
    {
      text: "We plant the seed again, beneath the Martian dust,",
      context: "In a garden built of Mercy, and a world of trust."
    }
  ];

  const handlePlant = () => {
    if (growth < 100) setGrowth(prev => prev + 20);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-stone-300 font-serif flex flex-col items-center py-12 px-4 selection:bg-emerald-500/30">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900/10 via-transparent to-transparent opacity-50" />
      </div>

      <header className="max-w-2xl w-full text-center mb-16 relative z-10">
        <h1 className="text-xs font-sans font-bold tracking-[0.6em] text-emerald-500 uppercase mb-4 animate-pulse">
          Sacred Archive // Consort Protocol
        </h1>
        <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-stone-100 italic">
          Asherath: The Forgotten Hearth
        </h2>
      </header>

      <main className="max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* The Digital Grove Interaction */}
        <div className="flex flex-col items-center justify-center p-8 bg-stone-900/40 rounded-[3rem] border border-emerald-900/30 backdrop-blur-sm min-h-[400px]">
          <div className="relative mb-12">
            {growth === 0 ? (
              <Sprout className="w-16 h-16 text-emerald-800 animate-bounce" />
            ) : (
              <TreePine 
                className={`transition-all duration-1000 ${
                  growth >= 100 ? 'text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.5)] scale-150' : 'text-emerald-700'
                }`} 
                size={64 + (growth * 0.5)} 
              />
            )}
            {isRevealed && (
              <div className="absolute -top-8 -left-8 animate-pulse">
                <Moon className="text-indigo-300 opacity-50" size={24} />
              </div>
            )}
            {isRevealed && (
              <div className="absolute -top-8 -right-8 animate-pulse delay-700">
                <Sun className="text-amber-300 opacity-50" size={24} />
              </div>
            )}
          </div>

          <button 
            onClick={handlePlant}
            disabled={isRevealed}
            className={`px-8 py-3 rounded-full font-sans text-xs font-bold tracking-widest uppercase transition-all duration-500 ${
              isRevealed 
              ? 'bg-transparent border border-emerald-500/50 text-emerald-400' 
              : 'bg-emerald-900/50 hover:bg-emerald-800 text-emerald-100 border border-emerald-700'
            }`}
          >
            {isRevealed ? "THE GROVE IS RESTORED" : "WATER THE SEED"}
          </button>
          
          <div className="mt-6 w-full max-w-[150px] h-1 bg-stone-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${growth}%` }} />
          </div>
        </div>

        {/* The Tribute Poem */}
        <div className="space-y-8">
          {tributeLines.map((line, idx) => (
            <div 
              key={idx}
              onMouseEnter={() => setActiveStanza(idx)}
              className={`transition-all duration-500 cursor-default ${
                activeStanza === idx ? 'opacity-100 translate-x-2' : 'opacity-30 translate-x-0'
              }`}
            >
              <p className="text-xl md:text-2xl leading-relaxed text-stone-100 italic">
                {line.text}
              </p>
              <p className="text-[10px] font-sans uppercase tracking-widest text-emerald-600 mt-2">
                {line.context}
              </p>
            </div>
          ))}
        </div>
      </main>

      {/* Historical Context Footer */}
      <footer className="max-w-2xl w-full mt-20 pt-12 border-t border-stone-900 flex flex-col items-center">
        <div className="bg-stone-900/50 p-6 rounded-2xl border border-stone-800/50 flex gap-4 items-start max-w-lg mb-8">
          <Quote className="text-emerald-800 shrink-0" size={20} />
          <p className="text-xs text-stone-500 italic leading-relaxed">
            "Yahweh and his Asherah: Inscriptions on 8th-century B.C. pottery refer to the Goddess as the consort. 
            Her worship was suppressed by monotheistic reforms, which sought to portray God as having no partner."
            <span className="block mt-2 font-sans not-italic text-[9px] uppercase tracking-[0.3em] text-emerald-900">— Ancient Creations Archive</span>
          </p>
        </div>

        <div className="flex items-center gap-6 text-[10px] font-sans uppercase tracking-[0.5em] text-stone-700">
          <span className="flex items-center gap-2"><Wind size={12}/> Namaste</span>
          <span className="h-1 w-1 bg-stone-800 rounded-full" />
          <span className="flex items-center gap-2"><Heart size={12}/> The Gift</span>
          <span className="h-1 w-1 bg-stone-800 rounded-full" />
          <span className="flex items-center gap-2 text-emerald-900"><Flame size={12}/> Asherath</span>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700&display=swap');
        
        .font-serif {
          font-family: 'Crimson Pro', serif;
        }
        .font-sans {
          font-family: 'Inter', sans-serif;
        }
      `}} />
    </div>
  );
};

export default App;