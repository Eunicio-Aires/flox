"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Utensils, Zap, ChevronRight, Activity, Target } from 'lucide-react';

const FloxInterface = () => {
  const phrases = [
    "DETERMINAÇÃO", "DISCIPLINA", "VITÓRIA", "SUPERÇÃO", "FOCO", "GRANDEZA", "FLOX"
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-red-600 selection:text-white">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 bg-black/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-[900] tracking-tighter text-red-600 italic"
        >
          FLOX
        </motion.h1>
        <div className="hidden md:flex space-x-8 text-sm font-bold uppercase tracking-widest text-zinc-400">
          <a href="#" className="hover:text-red-500 transition-colors">Treinos</a>
          <a href="#" className="hover:text-red-500 transition-colors">Dietas</a>
          <a href="#" className="hover:text-red-500 transition-colors">Atletas</a>
        </div>
        <button className="bg-red-600 text-white px-6 py-2 rounded-sm font-black uppercase italic hover:bg-red-700 transition transform hover:skew-x-[-10deg]">
          Começar Agora
        </button>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[2px] w-10 bg-red-600"></span>
            <span className="text-red-500 font-bold uppercase tracking-[0.3em] text-xs">
              Elite Performance
            </span>
          </div>
          <h2 className="text-6xl md:text-8xl font-[900] leading-none uppercase italic mb-6">
            Seu corpo, <br />
            <span className="text-transparent border-t-0 border-l-0 border-r-0 border-b-2 border-red-600 bg-clip-text bg-gradient-to-r from-red-600 to-zinc-400">
              Sua Arena.
            </span>
          </h2>
          <p className="mt-6 text-lg text-zinc-400 max-w-md font-medium leading-relaxed">
            A plataforma definitiva para quem não aceita o médio. Treinos brutais e dietas milimétricas.
          </p>
          <div className="mt-10 flex flex-wrap gap-6">
            <button className="bg-white text-black px-10 py-4 rounded-none font-black text-lg hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center group">
              VER PLANOS <ChevronRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="border border-zinc-700 px-10 py-4 rounded-none font-black text-lg hover:bg-zinc-900 transition flex items-center">
              MÉTODO
            </button>
          </div>
        </motion.div>

        {/* Visual Element */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-red-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative h-[500px] bg-zinc-900 rounded-lg border border-white/5 overflow-hidden flex items-center justify-center">
             <Activity size={120} className="text-red-600 opacity-20 animate-pulse" />
             <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/60 backdrop-blur-xl border border-white/10">
                <p className="text-xs font-black text-red-500 uppercase tracking-widest mb-1 text-center">Live Status</p>
                <div className="flex justify-between items-end italic">
                  <div><span className="text-3xl font-black italic">240</span> BPM</div>
                  <div className="text-zinc-500 text-[10px] uppercase">Peak Intensity</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* MARQUEE ANIMATION */}
      <div className="bg-red-600 py-4 overflow-hidden border-y-2 border-black rotate-[-1deg] scale-105 z-10 relative">
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {[...phrases, ...phrases].map((text, i) => (
            <span key={i} className="text-4xl md:text-6xl font-[1000] italic text-black mx-8 flex items-center">
              {text} <span className="ml-16 h-4 w-4 bg-black rounded-full"></span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Cards Section */}
      <section className="bg-[#0f0f0f] py-32 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          
          <ServiceCard 
            icon={<Dumbbell size={32} />} 
            title="Sistemas de Treino" 
            desc="Periodização avançada com foco em falha concêntrica e hipertrofia máxima."
          />
          <ServiceCard 
            icon={<Utensils size={32} />} 
            title="Protocolos Nutricionais" 
            desc="Cálculo de macros baseado no seu gasto energético real e objetivos de elite."
          />
          <ServiceCard 
            icon={<Target size={32} />} 
            title="Acompanhamento Pro" 
            desc="Dashboard de progresso com inteligência artificial para ajustes semanais."
          />

        </div>
      </section>
    </div>
  );
};

const ServiceCard = ({ icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-10 bg-zinc-950 border border-zinc-800 hover:border-red-600/50 transition-all duration-300 relative group"
  >
    <div className="text-red-600 mb-6 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h4 className="text-2xl font-black uppercase italic mb-4">{title}</h4>
    <p className="text-zinc-500 leading-relaxed font-medium">{desc}</p>
    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
      <Zap size={16} className="text-red-600" />
    </div>
  </motion.div>
);

export default FloxInterface;