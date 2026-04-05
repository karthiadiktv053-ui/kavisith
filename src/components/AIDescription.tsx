
"use client";

import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateGameDescription, type GenerateGameDescriptionInput } from "@/ai/flows/ai-game-description-generator";

interface AIDescriptionProps {
  input: GenerateGameDescriptionInput;
  initialDescription?: string;
}

export default function AIDescription({ input, initialDescription }: AIDescriptionProps) {
  const [description, setDescription] = useState(initialDescription || "");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateGameDescription(input);
      setDescription(result.description);
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 rounded-xl border border-primary/20 bg-primary/5 p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="w-24 h-24 text-primary" />
      </div>
      
      <div className="flex items-center justify-between relative z-10">
        <h3 className="text-lg font-headline font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          AI Analysis
        </h3>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleGenerate} 
          disabled={loading}
          className="border-primary/30 hover:bg-primary/10 text-primary-foreground"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
          {description ? "Refine Description" : "Generate Description"}
        </Button>
      </div>

      <div className="relative z-10">
        {loading ? (
          <div className="space-y-2 animate-pulse">
            <div className="h-4 bg-primary/20 rounded w-full"></div>
            <div className="h-4 bg-primary/20 rounded w-[90%]"></div>
            <div className="h-4 bg-primary/20 rounded w-[80%]"></div>
          </div>
        ) : description ? (
          <p className="text-muted-foreground leading-relaxed italic">
            "{description}"
          </p>
        ) : (
          <p className="text-muted-foreground/60 text-sm">
            Click the button above to generate a unique, AI-powered marketing description for this title.
          </p>
        )}
      </div>
    </div>
  );
}
