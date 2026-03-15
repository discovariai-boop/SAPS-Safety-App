"use client"

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Radio, 
  Map as MapIcon, 
  Users, 
  Zap, 
  Activity,
  Eye,
  Siren,
  Terminal,
  Video,
  AlertCircle
} from 'lucide-react';
import { IncidentFeed } from '@/components/dashboard/IncidentFeed';
import { BodycamView } from '@/components/dashboard/BodycamView';

export default function PoliceDashboardPage() {
  const [activeFeeds, setActiveFeeds] = useState([
    { id: 'UNIT-247', officer: 'Molefe_T', status: 'At Scene', location: 'Polokwane CBD' },
    { id: 'UNIT-112', officer: 'Dlamini_S', status: 'Enroute', location: 'Seshego' },
    { id: 'UNIT-098', officer: 'Van_Wyk_J', status: 'Patrolling', location: 'Bendor' },
    { id: 'UNIT-311', officer: 'Modise_K', status: 'Standby', location: 'HQ' }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline text-white tracking-tighter uppercase italic">
            Provincial <span className="text-primary">Command</span> Post
          </h1>
          <p className="text-muted-foreground text-sm font-mono">LIMPOPO SAPS HQ - TACTICAL MULTI-FEED HUB</p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-primary text-primary px-3 py-1 font-mono animate-pulse bg-primary/5">
            HIGH ALERT: LEVEL 2
          </Badge>
          <Button variant="outline" className="gap-2 border-white/10 glass-morphism uppercase text-[10px] font-bold">
            <Radio className="h-4 w-4 text-primary" /> Broadcast to All Units
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left Stats Column */}
        <div className="xl:col-span-1 space-y-6">
          <Card className="glass-card border-l-4 border-l-primary">
            <CardHeader className="p-4 pb-0">
              <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Officer PoW Compliance</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex items-end justify-between">
                <span className="text-4xl font-headline text-white">87%</span>
                <Badge className="bg-green-500/20 text-green-400 mb-1">+2.4%</Badge>
              </div>
              <div className="mt-4 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[87%]" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-l-4 border-l-accent">
            <CardHeader className="p-4 pb-0">
              <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">AI Recognition Hits</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 bg-white/5 rounded border border-accent/20">
                  <div className="h-10 w-10 rounded bg-accent/20 flex items-center justify-center">
                    <Eye className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-white">SUSPECT: LP-992</p>
                    <p className="text-[9px] text-muted-foreground">94% Confidence - Zone 4</p>
                  </div>
                </div>
                <Button variant="ghost" className="w-full text-[10px] font-bold uppercase text-primary hover:bg-primary/10">View Analysis Queue</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="p-4 border-b border-white/5 bg-white/5">
              <CardTitle className="text-[10px] font-bold uppercase flex items-center gap-2 tracking-widest">
                <Terminal className="h-4 w-4 text-primary" /> Tactical Audit
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2 font-mono text-[9px]">
              <div className="flex justify-between text-green-400">
                <span>[SYNC] UNIT_247_BODYCAM</span>
                <span>UPLINK OK</span>
              </div>
              <div className="flex justify-between text-white/40">
                <span>[ALRT] PANIC_TRIGGER_SESHEGO</span>
                <span>RESOLVED</span>
              </div>
              <div className="flex justify-between text-accent animate-pulse">
                <span>[LIVE] HQ_AI_COACHING</span>
                <span>ACTIVE</span>
              </div>
              <div className="flex justify-between text-red-500">
                <span>[THRT] HIGH_AGITATION_DETECTION</span>
                <span>ZONE_2</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Center/Main Bodycam Grid */}
        <div className="xl:col-span-3 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-headline text-lg uppercase tracking-tighter italic flex items-center gap-2">
              <Video className="h-5 w-5 text-primary" /> Live Bodycam <span className="text-primary">Multiplex</span>
            </h3>
            <Badge variant="outline" className="font-mono text-[10px]">4 ACTIVE STREAMS</Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Primary Main Feed */}
            <div className="lg:col-span-1">
              <BodycamView />
            </div>

            {/* Grid of Secondary Feeds */}
            <div className="grid grid-cols-2 gap-4">
              {activeFeeds.slice(1).map((feed) => (
                <Card key={feed.id} className="glass-card overflow-hidden group border-white/5 hover:border-primary/30 transition-all">
                  <div className="relative aspect-video bg-black flex items-center justify-center">
                    <div 
                      className="absolute inset-0 opacity-40 bg-cover bg-center grayscale group-hover:scale-110 transition-transform duration-1000"
                      style={{ backgroundImage: `url(https://picsum.photos/seed/${feed.id}/400/225)` }}
                      data-ai-hint="police bodycam thumbnail"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute top-2 left-2 flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                      <span className="text-[8px] font-mono text-white/70">{feed.id}</span>
                    </div>
                    <div className="z-10 text-center scale-75 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="outline" className="h-8 glass-morphism text-[8px] uppercase font-bold">Switch Primary</Button>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-white uppercase italic">{feed.officer}</span>
                        <span className="text-[8px] text-muted-foreground uppercase">{feed.location}</span>
                      </div>
                      <Badge className="text-[8px] h-4 bg-white/10 uppercase border-none">{feed.status}</Badge>
                    </div>
                  </div>
                </Card>
              ))}
              <Card className="glass-card flex flex-col items-center justify-center border-dashed border-2 border-white/5 opacity-40 hover:opacity-100 cursor-pointer transition-opacity">
                 <Users className="h-6 w-6 text-muted-foreground mb-2" />
                 <span className="text-[9px] font-bold uppercase tracking-widest">Connect Backup Feed</span>
              </Card>
            </div>
          </div>

          {/* Tactical Map Overlay Summary */}
          <Card className="glass-card h-32 relative overflow-hidden flex items-center justify-center group">
             <div 
               className="absolute inset-0 bg-cover bg-center grayscale brightness-50 contrast-125 opacity-20 group-hover:opacity-40 transition-opacity"
               style={{ backgroundImage: 'url(https://picsum.photos/seed/map-summary/1200/400)' }}
               data-ai-hint="tactical map layout"
             />
             <div className="z-10 flex gap-12 items-center">
                <div className="text-center">
                   <p className="text-2xl font-headline text-white italic tracking-tighter">04</p>
                   <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest">Active Ops</p>
                </div>
                <div className="h-8 w-px bg-white/10" />
                <div className="text-center">
                   <p className="text-2xl font-headline text-primary italic tracking-tighter">14</p>
                   <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest">Units Ready</p>
                </div>
                <div className="h-8 w-px bg-white/10" />
                <div className="text-center">
                   <p className="text-2xl font-headline text-accent italic tracking-tighter">3m 12s</p>
                   <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest">Avg Response</p>
                </div>
             </div>
             <div className="absolute bottom-2 right-3 flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest">Global Tactical Link: Encrypted</span>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
