"use client"

import React from 'react';
import { AlertCircle, Clock, MapPin, Video, ChevronRight, Siren, Camera } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MOCK_INCIDENTS } from '@/app/lib/mock-data';

export function IncidentFeed() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <h3 className="font-headline text-lg flex items-center gap-2 uppercase tracking-tighter italic">
          <Siren className="h-5 w-5 text-accent" />
          Live <span className="text-accent">SOS</span> Stream
        </h3>
        <Badge variant="outline" className="border-accent text-accent animate-pulse bg-accent/5 font-mono text-[10px]">
          2 CRITICAL
        </Badge>
      </div>

      {MOCK_INCIDENTS.map((incident) => (
        <Card key={incident.id} className="glass-card border-l-4 border-l-accent hover:bg-white/5 transition-all group cursor-pointer border-white/5">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest block mb-1 font-mono">
                  {incident.id}
                </span>
                <h4 className="font-headline text-white group-hover:text-primary transition-colors uppercase text-sm italic tracking-tight">
                  {incident.type}
                </h4>
              </div>
              <Badge 
                className={
                  incident.severity >= 4 
                    ? "bg-destructive text-destructive-foreground animate-pulse" 
                    : "bg-accent text-white"
                }
              >
                S{incident.severity}
              </Badge>
            </div>

            <div className="space-y-1.5 text-[11px] text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span className="truncate">{incident.location} ({incident.distance})</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" />
                <span>Reported {new Date(incident.timestamp).toLocaleTimeString()}</span>
              </div>
              {incident.status === 'Active' && (
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Camera className="h-3.5 w-3.5 animate-pulse" />
                  <span className="uppercase tracking-tighter">Live Bodycam Active</span>
                </div>
              )}
            </div>

            <p className="text-xs line-clamp-2 mb-4 text-white/70 italic leading-relaxed">
              "{incident.description}"
            </p>

            <div className="flex gap-2">
              <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 uppercase font-bold text-[10px] h-9">
                Accept Incident
              </Button>
              <Button size="sm" variant="outline" className="px-3 border-white/10 hover:border-primary/50 transition-colors">
                <Video className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="px-2 hover:text-primary">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
