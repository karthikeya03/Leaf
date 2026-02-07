import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Language } from "@/components/LanguageSelector";
import type { AnalysisResult } from "@/components/AnalysisResults";
import { useToast } from "@/hooks/use-toast";

export function useLeafAnalysis() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const analyzeImage = async (imageBase64: string, language: Language) => {
    setIsLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-leaf", {
        body: { image: imageBase64, language },
      });

      if (error) {
        throw new Error(error.message || "Analysis failed");
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setResult(data);
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description:
          error instanceof Error
            ? error.message
            : "Failed to analyze image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearResult = () => {
    setResult(null);
  };

  return {
    isLoading,
    result,
    analyzeImage,
    clearResult,
  };
}
