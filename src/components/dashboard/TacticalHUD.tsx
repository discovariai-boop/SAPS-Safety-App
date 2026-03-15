"use client"

import React, { useState, useEffect } from 'react';
import { Target, Zap, ShieldAlert, Activity, Crosshair, BrainCircuit, Shield, Flame } from 'lucide-react';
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
      <Card className="glass-card border-l-4 border-l-primary overflow-hidden relative group">
        <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
          <Activity className="h-24 w-24 text-primary" />
        </div>
        <CardContent className="p-4 relative z-10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-primary" /> Vital Shield [QUANTUM_LINK]
            </h3>
            <Badge className="bg-primary/20 text-primary border-none text-[8px]">HEALTH_NORMAL</Badge>
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-headline italic tracking-tighter text-white">{Math.round(hr)}</span>
            <span className="text-[10px] text-muted-foreground font-mono mb-2 uppercase">BPM</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex justify-between text-[8px] font-bold text-white/50 uppercase">
                <span>Stress Index</span>
                <span>{hr > 100 ? 'HIGH' : 'LOW'}</span>
              </div>
              <Progress value={Math.min(100, (hr / 160) * 100)} className="h-1 bg-white/5" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[8px] font-bold text-white/50 uppercase">
                <span>Hydration</span>
                <span>OK</span>
              </div>
              <Progress value={85} className="h-1 bg-white/5" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Predictive Threat Radar */}
      <Card className="glass-card border-l-4 border-l-accent overflow-hidden relative group">
        <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
          <Target className="h-24 w-24 text-accent" />
        </div>
        <CardContent className="p-4 relative z-10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Zap className="h-4 w-4 text-accent" /> Predictive Threat
            </h3>
            <Badge className={threatRadar > 50 ? "bg-destructive animate-pulse text-white border-none text-[8px]" : "bg-accent/20 text-accent border-none text-[8px]"}>
              {threatRadar > 50 ? "HEIST_PREDICTION_94%" : "NORMAL"}
            </Badge>
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-headline italic tracking-tighter text-white">{Math.round(threatRadar)}%</span>
            <span className="text-[10px] text-muted-foreground font-mono mb-2 uppercase">CRITICALITY</span>
          </div>
          <div className="flex gap-1">
             {Array.from({length: 10}).map((_, i) => (
               <div 
                 key={i} 
                 className={`h-4 w-full rounded-sm transition-colors duration-500 ${i < threatRadar / 10 ? 'bg-accent shadow-[0_0_10px_rgba(255,165,0,0.5)]' : 'bg-white/5'}`} 
               />
             ))}
          </div>
        </CardContent>
      </Card>

      {/* Advanced Weapon & Tactical View */}
      <Card className="glass-card md:col-span-2 border-l-4 border-l-purple-500 overflow-hidden relative">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`h-12 w-12 rounded bg-purple-500/10 flex items-center justify-center border ${weaponReady ? 'border-purple-500 animate-pulse' : 'border-white/10'}`}>
              <Shield className={`h-6 w-6 ${weaponReady ? 'text-purple-500' : 'text-white/20'}`} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">SAPS-Z88 Sidearm Link</p>
              <p className={`text-sm font-headline italic tracking-tighter ${weaponReady ? 'text-white' : 'text-white/40'}`}>
                {weaponReady ? 'WEAPON_STOWED | SAFETY_ON' : 'WEAPON_ACTIVE | SAFETY_OFF'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-[8px] font-bold text-muted-foreground uppercase mb-1">Backup ETA</p>
              <p className="text-xl font-headline text-primary italic">1m 42s</p>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div className="text-center">
              <Flame className="h-5 w-5 text-accent mx-auto mb-1 animate-bounce" />
              <p className="text-[8px] font-bold text-accent uppercase">Heist Alert</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
