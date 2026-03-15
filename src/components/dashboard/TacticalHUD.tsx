"use client"

import React, { useState, useEffect } from 'react';
import { Target, Zap, ShieldAlert, Activity, Crosshair, BrainCircuit, Shield, Flame, Radar, Fingerprint } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export function TacticalHUD() {
  const [threatRadar, setThreatRadar] = useState(24);
  const [hr, setHr] = useState(72);
  const [weaponReady, setWeaponReady] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setThreatRadar(prev => Math.min(100, Math.max(0, prev + (Math.random() * 10 - 5))));
      setHr(prev => Math.min(160, Math.max(60, prev + (Math.random() * 4 - 2))));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Officer Vital Shield */}
      <Card className="glass-card border-l-4 border-l-primary overflow-hidden relative group shadow-[0_0_20px_rgba(23,137,255,0.1)]">
        <div className="absolute top-0 right-0 p-2 opacity-5">
          <Activity className="h-24 w-24 text-primary" />
        </div>
        <CardContent className="p-5 relative z-10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-primary" /> Vital Shield [QUANTUM]
            </h3>
            <Badge className="bg-primary/20 text-primary border-none text-[8px] font-black">HEALTH_OPTIONAL</Badge>
          </div>
          <div className="flex items-end gap-2 mb-3">
            <span className="text-5xl font-headline italic tracking-tighter text-white">{Math.round(hr)}</span>
            <span className="text-[10px] text-muted-foreground font-mono mb-2 uppercase">BPM</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex justify-between text-[9px] font-black text-white/50 uppercase">
                <span>Stress Index</span>
                <span className={hr > 110 ? 'text-red-500' : 'text-primary'}>{hr > 110 ? 'ELEVATED' : 'NORMAL'}</span>
              </div>
              <Progress value={Math.min(100, (hr / 160) * 100)} className="h-1.5 bg-white/5" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[9px] font-black text-white/50 uppercase">
                <span>Bio-Authentication</span>
                <span className="text-green-500">SECURE</span>
              </div>
              <div className="flex items-center gap-1">
                <Fingerprint className="h-3 w-3 text-green-500" />
                <div className="h-1.5 w-full bg-green-500/20 rounded-full" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Predictive Threat Radar */}
      <Card className="glass-card border-l-4 border-l-accent overflow-hidden relative group shadow-[0_0_20px_rgba(250,144,18,0.1)]">
        <div className="absolute top-0 right-0 p-2 opacity-5">
          <Radar className="h-24 w-24 text-accent" />
        </div>
        <CardContent className="p-5 relative z-10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Radar className="h-4 w-4 text-accent" /> Threat Radar
            </h3>
            <Badge className={threatRadar > 50 ? "bg-destructive animate-pulse text-white border-none text-[8px] font-black" : "bg-accent/20 text-accent border-none text-[8px] font-black"}>
              {threatRadar > 50 ? "HEIST_PROBABILITY_HIGH" : "SCANNING"}
            </Badge>
          </div>
          <div className="flex items-end gap-2 mb-3">
            <span className="text-5xl font-headline italic tracking-tighter text-white">{Math.round(threatRadar)}%</span>
            <span className="text-[10px] text-muted-foreground font-mono mb-2 uppercase">THREAT_LVL</span>
          </div>
          <div className="flex gap-1.5">
             {Array.from({length: 12}).map((_, i) => (
               <div 
                 key={i} 
                 className={`h-5 w-full rounded-sm transition-all duration-700 ${i < threatRadar / 8 ? 'bg-accent shadow-[0_0_15px_rgba(250,144,18,0.6)]' : 'bg-white/5'}`} 
               />
             ))}
          </div>
        </CardContent>
      </Card>

      {/* Advanced Weapon & Tactical View */}
      <Card className="glass-card md:col-span-2 border-l-4 border-l-purple-500 overflow-hidden relative shadow-[0_0_30px_rgba(168,85,247,0.1)]">
        <CardContent className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className={`h-16 w-16 rounded-xl bg-purple-500/10 flex items-center justify-center border-2 ${weaponReady ? 'border-purple-500/50' : 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)] animate-pulse'}`}>
              <Shield className={`h-8 w-8 ${weaponReady ? 'text-purple-400' : 'text-red-500'}`} />
            </div>
            <div>
              <p className="text-[11px] font-black text-muted-foreground uppercase tracking-widest mb-1">Quantum-Hashed Evidence Chain</p>
              <p className={`text-lg font-headline italic tracking-tighter ${weaponReady ? 'text-white' : 'text-red-500'}`}>
                {weaponReady ? 'STOWED | SECURE | IMMUTABLE' : 'UNSECURED | WARNING'}
              </p>
              <p className="text-[9px] font-mono text-purple-400/60 truncate max-w-[200px]">SHA-256: 8f2d...e41c</p>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="text-right">
              <p className="text-[9px] font-black text-muted-foreground uppercase mb-1">Drone Swarm ETA</p>
              <p className="text-2xl font-headline text-primary italic tracking-tighter">0m 48s</p>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div className="text-center group cursor-pointer">
              <Flame className="h-6 w-6 text-accent mx-auto mb-1 group-hover:scale-125 transition-transform" />
              <p className="text-[9px] font-black text-accent uppercase">Heist Alert</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
