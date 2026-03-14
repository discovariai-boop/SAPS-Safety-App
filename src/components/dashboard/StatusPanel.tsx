"use client"

import React, { useState, useEffect } from 'react';
import { Shield, MapPin, Activity, Award, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { OFFICER_PROFILE } from '@/app/lib/mock-data';

export function StatusPanel() {
  const [status, setStatus] = useState(OFFICER_PROFILE.status);
  const [pow, setPow] = useState(OFFICER_PROFILE.powPoints);

  // Heartbeat simulation
  useEffect(() => {
    const interval = setInterval(() => {
      if (status === "Standby" || status === "Patrolling") {
        setPow(prev => prev + 2);
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [status]);

  return (
    <Card className="glass-card overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 relative">
            <User className="h-8 w-8 text-primary" />
            <div className={`absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-background ${status === "Standby" ? "bg-green-500" : status === "Enroute" ? "bg-orange-500" : "bg-blue-500"}`} />
          </div>
          <div>
            <h2 className="font-headline text-xl text-white">{OFFICER_PROFILE.name}</h2>
            <p className="text-muted-foreground text-sm">{OFFICER_PROFILE.rank} • {OFFICER_PROFILE.id}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/5 rounded-lg p-3 border border-white/10">
            <div className="flex items-center gap-2 text-primary mb-1">
              <Award className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">PoW Points</span>
            </div>
            <p className="text-2xl font-bold font-headline">{pow}</p>
          </div>
          <div className="bg-white/5 rounded-lg p-3 border border-white/10">
            <div className="flex items-center gap-2 text-accent mb-1">
              <Activity className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">Status</span>
            </div>
            <p className="text-lg font-bold font-headline text-white">{status}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Shift Progress</span>
            <span className="text-white">65%</span>
          </div>
          <Progress value={65} className="h-1.5" />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Button 
            variant={status === "Standby" ? "default" : "outline"} 
            className="flex-1"
            onClick={() => setStatus("Standby")}
          >
            Standby
          </Button>
          <Button 
            variant={status === "Patrolling" ? "default" : "outline"} 
            className="flex-1"
            onClick={() => setStatus("Patrolling")}
          >
            Patrol
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}