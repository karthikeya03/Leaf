import { useState } from "react";
import { Leaf, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ImageUpload } from "@/components/ImageUpload";
import { LanguageSelector, type Language } from "@/components/LanguageSelector";
import { SampleImages } from "@/components/SampleImages";
import { AnalysisResults } from "@/components/AnalysisResults";
import { useLeafAnalysis } from "@/hooks/useLeafAnalysis";
import { getTranslations } from "@/lib/translations";

const Index = () => {
  const [image, setImage] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>("english");
  const { isLoading, result, analyzeImage, clearResult } = useLeafAnalysis();

  const t = getTranslations(language);

  const handleImageChange = (newImage: string | null) => {
    setImage(newImage);
    if (!newImage) {
      clearResult();
    }
  };

  const handleAnalyze = () => {
    if (image) {
      analyzeImage(image, language);
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-950 dark:via-emerald-950/20 dark:to-slate-950 relative">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Ultra Compact Header */}
      <header className="border-b border-emerald-300/30 dark:border-emerald-700/30 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-[0_4px_20px_rgba(16,185,129,0.1)] relative z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5"></div>
        <div className="container mx-auto px-4 py-2.5 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative p-1.5 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-600 shadow-lg shadow-emerald-500/30">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 blur opacity-50 animate-pulse"></div>
                <Leaf className="h-5 w-5 text-white relative z-10" />
              </div>
              <div>
                <h1 className="text-base font-bold bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  {t.appTitle}
                </h1>
                <p className="text-[9px] text-slate-600 dark:text-slate-400 font-medium">
                  {t.appSubtitle}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-700 dark:text-emerald-400 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 shadow-sm">
              <Sparkles className="h-3 w-3" />
              {t.poweredBy}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content - NO SCROLLBARS */}
      <main className="flex-1 overflow-hidden relative z-10">
        <div className="container mx-auto px-4 h-full">
          <div className="h-full max-w-7xl mx-auto py-3 flex flex-col">
            <div className="grid lg:grid-cols-2 gap-4 flex-1 min-h-0">
              
              {/* Left Column - NO SCROLLBAR */}
              <div className="flex flex-col gap-3 min-h-0 overflow-hidden">
                <Card className="shadow-xl border-emerald-300/40 dark:border-emerald-700/40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl overflow-hidden relative group hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:scale-[1.01]">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  <CardHeader className="pb-2 relative z-10">
                    <CardTitle className="text-sm font-bold text-emerald-800 dark:text-emerald-300">{t.uploadTitle}</CardTitle>
                    <CardDescription className="text-[10px]">
                      {t.uploadSubtitle}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2.5 relative z-10">
                    <ImageUpload 
                      image={image} 
                      onImageChange={handleImageChange}
                      language={language}
                    />
                    
                    <LanguageSelector 
                      value={language} 
                      onChange={setLanguage}
                      currentLanguage={language}
                    />

                    <Button
                      onClick={handleAnalyze}
                      disabled={!image || isLoading}
                      className="w-full gap-2 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-700 hover:via-teal-700 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 font-semibold text-sm h-9 relative overflow-hidden group/btn transform transition-all duration-300 hover:scale-105"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000"></div>
                      <span className="relative z-10">
                        {isLoading ? (
                          <>
                            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block mr-2" />
                            {t.analyzing}
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4 inline-block mr-2" />
                            {t.analyzeButton}
                          </>
                        )}
                      </span>
                    </Button>
                  </CardContent>
                </Card>

                {/* Sample Images */}
                <Card className="shadow-xl border-emerald-300/40 dark:border-emerald-700/40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl overflow-hidden relative group hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-500 hover:scale-[1.01]">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  <CardContent className="py-2.5 px-3 relative z-10">
                    <SampleImages onSelect={handleImageChange} />
                  </CardContent>
                </Card>
              </div>

              {/* Right Column */}
              <div className="min-h-0 overflow-hidden">
                <AnalysisResults
                  result={result}
                  isLoading={isLoading}
                  language={language}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Ultra Compact Footer */}
      <footer className="border-t border-emerald-300/30 dark:border-emerald-700/30 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-[0_-4px_20px_rgba(16,185,129,0.1)] relative z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-orange-500/5 to-amber-500/5"></div>
        <div className="container mx-auto px-4 py-1.5 relative">
          <p className="text-center text-[9px] text-slate-600 dark:text-slate-400">
            <strong className="text-amber-700 dark:text-amber-400 font-bold">{t.prototypeNotice}</strong> {t.footerDisclaimer}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;