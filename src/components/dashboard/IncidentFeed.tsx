"use client"

import React from 'react';
import { AlertCircle, Clock, MapPin, Video, ChevronRight, Siren } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MOCK_INCIDENTS } from '@/app/lib/mock-data';

export function IncidentFeed() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <h3 className="font-headline text-lg flex items-center gap-2">
          <Siren className="h-5 w-5 text-accent" />
          Live SOS Feed
        </h3>
        <Badge variant="outline" className="border-accent text-accent animate-pulse">
          2 Active
        </Badge>
      </div>

      {MOCK_INCIDENTS.map((incident) => (
        <Card key={incident.id} className="glass-card border-l-4 border-l-accent hover:bg-white/5 transition-colors group cursor-pointer">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">
                  {incident.id}
                </span>
                <h4 className="font-headline text-white group-hover:text-primary transition-colors">
                  {incident.type}
                </h4>
              </div>
              <Badge 
                className={
                  incident.severity >= 4 
                    ? "bg-destructive text-destructive-foreground" 
                    : "bg-orange-500 text-white"
                }
              >
                Severity: {incident.severity}/5
              </Badge>
            </div>

            <div className="space-y-2 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{incident.location} ({incident.distance})</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Reported {new Date(incident.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>

            <p className="text-sm line-clamp-2 mb-4 text-white/80">
              {incident.description}
            </p>

            <div className="flex gap-2">
              <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                Accept Incident
              </Button>
              <Button size="sm" variant="outline" className="px-3">
                <Video className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="px-2">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}