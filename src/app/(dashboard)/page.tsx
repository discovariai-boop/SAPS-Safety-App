"use client"

import React from 'react';
import { StatusPanel } from '@/components/dashboard/StatusPanel';
import { IncidentFeed } from '@/components/dashboard/IncidentFeed';
import { BodycamView } from '@/components/dashboard/BodycamView';
import { VoiceController } from '@/components/dashboard/VoiceController';
import { TacticalHUD } from '@/components/dashboard/TacticalHUD';
import { DroneControl } from '@/components/dashboard/DroneControl';
import { ARCommandCenter } from '@/components/dashboard/ARCommandCenter';
import { TrafficControlHub } from '@/components/dashboard/TrafficControlHub';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Shield, Zap, Target, BrainCircuit, Cpu, Signal } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Tactical Status Banner */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card border-l-4 border-l-primary bg-primary/5">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Cpu className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">Pre-Crime Logic</p>
              <p className="font-headline font-bold text-white uppercase italic tracking-tighter text-sm">Active Fusion</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-l-4 border-l-accent bg-accent/5">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
              <Target className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">Confidence Score</p>
              <p className="font-headline font-bold text-accent uppercase italic tracking-tighter text-sm">94.2% Accurate</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-l-4 border-l-purple-500 bg-purple-500/5">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-purple-500/10 flex items-center justify-center">
              <BrainCircuit className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">Tactical Copilot</p>
              <p className="font-headline font-bold text-purple-400 uppercase italic tracking-tighter text-sm">Voice Optimized</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-l-4 border-l-green-500 bg-green-500/5">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-green-500/10 flex items-center justify-center">
              <Signal className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">Infrastructure Link</p>
              <p className="font-headline font-bold text-green-500 uppercase italic tracking-tighter text-sm">Traffic Override</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Officer Status & Futuristic HUD */}
        <div className="space-y-6">
          <StatusPanel />
          <TacticalHUD />
          <TrafficControlHub />
          <DroneControl />
        </div>

        {/* Center/Right Column: Live Bodycam & AR Overlays */}
        <div className="xl:col-span-2 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <ARCommandCenter />
              <BodycamView />
            </div>

            <div className="lg:col-span-2 space-y-6">
              <IncidentFeed />
              
              {/* Generative AI Report Queue Simulation */}
              <Card className="glass-card border-white/5">
                <CardHeader className="p-4 border-b border-white/5">
                  <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                    <Cpu className="h-4 w-4" /> AI Report Drafts
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  <div className="p-2 bg-white/5 rounded border border-white/10">
                    <p className="text-[9px] font-bold text-white uppercase mb-1">INC-9821: Armed Robbery</p>
                    <p className="text-[8px] text-muted-foreground italic leading-tight">"Drafting formal report from bodycam V04 and officer voice note..."</p>
                    <div className="mt-2 flex justify-end gap-2">
                      <Button size="sm" variant="ghost" className="h-5 text-[7px] uppercase font-bold text-primary">Review</Button>
                      <Button size="sm" variant="ghost" className="h-5 text-[7px] uppercase font-bold text-white/40">Sync Court</Button>
                    </div>
                  </div>
                  <div className="p-2 bg-white/5 rounded border border-white/10 opacity-50">
                    <p className="text-[9px] font-bold text-white uppercase mb-1">INC-9822: Domestic</p>
                    <p className="text-[8px] text-muted-foreground italic leading-tight">"Quantum hash evidence confirmed. Waiting for resolution."</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <VoiceController />
    </div>
  );
}
