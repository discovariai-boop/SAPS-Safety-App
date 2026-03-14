
"use client"

import React from 'react';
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
  Terminal
} from 'lucide-react';
import { IncidentFeed } from '@/components/dashboard/IncidentFeed';
import { BodycamView } from '@/components/dashboard/BodycamView';

export default function PoliceDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline text-white tracking-tighter uppercase italic">
            Provincial <span className="text-primary">Command</span> Room
          </h1>
          <p className="text-muted-foreground text-sm font-mono">SAPS LIMPOPO PROVINCIAL HEADQUARTERS - SECURE UPLINK ACTIVE</p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-primary text-primary px-3 py-1 font-mono animate-pulse">
            HIGH ALERT: LEVEL 2
          </Badge>
          <Button variant="outline" className="gap-2 border-white/10 glass-morphism">
            <Radio className="h-4 w-4" /> Broadcast to All Units
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left Stats Column */}
        <div className="xl:col-span-1 space-y-6">
          <Card className="glass-card border-l-4 border-l-primary">
            <CardHeader className="p-4 pb-0">
              <CardTitle className="text-xs font-headline uppercase text-muted-foreground">Officer PoW Compliance</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex items-end justify-between">
                <span className="text-4xl font-headline text-white">87%</span>
                <Badge className="bg-green-500/20 text-green-400 mb-1">+2.4% vs last week</Badge>
              </div>
              <div className="mt-4 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[87%]" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-l-4 border-l-accent">
            <CardHeader className="p-4 pb-0">
              <CardTitle className="text-xs font-headline uppercase text-muted-foreground">AI Suspect Matches</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-4 p-2 bg-white/5 rounded border border-white/10">
                <div className="h-10 w-10 rounded bg-accent/20 flex items-center justify-center">
                  <Eye className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">MATCH: LP-992</p>
                  <p className="text-[10px] text-muted-foreground">94.2% Confidence - Polokwane CBD</p>
                </div>
              </div>
              <Button variant="ghost" className="w-full text-xs text-primary hover:text-primary hover:bg-primary/10">View Recognition Log</Button>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="p-4 border-b border-white/5">
              <CardTitle className="text-xs font-headline uppercase flex items-center gap-2">
                <Terminal className="h-4 w-4 text-primary" /> System Audit
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3 font-mono text-[10px]">
              <div className="flex justify-between text-green-400">
                <span>[SYNC] DB_PROV_INCIDENTS</span>
                <span>OK</span>
              </div>
              <div className="flex justify-between text-white/40">
                <span>[AUTH] CMD_MOLEFE LOGIN</span>
                <span>12:44:02</span>
              </div>
              <div className="flex justify-between text-accent">
                <span>[ALRT] SOS_TRIGGER_ZONE_4</span>
                <span>ACTIVE</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Center Map & Bodycam Column */}
        <div className="xl:col-span-2 space-y-6">
          <Card className="glass-card h-[450px] relative overflow-hidden">
             <div className="absolute inset-0 bg-cover bg-center grayscale contrast-125 brightness-50" style={{ backgroundImage: 'url(https://picsum.photos/seed/heatmap/1200/800)' }} />
             <div className="absolute inset-0 bg-primary/5 mix-blend-overlay" />
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[300px] h-[300px] border border-primary/20 rounded-full animate-pulse flex items-center justify-center">
                   <div className="w-[150px] h-[150px] border border-primary/40 rounded-full animate-ping" />
                </div>
             </div>
             
             {/* Map Controls */}
             <div className="absolute top-4 right-4 flex flex-col gap-2">
                <Button size="icon" variant="secondary" className="glass-morphism h-8 w-8"><Zap className="h-4 w-4" /></Button>
                <Button size="icon" variant="secondary" className="glass-morphism h-8 w-8"><Users className="h-4 w-4" /></Button>
                <Button size="icon" variant="secondary" className="glass-morphism h-8 w-8"><Siren className="h-4 w-4" /></Button>
             </div>

             <div className="absolute bottom-4 left-4 right-4 glass-morphism p-3 rounded-lg flex justify-between items-center">
                <div className="flex gap-4">
                   <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-destructive shadow-[0_0_10px_red]" />
                      <span className="text-[10px] text-white font-bold uppercase tracking-widest">Active SOS</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-primary shadow-[0_0_10px_blue]" />
                      <span className="text-[10px] text-white font-bold uppercase tracking-widest">On-Duty Units</span>
                   </div>
                </div>
                <span className="text-[10px] font-mono text-white/50">GRID: 23.9045S, 29.4688E</span>
             </div>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <BodycamView />
            <Card className="glass-card bg-black/40 flex flex-col">
              <CardHeader className="p-3 border-b border-white/10">
                <CardTitle className="text-xs font-headline uppercase flex items-center gap-2">
                  <Activity className="h-4 w-4 text-green-500" /> Responder Uplink 02
                </CardTitle>
              </CardHeader>
              <div className="flex-1 flex items-center justify-center text-muted-foreground text-xs italic">
                Awaiting Incident Activation...
              </div>
            </Card>
          </div>
        </div>

        {/* Right Incident Column */}
        <div className="xl:col-span-1 space-y-6">
          <IncidentFeed />
          <Button className="w-full bg-accent hover:bg-accent/90 h-12 font-headline uppercase tracking-widest text-white shadow-lg shadow-accent/20">
            Export Provincial Report
          </Button>
        </div>
      </div>
    </div>
  );
}
