"use client"

import React, { useState, useEffect, useRef } from 'react';
import { Camera, Radio, Share2, ShieldAlert, Zap, Mic, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export function BodycamView() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [time, setTime] = useState(new Date());
  const [aiCoachMsg, setAiCoachMsg] = useState("Monitoring de-escalation status...");
  const [safetyLevel, setSafetyLevel] = useState(100);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate AI Coach feedback
  useEffect(() => {
    if (isStreaming) {
      const msgs = [
        "Suspect agitated – maintain 2m distance",
        "Clear vocal commands detected",
        "Suspect reaching for pocket – use caution",
        "Environment: Low light, multiple exits",
        "Vocal tone: Assertive but professional"
      ];
      let i = 0;
      const interval = setInterval(() => {
        setAiCoachMsg(msgs[i % msgs.length]);
        setSafetyLevel(prev => Math.max(20, prev - (Math.random() * 10)));
        i++;
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isStreaming]);

  return (
    <Card className="glass-card overflow-hidden h-full flex flex-col border-primary/20">
      <CardHeader className="p-4 flex flex-row items-center justify-between border-b border-white/10 bg-black/20">
        <div className="flex items-center gap-2">
          <Camera className={`h-5 w-5 ${isRecording ? 'text-red-500 animate-pulse' : 'text-primary'}`} />
          <div className="flex flex-col">
            <CardTitle className="text-sm font-headline tracking-tight uppercase">Tactical Bodycam Feed</CardTitle>
            <span className="text-[10px] text-muted-foreground font-mono">ID: SAPS-CAM-7729-10</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isStreaming && (
            <Badge variant="outline" className="text-red-500 border-red-500 animate-pulse bg-red-500/10">
              LIVE TO COMMAND
            </Badge>
          )}
          <Badge variant="secondary" className="text-[10px] font-mono">
            UPLINK: 5G_SECURE
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-0 flex-1 relative bg-black flex items-center justify-center min-h-[350px]">
        {/* Simulated Camera Feed */}
        <div 
          className="absolute inset-0 opacity-60 bg-cover bg-center grayscale contrast-125"
          style={{ backgroundImage: 'url(https://picsum.photos/seed/police-stream/800/600)' }}
          data-ai-hint="police dashcam stream"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        
        {/* HUD Elements */}
        <div className="absolute top-4 left-4 font-mono text-[10px] text-white/90 space-y-1 bg-black/40 p-2 rounded backdrop-blur-sm">
          <div className="flex items-center gap-1">
            <div className={`h-2 w-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-white/40'}`} />
            REC [●] {time.toLocaleTimeString()}
          </div>
          <div>GPS: 23.9045° S, 29.4688° E</div>
          <div>BATT: 84% • SIGNAL: HIGH</div>
        </div>

        {/* AI De-escalation Overlay */}
        <div className="absolute top-4 right-4 w-48 space-y-2">
          <div className="glass-morphism p-2 rounded border-primary/30 text-[10px]">
            <p className="text-primary font-bold uppercase mb-1 flex items-center gap-1">
              <Zap className="h-3 w-3" /> AI Tactical Coach
            </p>
            <p className="text-white/80 italic leading-tight">
              "{aiCoachMsg}"
            </p>
          </div>
          <div className="glass-morphism p-2 rounded border-white/10 text-[10px]">
            <p className="text-muted-foreground uppercase mb-1">Safety Index</p>
            <Progress value={safetyLevel} className="h-1" />
          </div>
        </div>

        {/* Bodycam Status Overlay */}
        <div className="z-10 text-center">
          {!isStreaming && !isRecording ? (
            <div className="space-y-4 px-8">
              <p className="text-white/40 text-sm italic">Bodycam Standby - Awaiting Dispatch Activation</p>
              <Button onClick={() => { setIsStreaming(true); setIsRecording(true); }} className="bg-primary hover:bg-primary/90 w-full gap-2">
                <Radio className="h-4 w-4" /> Initialize Provincial Uplink
              </Button>
            </div>
          ) : (
            <div className="absolute bottom-20 inset-x-0 flex justify-center">
               <div className="bg-red-500/20 px-4 py-1 rounded-full border border-red-500/50 flex items-center gap-2 animate-pulse">
                  <Mic className="h-3 w-3 text-red-500" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Audio Bridge Active</span>
               </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="absolute bottom-4 inset-x-4 flex gap-2">
          <Button size="sm" variant="destructive" className="flex-1 gap-2 shadow-lg h-10 uppercase text-xs font-bold border-red-500/50">
            <ShieldAlert className="h-4 w-4" />
            Officer Down
          </Button>
          <Button size="sm" variant="secondary" className="flex-1 gap-2 shadow-lg h-10 uppercase text-xs font-bold glass-morphism border-white/10" onClick={() => setIsStreaming(!isStreaming)}>
            <Share2 className="h-4 w-4" />
            Tag Evidence
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
