"use client"

import React, { useState } from 'react';
import { Navigation, Radio, Video, CloudUpload, Play, Power } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function DroneControl() {
  const [isLaunched, setIsLaunched] = useState(false);

  return (
    <Card className="glass-card border-primary/20 overflow-hidden">
      <CardHeader className="p-4 border-b border-white/5 bg-white/5">
        <div className="flex justify-between items-center">
          <CardTitle className="text-xs font-headline uppercase tracking-widest flex items-center gap-2">
            <Navigation className="h-4 w-4 text-primary" /> Drone Swarm Control
          </CardTitle>
          <Badge variant={isLaunched ? "default" : "outline"} className={isLaunched ? "bg-primary text-white" : "text-muted-foreground"}>
            {isLaunched ? "AIRBORNE" : "DOCKING"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0 relative aspect-video bg-black flex items-center justify-center">
        {isLaunched ? (
          <>
            <div 
              className="absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-50"
              style={{ backgroundImage: 'url(https://picsum.photos/seed/drone/800/600)' }}
              data-ai-hint="drone aerial view"
            />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            
            {/* HUD */}
            <div className="absolute top-4 left-4 font-mono text-[8px] text-primary space-y-1">
              <p>ALT: 45m</p>
              <p>SPD: 12km/h</p>
              <p>GPS: -23.9045, 29.4688</p>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-24 h-24 border-2 border-primary/40 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-1 h-1 bg-primary rounded-full" />
               </div>
            </div>

            <div className="absolute bottom-4 inset-x-4 flex gap-2">
              <Button size="sm" variant="secondary" className="flex-1 glass-morphism text-[8px] h-8 uppercase font-bold">Orbit Scene</Button>
              <Button size="sm" variant="secondary" className="flex-1 glass-morphism text-[8px] h-8 uppercase font-bold">Track Subject</Button>
            </div>
          </>
        ) : (
          <div className="text-center space-y-4 px-8">
            <div className="h-16 w-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto opacity-40">
              <Power className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground uppercase tracking-widest">Unit LP-DRONE-07 Standby</p>
              <Button onClick={() => setIsLaunched(true)} className="bg-primary hover:bg-primary/90 w-full gap-2 text-xs font-bold uppercase">
                <Play className="h-4 w-4" /> Launch Swarm
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
