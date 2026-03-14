"use client"

import React, { useState, useEffect } from 'react';
import { Camera, Radio, Share2, ShieldAlert } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function BodycamView() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="glass-card overflow-hidden h-full flex flex-col">
      <CardHeader className="p-4 flex flex-row items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2">
          <Camera className="h-5 w-5 text-primary" />
          <CardTitle className="text-sm font-headline tracking-tight uppercase">Live Bodycam Feed</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          {isStreaming && (
            <Badge variant="outline" className="text-red-500 border-red-500 animate-pulse">
              LIVE TO PREMIER
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            CAM_01_POLOKWANE
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-0 flex-1 relative bg-black flex items-center justify-center min-h-[300px]">
        {/* Simulated Camera Feed */}
        <div 
          className="absolute inset-0 opacity-40 bg-cover bg-center grayscale"
          style={{ backgroundImage: 'url(https://picsum.photos/seed/police/800/600)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
        
        {/* HUD Elements */}
        <div className="absolute top-4 left-4 font-mono text-xs text-white/70 space-y-1">
          <div>REC [●] {time.toLocaleTimeString()}</div>
          <div>GPS: 23.9045° S, 29.4688° E</div>
          <div>OFFICER: MOLEFE_T</div>
        </div>

        <div className="absolute top-4 right-4 flex items-center gap-2 text-[10px] font-mono text-green-400">
          <Radio className="h-3 w-3" />
          <span>CONNECTED: HQ_UPLINK</span>
        </div>

        <div className="z-10 text-center">
          {!isStreaming ? (
            <div className="space-y-4">
              <p className="text-white/40 text-sm">Streaming Standby</p>
              <Button onClick={() => setIsStreaming(true)} className="bg-primary hover:bg-primary/90">
                Start Live Stream
              </Button>
            </div>
          ) : (
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          )}
        </div>

        {/* Action Controls */}
        <div className="absolute bottom-4 inset-x-4 flex justify-between gap-2">
          <Button size="sm" variant="destructive" className="flex-1 gap-2 shadow-lg">
            <ShieldAlert className="h-4 w-4" />
            Officer Down Alert
          </Button>
          <Button size="sm" variant="secondary" className="flex-1 gap-2 shadow-lg" onClick={() => setIsStreaming(!isStreaming)}>
            <Share2 className="h-4 w-4" />
            Share to HQ
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}