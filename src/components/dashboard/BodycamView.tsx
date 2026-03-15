"use client"

import React, { useState, useEffect } from 'react';
import { Camera, Radio, Share2, ShieldAlert, Zap, Mic, BrainCircuit } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { tacticalCopilotAdvice, type TacticalCopilotOutput } from '@/ai/flows/tactical-copilot-flow';

export function BodycamView() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [time, setTime] = useState(new Date());
  const [tacticalData, setTacticalData] = useState<TacticalCopilotOutput | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate AI Tactical Copilot periodic feedback
  useEffect(() => {
    if (isStreaming) {
      const getAdvice = async () => {
        setLoadingAdvice(true);
        try {
          const result = await tacticalCopilotAdvice({
            officerVitals: { heartRate: 85, stressLevel: 42 },
            environmentData: { 
              location: "Polokwane CBD", 
              incidentType: "High-Risk Stop", 
              threatLevel: 65, 
              suspectCount: 2 
            },
            citizenAudioSnippet: "I didn't do anything! Why are you stopping me?"
          });
          setTacticalData(result);
        } catch (e) {
          console.error(e);
        } finally {
          setLoadingAdvice(false);
        }
      };

      getAdvice();
      const interval = setInterval(getAdvice, 10000);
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
      
      <CardContent className="p-0 flex-1 relative bg-black flex items-center justify-center min-h-[400px]">
        {/* Simulated Camera Feed */}
        <div 
          className="absolute inset-0 opacity-60 bg-cover bg-center grayscale contrast-125"
          style={{ backgroundImage: 'url(https://picsum.photos/seed/police-stream/800/600)' }}
          data-ai-hint="police dashcam stream"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        
        {/* AR Overlay Layer */}
        {isStreaming && (
          <div className="absolute inset-0 pointer-events-none border-[20px] border-primary/5">
             <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2">
                <div className="h-8 w-8 border-2 border-red-500 rounded-sm animate-ping" />
                <Badge className="mt-2 bg-red-500 text-white text-[8px] border-none">SUSPECT_ALPHA</Badge>
             </div>
          </div>
        )}

        {/* HUD Elements */}
        <div className="absolute top-4 left-4 font-mono text-[10px] text-white/90 space-y-1 bg-black/40 p-2 rounded backdrop-blur-sm">
          <div className="flex items-center gap-1">
            <div className={`h-2 w-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-white/40'}`} />
            REC [●] {time.toLocaleTimeString()}
          </div>
          <div>GPS: 23.9045° S, 29.4688° E</div>
          <div>BATT: 84% • SIGNAL: HIGH</div>
        </div>

        {/* AI Tactical Copilot Overlay */}
        <div className="absolute top-4 right-4 w-56 space-y-2">
          <div className="glass-morphism p-2 rounded border-primary/30 text-[10px]">
            <p className="text-primary font-bold uppercase mb-1 flex items-center gap-1">
              <Zap className="h-3 w-3" /> AI Tactical Copilot
            </p>
            {loadingAdvice ? (
              <p className="text-white/40 animate-pulse">Analyzing scene telemetry...</p>
            ) : tacticalData ? (
              <div className="space-y-2">
                <p className="text-white/80 italic leading-tight">"{tacticalData.advice}"</p>
                <div className="bg-primary/10 p-1.5 rounded border border-primary/20">
                   <p className="text-[8px] font-bold text-primary uppercase">Recommendation</p>
                   <p className="text-white font-bold">{tacticalData.recommendedAction.replace('_', ' ')}</p>
                </div>
              </div>
            ) : (
              <p className="text-white/40 italic">Standby for tactical analysis...</p>
            )}
          </div>
          
          {tacticalData && (
            <div className="glass-morphism p-2 rounded border-purple-500/30 text-[10px]">
              <p className="text-purple-500 font-bold uppercase mb-1 flex items-center gap-1">
                <BrainCircuit className="h-3 w-3" /> EQ Scanner
              </p>
              <div className="grid grid-cols-2 gap-2 mt-1">
                 <div>
                    <p className="text-[8px] text-muted-foreground uppercase">Agitation</p>
                    <Progress value={tacticalData.emotionalIntelligence.suspectAgitation} className="h-1" />
                 </div>
                 <div>
                    <p className="text-[8px] text-muted-foreground uppercase">Deception</p>
                    <Progress value={tacticalData.emotionalIntelligence.deceptiveLikelihood} className="h-1" />
                 </div>
              </div>
            </div>
          )}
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
