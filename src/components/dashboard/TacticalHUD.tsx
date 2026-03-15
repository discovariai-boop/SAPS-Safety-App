"use client"

import React, { useState, useEffect } from 'react';
import { Target, Zap, ShieldAlert, Activity, Crosshair, BrainCircuit } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export function TacticalHUD() {
  const [threatRadar, setThreatRadar] = useState(24);
  const [hr, setHr] = useState(72);
  const [emotionalState, setEmotionalState] = useState("Neutral");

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
              <ShieldAlert className="h-4 w-4 text-primary" /> Vital Shield Active
            </h3>
            <Badge className="bg-primary/20 text-primary border-none text-[8px]">SYNCED: WATCH_S04</Badge>
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-headline italic tracking-tighter text-white">{Math.round(hr)}</span>
            <span className="text-[10px] text-muted-foreground font-mono mb-2 uppercase">BPM</span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[8px] font-bold text-white/50 uppercase">
              <span>Stress Index</span>
              <span>LOW</span>
            </div>
            <Progress value={35} className="h-1 bg-white/5" />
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
              <Zap className="h-4 w-4 text-accent" /> Threat Radar
            </h3>
            <Badge className={threatRadar > 50 ? "bg-destructive animate-pulse" : "bg-accent/20 text-accent border-none text-[8px]"}>
              {threatRadar > 50 ? "HIGH RISK" : "NORMAL"}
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

      {/* Emotional Intelligence Scanner */}
      <Card className="glass-card md:col-span-2 border-l-4 border-l-purple-500">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                <BrainCircuit className="h-6 w-6 text-purple-500" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">EQ Scanner: Suspect 01</p>
                <p className="text-sm font-headline text-white italic tracking-tighter">AGITATED - DECEPTION PROBABILITY 64%</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[8px] font-mono text-purple-400">LIVE SPECTROGRAM ACTIVE</p>
              <div className="flex gap-0.5 mt-1 h-4">
                {Array.from({length: 12}).map((_, i) => (
                  <div 
                    key={i} 
                    className="w-1 bg-purple-500/50 rounded-full animate-bounce" 
                    style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
