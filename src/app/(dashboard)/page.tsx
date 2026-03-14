"use client"

import React from 'react';
import { StatusPanel } from '@/components/dashboard/StatusPanel';
import { IncidentFeed } from '@/components/dashboard/IncidentFeed';
import { BodycamView } from '@/components/dashboard/BodycamView';
import { VoiceController } from '@/components/dashboard/VoiceController';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Shield, Zap, Target } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Quick Stats Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass-card border-l-4 border-l-primary">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">SHIELD STATUS</p>
              <p className="font-headline font-bold">OPERATIONAL</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-l-4 border-l-accent">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
              <Target className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">AVG RESPONSE</p>
              <p className="font-headline font-bold">3m 42s</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card border-l-4 border-l-green-500">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-green-500/10 flex items-center justify-center">
              <Zap className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">SHIFT EFFICIENCY</p>
              <p className="font-headline font-bold">94%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Officer Status & Camera */}
        <div className="space-y-6">
          <StatusPanel />
          <BodycamView />
        </div>

        {/* Center/Right Column: Live Map & Incidents */}
        <div className="xl:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Interactive Map Mockup */}
              <Card className="glass-card h-[500px] relative overflow-hidden group">
                <CardHeader className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/80 to-transparent">
                  <CardTitle className="text-sm font-headline flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary animate-ping" />
                    Limpopo Command Map
                  </CardTitle>
                </CardHeader>
                <div 
                  className="absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-30 group-hover:opacity-50 transition-opacity duration-700"
                  style={{ backgroundImage: 'url(https://picsum.photos/seed/map/1200/800)' }}
                />
                {/* Mock Overlay UI */}
                <div className="absolute inset-0 p-12">
                   <div className="relative w-full h-full border border-primary/20 rounded-full flex items-center justify-center animate-[spin_60s_linear_infinite]">
                      <div className="w-4 h-4 bg-primary rounded-full blur-sm absolute top-0" />
                   </div>
                   <div className="absolute top-1/2 left-1/3 bg-accent/90 p-2 rounded-md shadow-lg pulse-red cursor-pointer">
                      <Zap className="h-4 w-4 text-white" />
                   </div>
                   <div className="absolute bottom-1/4 right-1/4 bg-primary/90 p-2 rounded-md shadow-lg cursor-pointer">
                      <Shield className="h-4 w-4 text-white" />
                   </div>
                </div>
                <div className="absolute bottom-4 left-4 glass-morphism p-3 rounded-lg text-xs space-y-1">
                  <p className="text-white">Active Units: 14</p>
                  <p className="text-white">Response Time Trend: <span className="text-green-400">Improving ↓</span></p>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <IncidentFeed />
            </div>
          </div>
        </div>
      </div>

      <VoiceController />
    </div>
  );
}