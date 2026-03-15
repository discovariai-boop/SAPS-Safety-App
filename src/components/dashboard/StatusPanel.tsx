"use client"

import React, { useState, useEffect } from 'react';
import { Shield, MapPin, Activity, Award, User, Zap, Camera, Bell, HeartPulse, Brain } from 'lucide-react';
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
  const [wellnessStatus, setWellnessStatus] = useState("Peak Performance");
  const { toast } = useToast();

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
      description: "Blockchain-hashed location blast sent. Bodycam forced LIVE.",
    });
    setStatus("OfficerDown" as any);
    setBodycamActive(true);
  };

  return (
    <Card className="glass-card overflow-hidden border-primary/20 shadow-[0_0_20px_rgba(23,137,255,0.1)]">
      <CardContent className="p-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-20 w-20 rounded-2xl bg-primary/20 flex items-center justify-center border-2 border-primary/40 relative shadow-xl overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
            <User className="h-10 w-10 text-primary z-10" />
            <div className={`absolute bottom-0 right-0 h-5 w-5 rounded-full border-4 border-background z-20 ${status === "Standby" ? "bg-green-500" : status === "Enroute" ? "bg-orange-500" : "bg-blue-500"}`} />
          </div>
          <div className="space-y-1">
            <h2 className="font-headline text-2xl text-white tracking-tighter uppercase italic">{OFFICER_PROFILE.name}</h2>
            <p className="text-muted-foreground text-xs font-mono font-bold tracking-widest">{OFFICER_PROFILE.rank} | {OFFICER_PROFILE.id}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge className="bg-green-500/20 text-green-400 border-none text-[8px] font-black uppercase tracking-widest">
                <HeartPulse className="h-2 w-2 mr-1" /> Vital Link: Active
              </Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-primary/40 transition-colors group cursor-default">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Award className="h-4 w-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">PoW Compliance</span>
            </div>
            <p className="text-3xl font-black font-headline group-hover:scale-110 transition-transform origin-left">{pow}</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-accent/40 transition-colors group cursor-default">
            <div className="flex items-center gap-2 text-accent mb-2">
              <Activity className="h-4 w-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">Mission Status</span>
            </div>
            <p className="text-xl font-black font-headline text-white truncate group-hover:scale-110 transition-transform origin-left uppercase italic">{status}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
              <span className="text-muted-foreground">Officer Wellness Index</span>
              <span className="text-primary">{wellnessStatus}</span>
            </div>
            <Progress value={92} className="h-2 bg-white/5" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant={bodycamActive ? "destructive" : "outline"} 
              className={`h-14 flex-1 gap-2 font-black uppercase text-[10px] tracking-widest shadow-xl ${bodycamActive ? 'animate-pulse' : 'glass-morphism border-white/10'}`}
              onClick={() => setBodycamActive(!bodycamActive)}
            >
              <Camera className="h-5 w-5" />
              {bodycamActive ? "CAM_LIVE" : "START_BODYCAM"}
            </Button>
            <Button 
              variant="outline"
              className="h-14 flex-1 gap-2 font-black uppercase text-[10px] tracking-widest border-accent/30 text-accent hover:bg-accent/10 glass-morphism shadow-xl"
              onClick={() => toast({ title: "Evidence Tagged", description: "Metadata hashed to provincial blockchain." })}
            >
              <Zap className="h-5 w-5" />
              EVIDENCE_TAG
            </Button>
          </div>

          <Button 
            className="w-full h-14 bg-red-600 hover:bg-red-700 font-black uppercase tracking-tighter text-sm gap-3 shadow-[0_0_30px_rgba(239,68,68,0.3)] transition-all active:scale-95"
            onClick={handlePanic}
          >
            <Bell className="h-5 w-5" />
            SILENT_PANIC_PROTOCOL
          </Button>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10">
          <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4 text-center">Deployment Mode</p>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant={status === "Standby" ? "default" : "secondary"} 
              className={`flex-1 text-[10px] font-black h-10 uppercase tracking-widest transition-all ${status === "Standby" ? 'shadow-[0_0_15px_rgba(23,137,255,0.4)]' : ''}`}
              onClick={() => setStatus("Standby" as any)}
            >
              Standby
            </Button>
            <Button 
              variant={status === "Patrolling" ? "default" : "secondary"} 
              className={`flex-1 text-[10px] font-black h-10 uppercase tracking-widest transition-all ${status === "Patrolling" ? 'shadow-[0_0_15px_rgba(23,137,255,0.4)]' : ''}`}
              onClick={() => setStatus("Patrolling" as any)}
            >
              Patrol
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
