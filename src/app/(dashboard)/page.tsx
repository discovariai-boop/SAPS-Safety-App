"use client"

import React from 'react';
import { StatusPanel } from '@/components/dashboard/StatusPanel';
import { IncidentFeed } from '@/components/dashboard/IncidentFeed';
import { BodycamView } from '@/components/dashboard/BodycamView';
import { VoiceController } from '@/components/dashboard/VoiceController';
import { TacticalHUD } from '@/components/dashboard/TacticalHUD';
import { DroneControl } from '@/components/dashboard/DroneControl';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Shield, Zap, Target, BrainCircuit } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Tactical Status Banner */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card border-l-4 border-l-primary">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Shield Status</p>
              <p className="font-headline font-bold text-white uppercase italic tracking-tighter">Operational</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-l-4 border-l-accent">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
              <Target className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Threat Level</p>
              <p className="font-headline font-bold text-accent uppercase italic tracking-tighter">Normal</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-l-4 border-l-purple-500">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-purple-500/10 flex items-center justify-center">
              <BrainCircuit className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Tactical Copilot</p>
              <p className="font-headline font-bold text-purple-400 uppercase italic tracking-tighter">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-l-4 border-l-green-500">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-green-500/10 flex items-center justify-center">
              <Zap className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Efficiency</p>
              <p className="font-headline font-bold text-green-500 uppercase italic tracking-tighter">94%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Officer Status & Futuristic HUD */}
        <div className="space-y-6">
          <StatusPanel />
          <TacticalHUD />
          <DroneControl />
        </div>

        {/* Center/Right Column: Live Bodycam & Incidents */}
        <div className="xl:col-span-2 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <BodycamView />
              
              {/* Interactive Tactical Map Overlay */}
              <Card className="glass-card h-[400px] relative overflow-hidden group">
                <CardHeader className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/80 to-transparent">
                  <CardTitle className="text-xs font-headline flex items-center gap-2 uppercase tracking-widest">
                    <Target className="h-4 w-4 text-primary animate-pulse" />
                    Holographic Tactical Map
                  </CardTitle>
                </CardHeader>
                <div 
                  className="absolute inset-0 bg-cover bg-center grayscale contrast-125 brightness-50 opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                  style={{ backgroundImage: 'url(https://picsum.photos/seed/map/1200/800)' }}
                  data-ai-hint="tactical satellite map"
                />
                
                {/* HUD Grid Overlay */}
                <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 pointer-events-none opacity-20">
                  {Array.from({length: 100}).map((_, i) => (
                    <div key={i} className="border-[0.5px] border-primary/30" />
                  ))}
                </div>

                {/* Mock Overlay UI */}
                <div className="absolute inset-0 p-12">
                   <div className="relative w-full h-full border border-primary/10 rounded-full flex items-center justify-center animate-[spin_60s_linear_infinite]">
                      <div className="w-4 h-4 bg-primary/40 rounded-full blur-sm absolute top-0" />
                   </div>
                   <div className="absolute top-1/2 left-1/3 bg-red-500/80 p-2 rounded-md shadow-[0_0_15px_rgba(239,68,68,0.8)] pulse-red cursor-pointer">
                      <Zap className="h-4 w-4 text-white" />
                      <div className="absolute -top-8 -left-4 bg-black/80 text-[8px] p-1 rounded font-mono text-white whitespace-nowrap">ACTIVE_INCIDENT: HIGH_AGITATION</div>
                   </div>
                   <div className="absolute bottom-1/4 right-1/4 bg-primary/80 p-2 rounded-md shadow-[0_0_15px_rgba(59,130,246,0.8)] cursor-pointer">
                      <Shield className="h-4 w-4 text-white" />
                      <div className="absolute -bottom-8 -left-4 bg-black/80 text-[8px] p-1 rounded font-mono text-white whitespace-nowrap">UNIT_247_LOCATED</div>
                   </div>
                </div>

                <div className="absolute bottom-4 left-4 glass-morphism p-3 rounded-lg text-[10px] space-y-1">
                  <p className="text-white font-bold uppercase tracking-tighter">Radar Status: Active</p>
                  <p className="text-muted-foreground">Nearby Units: 14 | Response: <span className="text-green-400">OPTIMAL</span></p>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <IncidentFeed />
            </div>
          </div>
        </div>
      </div>

      <VoiceController />
    </div>
  );
}
