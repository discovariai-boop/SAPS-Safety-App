"use client"

import React, { useState, useEffect } from 'react';
import { Camera, Radio, Share2, ShieldAlert, Zap, Mic, BrainCircuit, Languages, Lock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { tacticalCopilotAdvice, type TacticalCopilotOutput } from '@/ai/flows/tactical-copilot-flow';
import { scanEmotionalIntelligence, type EmotionalIntelligenceOutput } from '@/ai/flows/emotional-intelligence-scanner-flow';

export function BodycamView() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [time, setTime] = useState(new Date());
  const [tacticalData, setTacticalData] = useState<TacticalCopilotOutput | null>(null);
  const [eqData, setEqData] = useState<EmotionalIntelligenceOutput | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [translation, setTranslation] = useState("Suspect: I wasn't even there! [Translated from Sepedi]");

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isStreaming) {
      const fetchData = async () => {
        setLoadingAdvice(true);
        try {
          const [tactical, eq] = await Promise.all([
            tacticalCopilotAdvice({
              officerVitals: { heartRate: 85, stressLevel: 42 },
              environmentData: { 
                location: "Polokwane CBD", 
                incidentType: "High-Risk Stop", 
                threatLevel: 65, 
                suspectCount: 2 
              },
              citizenAudioSnippet: "I didn't do anything! Why are you stopping me?"
            }),
            scanEmotionalIntelligence({
              audioSnippet: "I didn't do anything! Why are you stopping me?",
              visualCues: "Rapid blinking, hand tremors, dilated pupils"
            })
          ]);
          setTacticalData(tactical);
          setEqData(eq);
        } catch (e) {
          console.error(e);
        } finally {
          setLoadingAdvice(false);
        }
      };

      fetchData();
      const interval = setInterval(fetchData, 12000);
      return () => clearInterval(interval);
    }
  }, [isStreaming]);

  return (
    <Card className="glass-card overflow-hidden h-full flex flex-col border-primary/20 shadow-[0_0_30px_rgba(23,137,255,0.1)]">
      <CardHeader className="p-4 flex flex-row items-center justify-between border-b border-white/10 bg-black/40">
        <div className="flex items-center gap-2">
          <Camera className={`h-5 w-5 ${isRecording ? 'text-red-500 animate-pulse' : 'text-primary'}`} />
          <div className="flex flex-col">
            <CardTitle className="text-sm font-headline tracking-tight uppercase">Quantum-Hashed Bodycam</CardTitle>
            <span className="text-[10px] text-muted-foreground font-mono">ID: SAPS-X-772910 [BLOCKCHAIN_SYNCED]</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isStreaming && (
            <Badge variant="outline" className="text-red-500 border-red-500 animate-pulse bg-red-500/10">
              LIVE TO PREMIER
            </Badge>
          )}
          <Badge variant="secondary" className="text-[10px] font-mono flex items-center gap-1">
            <Lock className="h-3 w-3" /> E2EE_UPLINK
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-0 flex-1 relative bg-black flex items-center justify-center min-h-[450px]">
        <div 
          className="absolute inset-0 opacity-70 bg-cover bg-center grayscale contrast-125 brightness-75"
          style={{ backgroundImage: 'url(https://picsum.photos/seed/police-stream-2026/800/600)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        
        {/* HUD Elements */}
        <div className="absolute top-4 left-4 font-mono text-[10px] text-white/90 space-y-1 bg-black/60 p-3 rounded backdrop-blur-md border border-white/5">
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-white/40'}`} />
            REC [●] {time.toLocaleTimeString()}
          </div>
          <div className="flex items-center gap-2">
            <Languages className="h-3 w-3 text-accent" />
            <span className="text-accent font-bold">TRANSLATION_MODE: SEPEDI_ACTIVE</span>
          </div>
          <div>GPS: 23.9045° S, 29.4688° E [PRECISION: 0.1m]</div>
        </div>

        {/* Translation Subtitles */}
        <div className="absolute bottom-24 inset-x-0 flex justify-center px-8 z-20">
          <div className="bg-black/80 backdrop-blur-xl px-6 py-3 rounded-full border border-accent/30 shadow-2xl animate-in fade-in slide-in-from-bottom-2">
            <p className="text-white text-xs italic font-medium tracking-wide">
              {translation}
            </p>
          </div>
        </div>

        {/* AI Overlays */}
        <div className="absolute top-4 right-4 w-64 space-y-3">
          <div className="glass-morphism p-3 rounded-xl border-primary/30 shadow-2xl">
            <p className="text-primary font-bold uppercase mb-2 flex items-center gap-2 text-xs">
              <Zap className="h-4 w-4" /> Tactical Copilot
            </p>
            {loadingAdvice ? (
              <div className="space-y-2">
                <div className="h-2 w-full bg-white/5 rounded animate-pulse" />
                <div className="h-2 w-3/4 bg-white/5 rounded animate-pulse" />
              </div>
            ) : tacticalData ? (
              <div className="space-y-3">
                <p className="text-white/90 text-[11px] leading-tight font-medium">"{tacticalData.advice}"</p>
                <div className="bg-primary/20 p-2 rounded-lg border border-primary/40">
                   <p className="text-[9px] font-bold text-primary uppercase mb-1">AI Recommendation</p>
                   <p className="text-white text-xs font-black tracking-tighter">{tacticalData.recommendedAction.replace('_', ' ')}</p>
                </div>
              </div>
            ) : (
              <p className="text-white/40 italic text-[10px]">Analyzing scene telemetry...</p>
            )}
          </div>
          
          {eqData && (
            <div className="glass-morphism p-3 rounded-xl border-purple-500/40 shadow-2xl">
              <p className="text-purple-400 font-bold uppercase mb-2 flex items-center gap-2 text-xs">
                <BrainCircuit className="h-4 w-4" /> EQ Scanner
              </p>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-muted-foreground uppercase">Dominant:</span>
                  <span className="text-purple-400 font-black uppercase italic">{eqData.dominantEmotion}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <p className="text-[8px] text-muted-foreground uppercase">Agitation</p>
                    <div className="flex items-center gap-2">
                      <Progress value={eqData.agitationLevel} className="h-1 bg-white/10" />
                      <span className="text-[8px] text-white font-mono">{eqData.agitationLevel}%</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[8px] text-muted-foreground uppercase">Deception</p>
                    <div className="flex items-center gap-2">
                      <Progress value={eqData.deceptionLikelihood} className="h-1 bg-white/10" />
                      <span className="text-[8px] text-white font-mono">{eqData.deceptionLikelihood}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="absolute bottom-6 inset-x-6 flex gap-3">
          <Button size="lg" variant="destructive" className="flex-1 gap-2 shadow-[0_0_20px_rgba(239,68,68,0.3)] h-12 uppercase text-xs font-black border-red-500/50">
            <ShieldAlert className="h-5 w-5" />
            Silent Panic
          </Button>
          <Button size="lg" variant="secondary" className="flex-1 gap-2 shadow-lg h-12 uppercase text-xs font-black glass-morphism border-white/20" onClick={() => setIsStreaming(!isStreaming)}>
            <Share2 className="h-5 w-5" />
            Tag Suspect
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
