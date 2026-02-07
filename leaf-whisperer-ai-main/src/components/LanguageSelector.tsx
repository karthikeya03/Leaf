import { Globe } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { type Language, getTranslations } from "@/lib/translations";

interface LanguageSelectorProps {
  value: Language;
  onChange: (value: Language) => void;
  currentLanguage: Language;
}

const languages = [
  { value: "english" as const, label: "English", native: "English" },
  { value: "telugu" as const, label: "Telugu", native: "తెలుగు" },
  { value: "hindi" as const, label: "Hindi", native: "हिंदी" },
  { value: "tamil" as const, label: "Tamil", native: "தமிழ்" },
  { value: "kannada" as const, label: "Kannada", native: "ಕನ್ನಡ" },
];

export function LanguageSelector({ value, onChange, currentLanguage }: LanguageSelectorProps) {
  const t = getTranslations(currentLanguage);

  return (
    <div className="flex flex-col gap-1.5">
      <Label className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
        <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        {t.responseLanguage}
      </Label>
      <Select value={value} onValueChange={(v) => onChange(v as Language)}>
        <SelectTrigger className="w-full bg-white dark:bg-slate-800 border-emerald-300 dark:border-emerald-700 text-xs h-8 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300 hover:shadow-md">
          <SelectValue placeholder={t.selectLanguage} />
        </SelectTrigger>
        <SelectContent>
          {languages.map((lang) => (
            <SelectItem key={lang.value} value={lang.value} className="text-xs">
              <span className="flex items-center gap-2">
                <span className="font-medium">{lang.label}</span>
                <span className="text-slate-500 dark:text-slate-400 text-[10px]">
                  ({lang.native})
                </span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export type { Language };