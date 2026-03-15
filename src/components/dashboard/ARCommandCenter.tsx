"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Zap, Video, Shield, Navigation, Eye, AlertCircle, Camera, Crosshair, Cpu } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function ARCommandCenter() {
  const [activeOverlays, setActiveOverlays] = useState<any[]>([]);
  const [fusionStatus, setFusionStatus] = useState("ANALYZING");

  // Simulate AI Data Fusion
  useEffect(() => {
    const overlays = [
      { id: '1', type: 'suspect', label: 'SUSPECT_ALPHA', x: '25%', y: '40%', confidence: 94 },
      { id: '2', type: 'vehicle', label: 'BMW_WHITE_LPR_MATCH', x: '60%', y: '55%', confidence: 98 },
      { id: '3', type: 'hazard', label: 'WEAPON_DETECTED', x: '28%', y: '42%', confidence: 88 }
    ];
    
    const interval = setInterval(() => {
      setActiveOverlays(overlays);
      setFusionStatus("FUSION_COMPLETE");
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="glass-card h-[500px] relative overflow-hidden group border-primary/40 shadow-[0_0_20px_rgba(23,137,255,0.2)]">
      <CardHeader className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black to-transparent">
        <div className="flex justify-between items-center">
          <CardTitle className="text-xs font-headline flex items-center gap-2 uppercase tracking-widest text-white">
            <Cpu className="h-4 w-4 text-primary animate-pulse" />
            AI Fusion AR Command
          </CardTitle>
          <Badge variant="outline" className="text-[10px] border-primary/50 text-primary font-mono bg-primary/5">
            {fusionStatus}
          </Badge>
        </div>
      </CardHeader>

      <div 
        className="absolute inset-0 bg-cover bg-center grayscale contrast-125 brightness-50 opacity-40 transition-all duration-700"
        style={{ backgroundImage: 'url(https://picsum.photos/seed/tactical_scene/1200/800)' }}
        data-ai-hint="tactical street scene"
      />
      
      {/* HUD Grid */}
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 pointer-events-none opacity-10">
        {Array.from({length: 144}).map((_, i) => (
          <div key={i} className="border-[0.5px] border-primary/20" />
        ))}
      </div>

      {/* AR Overlays */}
      <AnimatePresence>
        {activeOverlays.map((marker) => (
          <motion.div
            key={marker.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute pointer-events-auto"
            style={{ top: marker.y, left: marker.x }}
          >
            <div className="relative group/marker">
              <div className={`h-8 w-8 border-2 ${marker.type === 'hazard' ? 'border-red-500' : 'border-primary'} rounded-sm flex items-center justify-center animate-pulse`}>
                <Crosshair className={`h-4 w-4 ${marker.type === 'hazard' ? 'text-red-500' : 'text-primary'}`} />
              </div>
              <div className="absolute top-full left-0 mt-2 bg-black/80 backdrop-blur-md p-2 rounded border border-white/10 whitespace-nowrap min-w-[120px] shadow-xl">
                <p className={`text-[8px] font-black uppercase tracking-tighter ${marker.type === 'hazard' ? 'text-red-500' : 'text-primary'}`}>
                  {marker.label}
                </p>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[7px] text-white/60">CONFIDENCE</span>
                  <span className="text-[7px] font-bold text-white">{marker.confidence}%</span>
                </div>
                <div className="h-0.5 w-full bg-white/10 mt-1 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${marker.confidence}%` }}
                    className={`h-full ${marker.type === 'hazard' ? 'bg-red-500' : 'bg-primary'}`}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Fusion Feed Strip */}
      <div className="absolute right-4 top-20 bottom-20 w-32 flex flex-col gap-3 z-10">
        <div className="glass-card p-2 border-white/5 bg-black/40 text-center">
          <Video className="h-4 w-4 text-primary mx-auto mb-1" />
          <p className="text-[7px] font-bold text-white/40 uppercase">Citizen Cam</p>
          <div className="aspect-square bg-white/5 rounded mt-1 overflow-hidden">
            <img src="https://picsum.photos/seed/cit/100/100" className="grayscale opacity-50" alt="fusion feed" />
          </div>
        </div>
        <div className="glass-card p-2 border-white/5 bg-black/40 text-center">
          <Eye className="h-4 w-4 text-accent mx-auto mb-1" />
          <p className="text-[7px] font-bold text-white/40 uppercase">Provincial CCTV</p>
          <div className="aspect-square bg-white/5 rounded mt-1 overflow-hidden">
            <img src="https://picsum.photos/seed/cctv/100/100" className="grayscale opacity-50" alt="fusion feed" />
          </div>
        </div>
        <div className="glass-card p-2 border-white/5 bg-black/40 text-center">
          <Navigation className="h-4 w-4 text-purple-500 mx-auto mb-1" />
          <p className="text-[7px] font-bold text-white/40 uppercase">Drone-7 Live</p>
          <div className="aspect-square bg-white/5 rounded mt-1 overflow-hidden">
            <img src="https://picsum.photos/seed/drone_live/100/100" className="grayscale opacity-50" alt="fusion feed" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
        <div className="glass-morphism p-3 rounded-lg text-[10px] space-y-1 max-w-[200px] border-primary/20">
          <p className="text-primary font-bold uppercase tracking-widest flex items-center gap-2">
            <Zap className="h-3 w-3" /> Predictive Pre-Crime
          </p>
          <p className="text-white italic leading-tight mt-1">"84% Heist probability R101 J14 - Suspect BMW white - PRE-POSITION NOW"</p>
        </div>
        
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="h-8 glass-morphism text-[8px] border-primary/30 text-primary uppercase font-black tracking-widest">
            Lockdown Perimeter
          </Button>
          <Button size="sm" variant="destructive" className="h-8 shadow-lg shadow-red-900/40 text-[8px] uppercase font-black tracking-widest">
            Activate Reroute
          </Button>
        </div>
      </div>
    </Card>
  );
}
