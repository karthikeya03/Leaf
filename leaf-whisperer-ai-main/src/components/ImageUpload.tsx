import { useCallback, useState } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { type Language, getTranslations } from "@/lib/translations";

interface ImageUploadProps {
  image: string | null;
  onImageChange: (image: string | null) => void;
  language: Language;
}

export function ImageUpload({ image, onImageChange, language }: ImageUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const t = getTranslations(language);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          onImageChange(event.target?.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
    [onImageChange]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          onImageChange(event.target?.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
    [onImageChange]
  );

  const handleRemove = () => {
    onImageChange(null);
  };

  if (image) {
    return (
      <div className="relative rounded-xl overflow-hidden border-2 border-emerald-400 dark:border-emerald-600 bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-50 dark:from-slate-800 dark:via-emerald-900/20 dark:to-slate-900 shadow-xl shadow-emerald-500/20 group">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <img
          src={image}
          alt={t.uploadedLeafAlt}
          className="w-full h-44 object-contain bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm relative z-10"
        />
        <Button
          variant="destructive"
          size="icon"
          className="absolute top-2 right-2 rounded-full shadow-xl h-8 w-8 bg-gradient-to-br from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 border-2 border-white dark:border-slate-900 z-20 transform transition-all duration-300 hover:scale-110 hover:rotate-90"
          onClick={handleRemove}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative border-2 border-dashed rounded-xl p-5 transition-all duration-500 cursor-pointer group",
        "hover:border-emerald-500 hover:bg-gradient-to-br hover:from-emerald-50 hover:to-teal-50 dark:hover:from-emerald-950/30 dark:hover:to-teal-950/30",
        isDragOver
          ? "border-emerald-600 dark:border-emerald-400 bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/40 dark:to-teal-900/40 scale-[1.02] shadow-xl shadow-emerald-500/30"
          : "border-emerald-300 dark:border-emerald-700 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm"
      )}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      onClick={() => document.getElementById("file-input")?.click()}
    >
      {/* Animated Background Circle */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="w-32 h-32 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-2xl animate-pulse"></div>
      </div>

      <input
        id="file-input"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileSelect}
      />
      
      <div className="flex flex-col items-center justify-center gap-2.5 py-3 relative z-10">
        <div className="relative p-3 rounded-full bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-600 shadow-lg shadow-emerald-500/40 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 blur opacity-50 animate-pulse"></div>
          <Upload className="h-6 w-6 text-white relative z-10 transform transition-transform duration-500 group-hover:translate-y-[-2px]" />
        </div>
        
        <div className="text-center">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors duration-300">
            {t.dragDropText}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-300">
            {t.orClickBrowse}
          </p>
        </div>
        
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
          <ImageIcon className="h-3 w-3" />
          <span>{t.maxFileSize}</span>
        </div>
      </div>
    </div>
  );
}