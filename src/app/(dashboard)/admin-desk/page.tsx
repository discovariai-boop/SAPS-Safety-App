
"use client"

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Headphones, 
  Siren, 
  Clock, 
  ShieldCheck, 
  AlertTriangle,
  ArrowRight,
  PhoneCall,
  Video,
  Truck,
  Stethoscope,
  Network
} from 'lucide-react';
import { MOCK_INCIDENTS } from '@/app/lib/mock-data';

export default function AdminDeskPage() {
  const [selectedIncident, setSelectedIncident] = useState(MOCK_INCIDENTS[0]);

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline text-white tracking-tighter uppercase italic">
            Dispatch <span className="text-accent">Coordination</span> Hub
          </h1>
          <p className="text-muted-foreground text-sm font-mono">PROVINCIAL EMERGENCY COORDINATION CENTRE - SECURE HUB 01</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 glass-morphism px-4 py-2 rounded-full">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-mono text-white/70">ALL SYSTEMS NOMINAL</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 flex-1 overflow-hidden">
        {/* Incident Queue */}
        <div className="xl:col-span-4 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
          <h3 className="text-sm font-headline uppercase tracking-widest text-muted-foreground px-2">Live Incident Queue</h3>
          {MOCK_INCIDENTS.map((inc) => (
            <Card 
              key={inc.id} 
              onClick={() => setSelectedIncident(inc)}
              className={`glass-card cursor-pointer transition-all duration-300 border-l-4 ${selectedIncident.id === inc.id ? 'border-l-accent bg-accent/5 ring-1 ring-accent/20' : 'border-l-white/10'}`}
            >
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <Badge className={inc.severity >= 4 ? "bg-destructive" : "bg-accent"}>S{inc.severity}</Badge>
                    <span className="text-xs font-mono text-white/40">{inc.id}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-mono">3m ago</span>
                </div>
                <h4 className="font-headline text-white text-sm uppercase">{inc.type}</h4>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{inc.location}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Panel */}
        <div className="xl:col-span-8 space-y-6">
          <Card className="glass-card border-accent/20">
            <CardHeader className="border-b border-white/5 bg-accent/5">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <Badge variant="outline" className="text-accent border-accent text-[10px]">COORDINATION ACTIVE</Badge>
                  <CardTitle className="font-headline text-2xl text-white uppercase italic tracking-tighter">
                    {selectedIncident.type} - {selectedIncident.id}
                  </CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="gap-2 border-white/10 hover:bg-accent/10 hover:text-accent">
                    <Video className="h-4 w-4" /> Review Video
                  </Button>
                  <Button size="sm" variant="outline" className="gap-2 border-white/10 hover:bg-accent/10 hover:text-accent">
                    <PhoneCall className="h-4 w-4" /> Audio Bridge
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Citizen Report Detail</h4>
                    <p className="text-sm text-white/80 leading-relaxed bg-white/5 p-4 rounded-lg border border-white/10 italic">
                      "{selectedIncident.description}"
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                      <p className="text-[10px] text-muted-foreground uppercase">Family Notified</p>
                      <div className="flex items-center gap-2 mt-1">
                        <ShieldCheck className="h-4 w-4 text-green-500" />
                        <span className="text-sm font-bold text-white">COMPLETE</span>
                      </div>
                    </div>
                    <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                      <p className="text-[10px] text-muted-foreground uppercase">Severity Score</p>
                      <div className="flex items-center gap-2 mt-1 text-accent">
                        <AlertTriangle className="h-4 w-4" />
                        <span className="text-sm font-bold">{selectedIncident.severity * 20}% CRITICAL</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Multi-Agency Escalation</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <Button variant="outline" className="justify-between h-12 border-white/10 hover:border-primary/50 group">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded bg-primary/20 flex items-center justify-center">
                          <Truck className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-xs font-bold uppercase">Dispatch Traffic Control</span>
                      </div>
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                    </Button>
                    <Button variant="outline" className="justify-between h-12 border-white/10 hover:border-red-500/50 group">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded bg-red-500/20 flex items-center justify-center">
                          <Stethoscope className="h-4 w-4 text-red-500" />
                        </div>
                        <span className="text-xs font-bold uppercase">Summon Medical (EMS)</span>
                      </div>
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                    </Button>
                    <Button variant="outline" className="justify-between h-12 border-white/10 hover:border-accent/50 group">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded bg-accent/20 flex items-center justify-center">
                          <Network className="h-4 w-4 text-accent" />
                        </div>
                        <span className="text-xs font-bold uppercase">Notify Private Security</span>
                      </div>
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-6 border-t border-white/5 bg-white/5">
              <div className="w-full flex justify-between items-center">
                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-white/60">EST. RESPONDER ETA:</span>
                    <span className="text-primary font-bold">4m 12s</span>
                  </div>
                </div>
                <div className="flex gap-4">
                   <Button variant="ghost" className="text-white/40 hover:text-white uppercase text-xs font-bold">Close Incident</Button>
                   <Button className="bg-primary hover:bg-primary/90 px-8 uppercase font-bold tracking-widest text-xs">Assign Unit LP-311</Button>
                </div>
              </div>
            </CardFooter>
          </Card>

          {/* Tactical Tracking Mockup */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Card className="glass-card h-48 relative overflow-hidden group">
                <div className="absolute inset-0 bg-cover bg-center grayscale opacity-20" style={{ backgroundImage: 'url(https://picsum.photos/seed/track/600/300)' }} />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                   <div className="h-2 w-2 rounded-full bg-primary animate-ping" />
                   <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Responder Tracking: Unit 247</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="text-center">
                      <p className="text-2xl font-headline text-white italic tracking-tighter animate-pulse">ENROUTE</p>
                      <p className="text-[10px] text-muted-foreground uppercase">Speed: 84 km/h • Bearing: 142° SE</p>
                   </div>
                </div>
             </Card>
             <Card className="glass-card h-48 flex flex-col items-center justify-center border-dashed border-2 border-white/10">
                <Siren className="h-10 w-10 text-muted-foreground mb-2 opacity-20" />
                <p className="text-xs text-muted-foreground uppercase tracking-widest italic opacity-40">Tactical HUD Standby</p>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
