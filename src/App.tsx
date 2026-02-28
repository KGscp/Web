/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Terminal, 
  Code, 
  Mail, 
  History, 
  Play, 
  RotateCcw, 
  Info, 
  User, 
  Search, 
  Share2, 
  Maximize2, 
  ArrowLeft,
  Globe,
  Zap,
  Lightbulb,
  ChevronRight,
  LayoutGrid,
  Cpu,
  Github,
  Facebook,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PLANETS, SIM_OBJECTS, ENVIRONMENTS } from './constants';
import { Planet, SimulationObject, Environment } from './types';

type View = 'home' | 'gallery' | 'detail' | 'simulation' | 'profile';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedPlanet, setSelectedPlanet] = useState<Planet>(PLANETS[0]);
  const [simObject, setSimObject] = useState<SimulationObject>(SIM_OBJECTS[0]);
  const [simEnv, setSimEnv] = useState<Environment>(ENVIRONMENTS[0]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simTime, setSimTime] = useState(0);
  const [simVelocity, setSimVelocity] = useState(0);

  const [knowledgeIndex, setKnowledgeIndex] = useState(0);

  const KNOWLEDGE_FACTS: { title: string; description: string }[] = [
    {
      title: "Một ngày trên Sao Kim dài hơn một năm?",
      description:
        "Sao Kim quay quanh trục của nó cực kỳ chậm, mất khoảng 243 ngày Trái Đất để hoàn thành một vòng quay. Trong khi đó, nó chỉ mất 225 ngày để quay quanh Mặt Trời."
    },
    {
      title: "Sao Mộc là 'máy hút bụi' của Hệ Mặt Trời?",
      description:
        "Nhờ lực hấp dẫn khổng lồ, Sao Mộc hút hầu hết các thiên thạch và sao chổi đi lạc, bảo vệ các hành tinh bên trong như Trái Đất khỏi những vụ va chạm thảm khốc."
    },
    {
      title: "Kim cương rơi như mưa trên Sao Thổ và Sao Mộc?",
      description:
        "Áp suất cực cao trong khí quyển của các hành tinh khí khổng lồ này có thể biến carbon thành kim cương, tạo ra những cơn mưa kim cương thực thụ sâu trong lòng hành tinh."
    },
    {
      title: "Dấu chân trên Mặt Trăng sẽ tồn tại mãi mãi?",
      description:
        "Vì Mặt Trăng không có khí quyển, không có gió hay nước để làm xói mòn, nên những dấu chân của các phi hành gia Apollo sẽ tồn tại hàng triệu năm trừ khi bị thiên thạch va chạm."
    },
    {
      title: "Mặt Trời chiếm 99.86% khối lượng Hệ Mặt Trời?",
      description:
        "Mặt Trời khổng lồ đến mức nó chiếm gần như toàn bộ khối lượng của cả hệ. Tất cả các hành tinh, vệ tinh và thiên thạch cộng lại chỉ chiếm 0.14% còn lại."
    }
  ];

  // Simulation logic
  useEffect(() => {
    let interval: any;
    if (isSimulating) {
      const startTime = Date.now();
      interval = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        setSimTime(elapsed);
        setSimVelocity(simEnv.gravity * elapsed);
        
        // Stop if it reaches "ground" (arbitrary 100m height)
        const distance = 0.5 * simEnv.gravity * elapsed * elapsed;
        if (distance >= 100) {
          setIsSimulating(false);
        }
      }, 16);
    }
    return () => clearInterval(interval);
  }, [isSimulating, simEnv.gravity]);

  const resetSim = () => {
    setIsSimulating(false);
    setSimTime(0);
    setSimVelocity(0);
  };

  const Navbar = () => (
    <header className="flex items-center justify-between border-b border-white/5 px-6 md:px-10 py-4 bg-[#0a0f1a]/90 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-3 text-primary cursor-pointer" onClick={() => setCurrentView('home')}>
        <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-lg flex items-center justify-center text-white">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Rocket className="size-5" />
          </motion.div>
        </div>
        <div className="flex flex-col">
          <h2 className="text-sm font-black tracking-wider text-white uppercase leading-none">Vũ Trụ Số</h2>
          <span className="text-[8px] text-slate-500 tracking-[0.2em] uppercase leading-none mt-1">Space Project 12</span>
        </div>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <button 
          onClick={() => setCurrentView('home')} 
          className={`text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded transition-all ${currentView === 'home' ? 'bg-primary/10 text-primary border border-primary/30' : 'text-slate-400 hover:text-white'}`}
        >
          Trang chủ
        </button>
        <button 
          onClick={() => setCurrentView('home')} 
          className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
        >
          Khám phá
        </button>
        <button 
          onClick={() => setCurrentView('simulation')} 
          className={`text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded transition-all ${currentView === 'simulation' ? 'bg-primary/10 text-primary border border-primary/30' : 'text-slate-400 hover:text-white'}`}
        >
          Thí nghiệm
        </button>
        <button 
          onClick={() => setCurrentView('profile')} 
          className={`text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded transition-all ${currentView === 'profile' ? 'bg-primary/10 text-primary border border-primary/30' : 'text-slate-400 hover:text-white'}`}
        >
          Tác giả
        </button>
      </nav>
      <button className="md:hidden text-white">
        <LayoutGrid className="size-6" />
      </button>
    </header>
  );

  const HomeView = () => (
    <div className="container mx-auto px-4 md:px-8 py-8">
      {/* Hero Section */}
      <section className="relative w-full rounded-3xl overflow-hidden min-h-[450px] md:min-h-[550px] flex items-center justify-center border border-white/5 shadow-2xl mb-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=2048&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />
        <div className="relative z-10 max-w-3xl text-center px-6 py-12 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm"
          >
            <span className="text-[10px] md:text-xs font-bold text-primary tracking-widest uppercase">Dự án lớp 12 - Digital Solar System</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-extrabold mb-8 tracking-tight text-gradient text-glow leading-tight pb-4"
          >
            VŨ TRỤ SỐ
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-black/40 backdrop-blur-xl p-8 rounded-2xl max-w-2xl mx-auto mb-10 border border-white/10 shadow-2xl"
          >
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Khám phá những bí ẩn của hệ mặt trời và vũ trụ bao la. Trải nghiệm không gian đa chiều với công nghệ mô phỏng tương tác.
            </p>
          </motion.div>
          <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
            <button onClick={() => setCurrentView('simulation')} className="flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-background-dark font-black py-4 px-10 rounded-xl transition-all shadow-lg neon-glow text-sm uppercase tracking-widest">
              <motion.div
                animate={{ 
                  y: [0, -4, 0],
                  x: [0, 2, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <Rocket className="size-5" />
              </motion.div>
              Bắt đầu hành trình
            </button>
            <button className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white border border-white/20 font-bold py-4 px-10 rounded-xl transition-all text-sm uppercase tracking-widest group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.4 }}
              >
                <RotateCcw className="size-5" />
              </motion.div>
              Xem Demo
            </button>
          </div>
        </div>
      </section>

      {/* Featured Planets */}
      <section>
        <div className="flex items-end justify-between mb-10 border-b border-white/5 pb-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 text-primary">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <Globe className="size-6" />
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gradient">Các Hành Tinh Nổi Bật</h2>
            </div>
            <p className="text-slate-500 text-sm">Chọn một thiên thể để bắt đầu nghiên cứu chi tiết</p>
          </div>
          <button onClick={() => setCurrentView('gallery')} className="text-xs font-bold text-primary hover:text-white transition-colors uppercase tracking-[0.2em] flex items-center gap-2 group">
            Xem tất cả <ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANETS.map((planet) => (
            <motion.div 
              key={planet.id}
              whileHover={{ y: -12 }}
              className="group relative bg-[#0a0f1a] border border-white/5 rounded-2xl p-8 overflow-hidden hover:border-primary/40 transition-all duration-500 shadow-xl"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex justify-center mb-10 relative">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img 
                    src={planet.image} 
                    alt={planet.name} 
                    className="w-48 h-48 rounded-full object-cover relative z-10 transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-4 -left-4 size-10 rounded-full bg-[#0a0f1a] border border-primary/50 flex items-center justify-center text-primary shadow-lg z-20">
                    {planet.id === 'earth' && <Globe className="size-5" />}
                    {planet.id === 'mars' && <div className="size-4 rounded-full border-2 border-red-500" />}
                    {planet.id === 'saturn' && <div className="size-4 rounded-full border-2 border-yellow-500 flex items-center justify-center"><div className="size-1 bg-yellow-500 rounded-full" /></div>}
                  </div>
                </div>
              </div>

              <div className="flex flex-col">
                <h3 className="text-2xl font-black uppercase tracking-tight text-gradient pb-1">{planet.name}</h3>
                <p className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-4">{planet.tagline}</p>
                <p className="text-xs text-slate-400 mb-8 leading-relaxed line-clamp-4 min-h-[4rem]">
                  {planet.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <div className="text-xs font-bold text-primary mb-0.5">{planet.distance}</div>
                    <div className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Khoảng cách</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <div className="text-xs font-bold text-primary mb-0.5">{planet.orbit}</div>
                    <div className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Chu kỳ</div>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setSelectedPlanet(planet);
                    setCurrentView('detail');
                  }}
                  className="w-full py-3.5 px-4 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary hover:text-background-dark text-primary text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 group-hover:border-primary"
                >
                  Chi tiết dữ liệu <ChevronRight className="size-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Knowledge Section */}
      <section className="mt-20">
        <div className="relative w-full rounded-2xl overflow-hidden border border-white/5 bg-[#0d1425] p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full" />
          <div className="flex-1 relative z-10">
            <div className="flex items-center gap-3 mb-4 text-yellow-400">
              <motion.div
                animate={{ 
                  opacity: [1, 0.6, 1],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <Lightbulb className="size-6" />
              </motion.div>
              <span className="text-xs font-bold uppercase tracking-[0.3em]">Góc kiến thức</span>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-gradient">{KNOWLEDGE_FACTS[knowledgeIndex].title}</h3>
              <p className="text-slate-400 text-base leading-relaxed max-w-4xl">{KNOWLEDGE_FACTS[knowledgeIndex].description}</p>
            </div>
          </div>
          <button
            onClick={() => setKnowledgeIndex((k) => (k + 1) % KNOWLEDGE_FACTS.length)}
            className="shrink-0 px-8 py-4 border border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-bold uppercase tracking-widest flex items-center gap-3 transition-all relative z-10 group"
          >
            <motion.div
              whileHover={{ rotate: -180 }}
              transition={{ duration: 0.4 }}
            >
              <RotateCcw className="size-5" />
            </motion.div>
            Sự thật khác
          </button>
        </div>
      </section>
    </div>
  );

  const GalleryView = () => (
    <div className="container mx-auto px-4 md:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gradient">Tất cả các Hành Tinh</h2>
          <p className="text-slate-500 text-sm">Duyệt toàn bộ các hành tinh trong Hệ Mặt Trời</p>
        </div>
        <button onClick={() => setCurrentView('home')} className="text-sm text-primary font-bold">Quay lại</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {PLANETS.map(planet => (
          <div key={planet.id} className="group bg-[#0a0f1a] border border-white/5 rounded-2xl p-6 hover:border-primary/40 transition-all">
            <div className="flex justify-center mb-4">
              <img src={planet.image} alt={planet.name} className="w-36 h-36 rounded-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h3 className="text-xl font-bold text-gradient mb-1">{planet.name}</h3>
            <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-3">{planet.tagline}</p>
            <p className="text-sm text-slate-300 line-clamp-3 mb-4">{planet.description}</p>
            <div className="flex gap-2">
              <button onClick={() => { setSelectedPlanet(planet); setCurrentView('detail'); }} className="flex-1 py-2 bg-primary text-background-dark rounded-md font-bold">Xem Chi Tiết</button>
              <button onClick={() => { setSelectedPlanet(planet); setCurrentView('simulation'); }} className="py-2 px-3 border border-white/10 rounded-md text-xs">Mô phỏng</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const PlanetDetailView = () => {
    const [activeTab, setActiveTab] = useState<'overview' | 'structure' | 'surface'>('overview');

    if (!selectedPlanet) return null;

    return (
      <div className="relative flex flex-col lg:flex-row min-h-[calc(100vh-80px)] w-full items-center px-6 md:px-20 py-12 lg:py-0 overflow-y-auto lg:overflow-hidden">
      <div className="flex-1 relative flex items-center justify-center mb-12 lg:mb-0">
        <div className="relative group">
          <div className="absolute inset-0 rounded-full neon-glow blur-3xl opacity-30 scale-110 bg-primary/20" />
          <div className="absolute -inset-10 border border-primary/10 rounded-full animate-pulse" />
          <div className="absolute -inset-20 border border-primary/5 rounded-full" />
          <div className="relative size-[300px] md:size-[500px] rounded-full overflow-hidden shadow-2xl bg-slate-900 border-4 border-primary/20">
            <div 
              className="absolute inset-0 bg-cover bg-center mix-blend-screen opacity-40 animate-slow-spin" 
              style={{ backgroundImage: `url(${selectedPlanet.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-primary/10" />
            <div className="absolute inset-0 rounded-full shadow-[inset_0_0_50px_rgba(19,200,236,0.5)]" />
          </div>
          <div className="absolute -top-10 -right-10 glass-card px-4 py-2 rounded-lg flex items-center gap-2">
            <Zap className="size-4 text-primary" />
            <span className="text-xs font-bold uppercase">Tầng Khí Quyển</span>
          </div>
        </div>
      </div>

        <div className="w-full md:w-[450px] flex flex-col gap-6 z-10">
          <div className="flex flex-col gap-2">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">{selectedPlanet.order}</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-gradient text-glow leading-tight pb-2">{selectedPlanet.name}</h2>
            
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="min-h-[100px]"
            >
              <p className="text-slate-400 leading-relaxed mt-4">
                {activeTab === 'overview' && selectedPlanet.details.overview}
                {activeTab === 'structure' && selectedPlanet.details.structure}
                {activeTab === 'surface' && selectedPlanet.details.surface}
              </p>
            </motion.div>
          </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Khoảng cách', value: selectedPlanet.distance, sub: 'Từ Mặt Trời', icon: Maximize2 },
            { label: 'Chu kỳ quỹ đạo', value: selectedPlanet.orbit, sub: '1 Năm Hành Tinh', icon: History },
            { label: 'Trọng lực', value: selectedPlanet.gravity, sub: 'Gia tốc rơi', icon: Globe },
            { label: 'Nhiệt độ', value: selectedPlanet.temperature, sub: 'Trung bình', icon: Info },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-5 rounded-xl flex flex-col gap-1 group hover:border-primary/50 transition-all">
              <stat.icon className="size-5 text-primary mb-2" />
              <span className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">{stat.label}</span>
              <span className="text-xl font-bold">{stat.value}</span>
              <span className="text-[10px] text-slate-500 italic">{stat.sub}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2 p-1 bg-slate-900/50 rounded-lg border border-white/5">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-2 px-3 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'overview' ? 'bg-primary text-background-dark' : 'text-slate-400 hover:bg-white/5'}`}
          >
            Tổng quan
          </button>
          <button 
            onClick={() => setActiveTab('structure')}
            className={`flex-1 py-2 px-3 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'structure' ? 'bg-primary text-background-dark' : 'text-slate-400 hover:bg-white/5'}`}
          >
            Cấu tạo
          </button>
          <button 
            onClick={() => setActiveTab('surface')}
            className={`flex-1 py-2 px-3 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'surface' ? 'bg-primary text-background-dark' : 'text-slate-400 hover:bg-white/5'}`}
          >
            Bề mặt
          </button>
        </div>
        <button onClick={() => setCurrentView('home')} className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest hover:underline mt-4">
          <ArrowLeft className="size-4" /> Quay lại khám phá
        </button>
      </div>

      <div className="absolute bottom-10 right-8 flex flex-col gap-4">
        {[Search, Maximize2, Share2].map((Icon, i) => (
          <button key={i} className="size-10 flex items-center justify-center glass-card rounded-full hover:bg-primary hover:text-background-dark transition-all">
            <Icon className="size-4" />
          </button>
        ))}
      </div>
      </div>
    );
  };

  const SimulationView = () => (
    <div className="flex flex-col lg:flex-row p-6 gap-6 min-h-[calc(100vh-80px)] lg:h-[calc(100vh-80px)] overflow-y-auto lg:overflow-hidden">
      <aside className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
        <section className="glass-card p-5 rounded-xl">
          <h3 className="text-primary text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
            <LayoutGrid className="size-4" /> Chọn Vật Thể
          </h3>
          <div className="grid gap-3">
            {SIM_OBJECTS.map(obj => (
              <button 
                key={obj.id}
                onClick={() => setSimObject(obj)}
                className={`flex items-center gap-4 p-3 rounded-lg transition-all ${simObject.id === obj.id ? 'bg-primary text-background-dark font-bold' : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'}`}
              >
                <div className="size-5 flex items-center justify-center">
                  {obj.id === 'apple' && <Globe className="size-4" />}
                  {obj.id === 'feather' && <Zap className="size-4" />}
                  {obj.id === 'astronaut' && <User className="size-4" />}
                </div>
                <span>{obj.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="glass-card p-5 rounded-xl">
          <h3 className="text-primary text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
            <Globe className="size-4" /> Môi Trường
          </h3>
          <div className="grid gap-3">
            {ENVIRONMENTS.map(env => (
              <button 
                key={env.id}
                onClick={() => setSimEnv(env)}
                className={`flex flex-col p-3 rounded-lg border transition-all ${simEnv.id === env.id ? 'bg-primary/10 border-primary' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
              >
                <div className="flex items-center justify-between mb-1 w-full">
                  <span className={`font-bold ${simEnv.id === env.id ? 'text-white' : 'text-slate-400'}`}>{env.name}</span>
                  <span className="text-xs text-primary">{env.gravity} m/s²</span>
                </div>
                <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                  <div className="bg-primary h-full" style={{ width: `${(env.gravity / 25) * 100}%` }} />
                </div>
              </button>
            ))}
          </div>
        </section>

        <div className="mt-auto flex gap-3">
          <button 
            onClick={() => setIsSimulating(true)}
            disabled={isSimulating}
            className="flex-1 bg-green-500 text-white py-4 rounded-xl font-bold flex flex-col items-center justify-center gap-1 shadow-lg shadow-green-500/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
          >
            <Play className="size-6" fill="currentColor" />
            <span className="text-[10px] uppercase font-bold">Bắt Đầu</span>
          </button>
          <button 
            onClick={resetSim}
            className="flex-1 bg-red-500/20 text-red-500 border border-red-500/30 py-4 rounded-xl font-bold flex flex-col items-center justify-center gap-1 hover:bg-red-500/30 transition-all"
          >
            <RotateCcw className="size-6" />
            <span className="text-[10px] uppercase font-bold">Đặt Lại</span>
          </button>
        </div>
      </aside>

      <section className="flex-1 glass-card rounded-2xl relative overflow-hidden flex flex-col">
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-2">
            <div className={`size-3 rounded-full ${isSimulating ? 'bg-red-500 animate-pulse' : 'bg-slate-600'}`} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Mô Phỏng Buồng Chân Không V3.4</span>
          </div>
          <div className="flex gap-4 text-[10px] font-mono text-primary">
            <span>ÁP SUẤT: 0.0001 Pa</span>
            <span>NHIỆT ĐỘ: 20°C</span>
          </div>
        </div>
        <div className="flex-1 relative grid-lines flex justify-center items-start pt-12">
          <div className="absolute left-10 inset-y-12 w-8 border-l border-primary/30 flex flex-col justify-between py-2 text-[10px] font-mono text-primary/60">
            {['100m', '80m', '60m', '40m', '20m', '0m'].map(m => <span key={m}>{m}</span>)}
          </div>
          
          <motion.div 
            animate={{ 
              y: isSimulating ? (0.5 * simEnv.gravity * simTime * simTime * 5) : 0 
            }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="size-20 bg-primary/20 rounded-full flex items-center justify-center border-2 border-primary shadow-[0_0_30px_rgba(19,200,236,0.4)] relative">
              {simObject.id === 'apple' && <Globe className="size-10 text-primary" />}
              {simObject.id === 'feather' && <Zap className="size-10 text-primary" />}
              {simObject.id === 'astronaut' && <User className="size-10 text-primary" />}
              
              {isSimulating && (
                <div className="absolute -top-12 w-px h-10 bg-gradient-to-t from-primary/60 to-transparent" />
              )}
            </div>
          </motion.div>

          <div className="absolute bottom-0 w-1/2 h-8 bg-gradient-to-t from-primary/20 to-transparent border-t border-primary/40" />
        </div>

        <div className="absolute bottom-10 right-10 flex flex-col gap-4">
          <div className="glass-card p-4 rounded-xl border-l-4 border-primary min-w-[180px]">
            <p className="text-[10px] text-primary font-bold uppercase mb-1">Vận tốc Hiện tại</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono">{simVelocity.toFixed(2)}</span>
              <span className="text-sm text-slate-400">m/s</span>
            </div>
          </div>
          <div className="glass-card p-4 rounded-xl border-l-4 border-primary min-w-[180px]">
            <p className="text-[10px] text-primary font-bold uppercase mb-1">Thời gian rơi</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono">{simTime.toFixed(2)}</span>
              <span className="text-sm text-slate-400">giây</span>
            </div>
          </div>
        </div>
      </section>

      <aside className="hidden lg:flex w-80 flex-col gap-6">
        <section className="glass-card rounded-xl flex-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/10 bg-white/5">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Terminal className="size-4 text-primary" /> Biểu Đồ Thời Gian Thực
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col gap-4">
            <div className="flex-1 bg-black/50 border border-white/5 rounded-lg p-2 relative">
              <span className="absolute top-2 left-2 text-[8px] uppercase font-bold text-slate-500">Đồ thị vận tốc (v/t)</span>
              <svg className="w-full h-full text-primary opacity-50" viewBox="0 0 100 50">
                <path d="M0,50 Q25,48 50,30 T100,0" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="flex-1 bg-black/50 border border-white/5 rounded-lg p-2 relative">
              <span className="absolute top-2 left-2 text-[8px] uppercase font-bold text-slate-500">Quãng đường (s/t)</span>
              <svg className="w-full h-full text-primary opacity-50" viewBox="0 0 100 50">
                <path d="M0,50 L20,45 L40,35 L60,20 L80,10 L100,5" fill="none" stroke="currentColor" strokeDasharray="2" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </section>
        <section className="glass-card p-5 rounded-xl h-48 overflow-y-auto">
          <h3 className="text-primary text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
            <History className="size-4" /> Lịch sử
          </h3>
          <div className="space-y-3">
            {[
              { obj: 'Quả Táo', env: 'Trái Đất', time: '4.5s' },
              { obj: 'Lông Vũ', env: 'Mặt Trăng', time: '11.2s' },
              { obj: 'Phi Hành Gia', env: 'Sao Mộc', time: '2.1s' },
            ].map((h, i) => (
              <div key={i} className="flex justify-between items-center text-[10px] p-2 border-b border-white/5">
                <span className="text-slate-400">{h.obj} / {h.env}</span>
                <span className="font-mono text-primary">t={h.time}</span>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );

  const ProfileView = () => {
    // social icons and their URLs used in this view
    const socials = [
      { Icon: Github, url: "https://github.com/yourusername" },
      { Icon: Facebook, url: "https://facebook.com/yourpage" },
      { Icon: MessageSquare, url: "mailto:youremail@example.com" },
      { Icon: Mail, url: "mailto:youremail@example.com" }
    ];

    return (
      <div className="container mx-auto px-4 md:px-20 py-12 flex flex-col lg:flex-row items-center justify-center gap-12 min-h-[calc(100vh-80px)]">
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="relative w-full aspect-square max-w-[400px]">
            <div className="absolute inset-0 rounded-full border-4 border-dashed border-primary/30 animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border-2 border-primary/10 animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-80 bg-slate-800 rounded-xl flex items-center justify-center transform -rotate-12 border border-primary/40 backdrop-blur-sm shadow-2xl overflow-hidden">
                <img 
                  src="/src/file_000000001ab061f78d357f6eecda1a46.png" 
                  alt="Author Avatar Large" 
                  className="w-full h-full object-cover opacity-90"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
              <div className="w-3 h-3 rounded-full bg-primary animate-ping" />
              <div className="w-3 h-3 rounded-full bg-primary animate-ping delay-500" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 w-full max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 blur-[80px] rounded-full" />
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-8">
                <div className="relative">
                  <div className="size-24 rounded-full border-2 border-primary p-1">
                    <div className="size-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                      <img 
                        src="/src/file_000000001ab061f78d357f6eecda1a46.png" 
                        alt="Author Avatar" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <span className="absolute bottom-1 right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-background-dark" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold tracking-tight mb-1 text-gradient">Lê Phúc Tiến</h1>
                  <p className="text-primary font-medium text-lg uppercase tracking-widest">Class 12A1 • Phi Hành Gia Công Nghệ</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-primary/5 border-l-4 border-primary p-4 rounded-r-lg">
                  <p className="text-slate-300 text-lg italic leading-relaxed">
                    "Xin chào! Tôi là một học sinh đam mê lập trình và khám phá vũ trụ công nghệ. Đây là dự án trường học cá nhân của tôi với phong cách thiết kế không gian. Hành trình vạn dặm bắt đầu từ những dòng code đầu tiên."
                  </p>
                </div>
                
                <div>
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <Terminal className="size-5 text-primary" /> Kỹ Năng Hệ Thống
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {['HTML5', 'CSS3 / TAILWIND', 'JAVASCRIPT', 'UI/UX DESIGN'].map(skill => (
                      <span key={skill} className="px-4 py-1.5 rounded-full bg-primary/20 border border-primary/50 text-primary text-sm font-bold neon-glow">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex justify-center">
                  <div className="flex gap-4">
                    {socials.map(({ Icon, url }, i) => (
                      <a
                        key={i}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10 hover:bg-primary hover:text-background-dark transition-all border border-primary/20 text-primary">
                          <Icon className="size-5" />
                        </button>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="star-field" />
      <Navbar />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {currentView === 'home' && <HomeView />}
            {currentView === 'gallery' && <GalleryView />}
            {currentView === 'detail' && <PlanetDetailView />}
            {currentView === 'simulation' && <SimulationView />}
            {currentView === 'profile' && <ProfileView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="w-full px-6 md:px-10 py-4 bg-background-dark/80 backdrop-blur-md border-t border-white/10 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-6 text-[10px] text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            HỆ THỐNG TRỰC TUYẾN
          </div>
          <div className="hidden sm:block uppercase tracking-widest">
            LAT: 10.8231° N | LONG: 106.6297° E
          </div>
          <div className="hidden md:block">
            OXYGEN: 98% | FUEL: OPTIMAL
          </div>
        </div>
        <div className="text-[10px] text-slate-500">
          © 2024 Author Space Exploration Portfolio
        </div>
      </footer>
    </div>
  );
}
