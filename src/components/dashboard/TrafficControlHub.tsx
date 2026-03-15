"use client"

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Siren, Signal, MapPin, Navigation, ArrowRightLeft, ShieldCheck, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function TrafficControlHub() {
  const [activeOverride, setActiveOverride] = useState<string | null>(null);
  const { toast } = useToast();

  const handleTrafficOverride = (sector: string) => {
    setActiveOverride(sector);
    toast({
      title: `TRAFFIC OVERRIDE: ${sector}`,
      description: "Lights holding RED in all directions. Green-wave active for emergency units.",
    });
  };

  return (
    <Card className="glass-card border-accent/20">
      <CardHeader className="p-4 border-b border-white/5">
        <div className="flex justify-between items-center">
          <CardTitle className="text-xs font-headline uppercase tracking-widest flex items-center gap-2 text-accent">
            <Signal className="h-4 w-4" /> Infrastructure Command
          </CardTitle>
          {activeOverride && (
            <Badge className="bg-destructive animate-pulse text-[8px] uppercase">
              Override Active: {activeOverride}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="outline" 
            onClick={() => handleTrafficOverride("Junction 14")}
            className="h-16 flex flex-col items-center justify-center gap-1 border-white/10 hover:border-accent group"
          >
            <MapPin className="h-4 w-4 text-accent" />
            <span className="text-[8px] font-bold uppercase">Hold Junction 14</span>
          </Button>
          <Button 
            variant="outline" 
            onClick={() => handleTrafficOverride("N1 Exit 45")}
            className="h-16 flex flex-col items-center justify-center gap-1 border-white/10 hover:border-accent"
          >
            <Navigation className="h-4 w-4 text-accent" />
            <span className="text-[8px] font-bold uppercase">Reroute N1-45</span>
          </Button>
        </div>

        <div className="space-y-2">
          <h4 className="text-[8px] font-bold text-white/40 uppercase tracking-widest">Rapid Deployment Protocols</h4>
          <div className="grid grid-cols-1 gap-2">
            <Button variant="secondary" className="h-10 justify-between glass-morphism border-white/10 text-xs font-bold uppercase px-4 group">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" />
                Perimeter Lockdown
              </div>
              <ArrowRightLeft className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
            </Button>
            <Button variant="secondary" className="h-10 justify-between glass-morphism border-white/10 text-xs font-bold uppercase px-4 group">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-green-500" />
                Establish Safe-Zone
              </div>
              <ArrowRightLeft className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
