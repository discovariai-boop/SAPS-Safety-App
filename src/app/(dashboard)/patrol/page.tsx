"use client"

import React, { useState } from 'react';
import { predictivePatrolRouteGeneration, type PredictivePatrolRouteGenerationOutput } from '@/ai/flows/predictive-patrol-route-generation-flow';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navigation2, Cloud, Zap, Shield, MapPin } from 'lucide-react';
import { CRIME_HOTSPOTS } from '@/app/lib/mock-data';

export default function PatrolPlanningPage() {
  const [route, setRoute] = useState<PredictivePatrolRouteGenerationOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const generateRoute = async () => {
    setLoading(true);
    try {
      const result = await predictivePatrolRouteGeneration({
        currentLocation: { latitude: -23.9045, longitude: 29.4688 },
        crimeHotspots: CRIME_HOTSPOTS,
        weatherConditions: "Heavy Rain - Visibility Low",
        incidentPatterns: "Spike in late-night break-ins in the north district"
      });
      setRoute(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-headline text-white">Predictive Routing</h1>
          <p className="text-muted-foreground">AI-driven patrol suggestions based on live crime data, weather, and sensors.</p>
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-sm font-headline uppercase tracking-widest text-primary">Intelligence Input</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Cloud className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Current Weather</p>
                <p className="font-semibold text-white">Heavy Rain - High Humidity</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Zap className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Hotspot Activity</p>
                <p className="font-semibold text-white">High (Market Street Cluster)</p>
              </div>
            </div>
            <Button 
              onClick={generateRoute} 
              disabled={loading} 
              className="w-full h-12 gap-2 bg-primary hover:bg-primary/90 font-bold"
            >
              <Navigation2 className="h-5 w-5" />
              {loading ? "Generating Route..." : "Optimize Patrol Route"}
            </Button>
          </CardContent>
        </Card>

        {route && (
          <Card className="glass-card border-l-4 border-l-primary animate-in fade-in slide-in-from-left-4">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="font-headline text-primary">{route.routeName}</CardTitle>
                <Shield className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-white/80 leading-relaxed text-sm">
                {route.routeDescription}
              </p>
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Key Waypoints</p>
                <div className="space-y-2">
                  {route.routeCoordinates.slice(0, 4).map((coord, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-mono text-white/60 bg-white/5 p-2 rounded">
                      <MapPin className="h-3 w-3" />
                      {coord.latitude.toFixed(4)}, {coord.longitude.toFixed(4)} - Sector {i+1}
                    </div>
                  ))}
                  {route.routeCoordinates.length > 4 && (
                    <p className="text-[10px] text-muted-foreground text-center italic">+ {route.routeCoordinates.length - 4} more waypoints</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="space-y-6">
        <Card className="glass-card h-full min-h-[500px] relative overflow-hidden flex flex-col">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
             <div className="w-full h-full border border-primary/10 grid grid-cols-12 grid-rows-12">
               {Array.from({length: 144}).map((_, i) => (
                 <div key={i} className="border-t border-l border-white/5" />
               ))}
             </div>
          </div>
          
          <CardHeader className="z-10 bg-black/60 backdrop-blur-sm border-b border-white/10">
            <CardTitle className="text-sm font-headline uppercase tracking-tighter">Tactical Route Overlay</CardTitle>
          </CardHeader>

          <CardContent className="flex-1 flex items-center justify-center p-0 relative">
             <div 
               className="absolute inset-0 bg-cover bg-center grayscale contrast-75 brightness-50"
               style={{ backgroundImage: 'url(https://picsum.photos/seed/patrolmap/1200/800)' }}
             />
             
             {route ? (
               <div className="relative w-full h-full flex items-center justify-center">
                  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                    <path 
                      d="M100,100 L250,150 L300,400 L500,350 L700,500" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth="3" 
                      fill="none"
                      strokeDasharray="10,5"
                      className="animate-[dash_2s_linear_infinite]"
                    />
                    <style>{`
                      @keyframes dash {
                        to { stroke-dashoffset: -15; }
                      }
                    `}</style>
                  </svg>
                  {route.routeCoordinates.slice(0, 3).map((_, i) => (
                    <div 
                      key={i} 
                      className="absolute h-4 w-4 bg-primary rounded-full shadow-[0_0_15px_rgba(23,137,255,0.8)] animate-pulse" 
                      style={{ top: `${20 + i*25}%`, left: `${15 + i*30}%` }}
                    />
                  ))}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-morphism p-4 rounded-xl border-primary/50 text-center">
                    <Navigation2 className="h-8 w-8 text-primary mx-auto mb-2 animate-bounce" />
                    <p className="font-headline text-white text-sm">ROUTE OPTIMIZED</p>
                    <p className="text-[10px] text-muted-foreground">SYNCING WITH VEHICLE HUD...</p>
                  </div>
               </div>
             ) : (
               <div className="text-center z-10 opacity-30 px-12">
                  <Navigation2 className="h-16 w-16 mx-auto mb-4" />
                  <p className="text-lg font-headline uppercase tracking-widest">Awaiting Optimization</p>
                  <p className="text-sm">Initiate route optimization to view tactical overlays</p>
               </div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}