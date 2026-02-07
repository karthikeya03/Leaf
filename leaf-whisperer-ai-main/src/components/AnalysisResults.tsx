import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Download, Leaf, AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { type Language, getTranslations } from "@/lib/translations";

export interface AnalysisResult {
  leafDetected: boolean;
  observedFeatures: string[];
  possibleCondition: string;
}

interface AnalysisResultsProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  language: Language;
}

export function AnalysisResults({ result, isLoading, language }: AnalysisResultsProps) {
  const t = getTranslations(language);

  const handleDownload = () => {
    if (!result) return;

    const timestamp = new Date().toLocaleString();
    const languageName = language.charAt(0).toUpperCase() + language.slice(1);
    
    const content = `
${t.reportTitle}
========================
${t.reportGenerated}: ${timestamp}
${t.reportLanguage}: ${languageName}

${t.leafDetected}: ${result.leafDetected ? t.yes : t.no}

${t.observedFeatures}
${result.observedFeatures.map((f) => `• ${f}`).join("\n")}

${t.possibleCondition}
${result.possibleCondition}

---
${t.reportDisclaimer}
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leaf-analysis-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <Card className="border-emerald-300 dark:border-emerald-700 shadow-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5 animate-pulse"></div>
        <CardHeader className="pb-2 relative z-10">
          <CardTitle className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
            <Leaf className="h-5 w-5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
            {t.analyzing}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 relative z-10">
          <Skeleton className="h-4 w-24 bg-gradient-to-r from-emerald-200 to-teal-200 dark:from-emerald-800 dark:to-teal-800 animate-shimmer" />
          <div className="space-y-1.5">
            <Skeleton className="h-3 w-full bg-gradient-to-r from-emerald-200 to-teal-200 dark:from-emerald-800 dark:to-teal-800 animate-shimmer" />
            <Skeleton className="h-3 w-5/6 bg-gradient-to-r from-emerald-200 to-teal-200 dark:from-emerald-800 dark:to-teal-800 animate-shimmer" style={{animationDelay: '0.1s'}} />
            <Skeleton className="h-3 w-4/6 bg-gradient-to-r from-emerald-200 to-teal-200 dark:from-emerald-800 dark:to-teal-800 animate-shimmer" style={{animationDelay: '0.2s'}} />
          </div>
          <Skeleton className="h-12 w-full bg-gradient-to-r from-emerald-200 to-teal-200 dark:from-emerald-800 dark:to-teal-800 animate-shimmer" style={{animationDelay: '0.3s'}} />
        </CardContent>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card className="border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50/70 via-teal-50/70 to-cyan-50/70 dark:from-slate-900/70 dark:via-emerald-950/30 dark:to-slate-800/70 backdrop-blur-xl shadow-xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/5 to-teal-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        
        <CardContent className="py-12 relative z-10">
          <div className="text-center text-slate-600 dark:text-slate-400">
            <div className="relative inline-flex mb-3">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full blur-lg opacity-50 animate-pulse"></div>
              <div className="relative p-4 rounded-full bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-600 shadow-2xl shadow-emerald-500/40 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
                <Leaf className="h-10 w-10 text-white" />
              </div>
            </div>
            <p className="text-sm font-medium">{t.uploadToSeeResults}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-emerald-300 dark:border-emerald-700 shadow-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl relative overflow-hidden group hover:shadow-emerald-500/20 transition-all duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      
      <CardHeader className="pb-2 relative z-10">
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
            <Leaf className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            {t.analysisResults}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownload}
            className="gap-2 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 dark:hover:from-emerald-950 dark:hover:to-teal-950 text-xs h-7 px-2.5 transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <Download className="h-3 w-3" />
            {t.download}
          </Button>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3 relative z-10">
        {/* Leaf Detection Status */}
        <div className="flex items-center gap-2.5 p-2 rounded-xl bg-gradient-to-r from-emerald-100 via-teal-100 to-emerald-100 dark:from-emerald-950/50 dark:via-teal-950/50 dark:to-emerald-950/50 border border-emerald-200 dark:border-emerald-800 shadow-sm transform transition-all duration-300 hover:scale-[1.02] hover:shadow-md">
          {result.leafDetected ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 animate-bounce" style={{animationDuration: '2s'}} />
          ) : (
            <XCircle className="h-5 w-5 text-red-500 dark:text-red-400 animate-pulse" />
          )}
          <div>
            <p className="font-semibold text-xs text-slate-800 dark:text-slate-200">
              {t.leafDetected}: <span className={result.leafDetected ? "text-emerald-700 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}>{result.leafDetected ? t.yes : t.no}</span>
            </p>
          </div>
        </div>

        {/* Observed Features */}
        <div className="space-y-1.5 p-2.5 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-900/50 border border-slate-200 dark:border-slate-700">
          <h4 className="font-bold text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
            <div className="w-1 h-1 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse"></div>
            {t.observedFeatures}
          </h4>
          <ul className="space-y-1 ml-1">
            {result.observedFeatures.map((feature, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 transform transition-all duration-300 hover:translate-x-1"
              >
                <span className="text-emerald-600 dark:text-emerald-400 mt-0.5 font-bold">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Possible Condition */}
        <div className="p-3 rounded-xl bg-gradient-to-br from-teal-50 via-cyan-50 to-teal-50 dark:from-teal-950/40 dark:via-cyan-950/40 dark:to-teal-950/40 border border-teal-200 dark:border-teal-800 shadow-sm relative overflow-hidden group/condition">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-400/5 to-cyan-400/5 opacity-0 group-hover/condition:opacity-100 transition-opacity duration-500"></div>
          <h4 className="font-bold text-xs text-teal-800 dark:text-teal-300 mb-1.5 flex items-center gap-1.5 relative z-10">
            <div className="w-1 h-1 rounded-full bg-teal-600 dark:bg-teal-400 animate-pulse"></div>
            {t.possibleCondition}
          </h4>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed relative z-10">
            {result.possibleCondition}
          </p>
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2 p-2 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border border-amber-200 dark:border-amber-800 shadow-sm">
          <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0 animate-pulse" />
          <p className="text-[10px] text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong className="text-amber-700 dark:text-amber-400 font-bold">{t.educationalPrototype}</strong> {t.disclaimerText}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}