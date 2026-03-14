"use client"

import React, { useState } from 'react';
import { automatedShiftSummaryReport, type AutomatedShiftSummaryReportOutput } from '@/ai/flows/automated-shift-summary-report-flow';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Award, AlertTriangle, TrendingUp, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { OFFICER_PROFILE, MOCK_INCIDENTS } from '@/app/lib/mock-data';

export default function ReportsPage() {
  const [report, setReport] = useState<AutomatedShiftSummaryReportOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const generateReport = async () => {
    setLoading(true);
    try {
      const result = await automatedShiftSummaryReport({
        officerId: OFFICER_PROFILE.id,
        officerName: OFFICER_PROFILE.name,
        shiftStartTime: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
        shiftEndTime: new Date().toISOString(),
        incidents: MOCK_INCIDENTS.map(inc => ({
          incidentId: inc.id,
          type: inc.type,
          startTime: inc.timestamp,
          location: inc.location,
          status: "Resolved",
          description: inc.description,
          responseDurationSeconds: 220
        })),
        voiceCommandsUsed: ["Request Backup", "Call Ambulance"],
        safetyAlertsTriggered: [],
        powPointsEarned: 140
      });
      setReport(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Report Generation Failed",
        description: "Could not sync with AI summarizer. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-headline text-white">Shift Intelligence</h1>
          <p className="text-muted-foreground">Review performance and generate end-of-shift reports for HQ.</p>
        </div>
        <Button onClick={generateReport} disabled={loading} className="gap-2 bg-primary">
          <FileText className="h-4 w-4" />
          {loading ? "Analyzing..." : "Generate AI Summary"}
        </Button>
      </div>

      {report ? (
        <Card className="glass-card animate-in fade-in slide-in-from-bottom-4 duration-500">
          <CardHeader className="border-b border-white/10 bg-white/5">
            <div className="flex justify-between items-center">
              <CardTitle className="font-headline text-xl">Official Shift Report</CardTitle>
              <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase">
                {report.overallRating}
              </div>
            </div>
            <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest">{report.shiftPeriod}</p>
          </CardHeader>
          <CardContent className="p-6 space-y-8">
            <section>
              <h3 className="text-sm font-semibold uppercase text-primary tracking-widest mb-3">Overall Performance</h3>
              <p className="text-white/90 leading-relaxed italic border-l-2 border-primary/50 pl-4">
                "{report.overallSummary}"
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-4 flex items-center gap-3">
                  <TrendingUp className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Response Rate</p>
                    <p className="text-xl font-headline">{report.keyMetrics.incidentsResponded} Incidents</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-4 flex items-center gap-3">
                  <Award className="h-8 w-8 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">PoW Earned</p>
                    <p className="text-xl font-headline">+{report.keyMetrics.totalProofOfWorkPoints}</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-4 flex items-center gap-3">
                  <AlertTriangle className="h-8 w-8 text-accent" />
                  <div>
                    <p className="text-xs text-muted-foreground">Avg Duration</p>
                    <p className="text-xl font-headline">{report.keyMetrics.averageResponseTimeMinutes} min</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <section>
              <h3 className="text-sm font-semibold uppercase text-primary tracking-widest mb-3">Key Achievements</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {report.achievements.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm bg-green-500/10 text-green-400 p-2 rounded border border-green-500/20">
                    <Award className="h-4 w-4 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-sm font-semibold uppercase text-accent tracking-widest mb-3">Significant Incidents</h3>
              <div className="space-y-3">
                {report.significantIncidents.map((inc) => (
                  <div key={inc.incidentId} className="p-3 bg-white/5 rounded border border-white/10">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-headline text-sm text-white">{inc.type}</span>
                      <span className="text-[10px] text-muted-foreground">{inc.incidentId}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{inc.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          </CardContent>
          <CardFooter className="p-6 border-t border-white/10 bg-white/5 flex justify-end">
            <Button className="gap-2 bg-accent hover:bg-accent/90">
              <Send className="h-4 w-4" />
              Transmit to Premier's Office
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-xl bg-white/5">
          <FileText className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
          <p className="text-muted-foreground">No shift report generated yet.</p>
        </div>
      )}
    </div>
  );
}