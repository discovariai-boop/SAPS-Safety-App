"use client"

import React, { useState, useEffect } from 'react';
import { Shield, MapPin, Activity, Award, User, Zap, Camera, Bell } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { OFFICER_PROFILE } from '@/app/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

export function StatusPanel() {
  const [status, setStatus] = useState(OFFICER_PROFILE.status);
  const [pow, setPow] = useState(OFFICER_PROFILE.powPoints);
  const [bodycamActive, setBodycamActive] = useState(false);
  const { toast } = useToast();

  // Heartbeat simulation
  useEffect(() => {
    const interval = setInterval(() => {
      if (status === "Standby" || status === "Patrolling") {
        setPow(prev => prev + 2);
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [status]);

  const handlePanic = () => {
    toast({
      variant: "destructive",
      title: "SILENT PANIC ACTIVATED",
      description: "Location blast sent to nearest 3 units. Command notified.",
    });
    setStatus("OfficerDown" as any);
    setBodycamActive(true);
  };

  const toggleBodycam = () => {
    setBodycamActive(!bodycamActive);
    toast({
      title: bodycamActive ? "Bodycam Stopped" : "Bodycam Started",
      description: bodycamActive ? "Footage archived for review." : "Live streaming to Provincial HQ active.",
    });
  };

  return (
    <Card className="glass-card overflow-hidden border-primary/20">
      <CardContent className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 relative">
            <User className="h-8 w-8 text-primary" />
            <div className={`absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-background ${status === "Standby" ? "bg-green-500" : status === "Enroute" ? "bg-orange-500" : "bg-blue-500"}`} />
          </div>
          <div>
            <h2 className="font-headline text-xl text-white tracking-tighter uppercase italic">{OFFICER_PROFILE.name}</h2>
            <p className="text-muted-foreground text-xs font-mono">{OFFICER_PROFILE.rank} • {OFFICER_PROFILE.id}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/5 rounded-lg p-3 border border-white/10">
            <div className="flex items-center gap-2 text-primary mb-1">
              <Award className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">PoW Points</span>
            </div>
            <p className="text-2xl font-bold font-headline">{pow}</p>
          </div>
          <div className="bg-white/5 rounded-lg p-3 border border-white/10">
            <div className="flex items-center gap-2 text-accent mb-1">
              <Activity className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Status</span>
            </div>
            <p className="text-lg font-bold font-headline text-white truncate">{status}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
              <span className="text-muted-foreground">Shift Progress</span>
              <span className="text-white">65%</span>
            </div>
            <Progress value={65} className="h-1.5" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant={bodycamActive ? "destructive" : "outline"} 
              className={`h-12 flex-1 gap-2 font-bold uppercase text-[10px] ${bodycamActive ? 'animate-pulse' : ''}`}
              onClick={toggleBodycam}
            >
              <Camera className="h-4 w-4" />
              {bodycamActive ? "REC STOP" : "START CAM"}
            </Button>
            <Button 
              variant="outline"
              className="h-12 flex-1 gap-2 font-bold uppercase text-[10px] border-accent/30 text-accent hover:bg-accent/10"
              onClick={() => toast({ title: "Tag Captured", description: "Evidence metadata logged to HQ." })}
            >
              <Zap className="h-4 w-4" />
              SMART TAG
            </Button>
          </div>

          <Button 
            className="w-full h-12 bg-red-600 hover:bg-red-700 font-black uppercase tracking-widest text-xs gap-2 shadow-lg shadow-red-900/20"
            onClick={handlePanic}
          >
            <Bell className="h-4 w-4" />
            SILENT PANIC
          </Button>
        </div>

        <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 gap-2">
          <Button 
            variant={status === "Standby" ? "default" : "secondary"} 
            className="flex-1 text-[10px] font-bold h-8 uppercase"
            onClick={() => setStatus("Standby" as any)}
          >
            Standby
          </Button>
          <Button 
            variant={status === "Patrolling" ? "default" : "secondary"} 
            className="flex-1 text-[10px] font-bold h-8 uppercase"
            onClick={() => setStatus("Patrolling" as any)}
          >
            Patrol
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
