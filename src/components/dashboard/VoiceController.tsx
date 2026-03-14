"use client"

import React, { useState } from 'react';
import { Mic, MicOff, Volume2, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function VoiceController() {
  const [isActive, setIsActive] = useState(false);
  const { toast } = useToast();

  const toggleVoice = () => {
    setIsActive(!isActive);
    if (!isActive) {
      toast({
        title: "Voice Command System Active",
        description: "Listening for 'Request Backup', 'Call Ambulance', etc.",
      });
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <div className={`relative flex items-center justify-center p-4 rounded-full glass-morphism shadow-2xl transition-all duration-500 ${isActive ? 'scale-110 border-primary shadow-primary/20' : ''}`}>
        {isActive && (
          <div className="absolute -inset-2 bg-primary/20 rounded-full animate-ping pointer-events-none" />
        )}
        <Button
          size="icon"
          variant={isActive ? "default" : "secondary"}
          className={`h-14 w-14 rounded-full shadow-xl transition-all ${isActive ? 'animate-pulse' : ''}`}
          onClick={toggleVoice}
        >
          {isActive ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
        </Button>
        
        {isActive && (
          <div className="absolute right-20 bg-card/80 backdrop-blur-md px-4 py-2 rounded-lg border border-primary/30 whitespace-nowrap text-sm font-medium animate-in fade-in slide-in-from-right-4">
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-primary animate-bounce" />
              <span>Ready for command...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}