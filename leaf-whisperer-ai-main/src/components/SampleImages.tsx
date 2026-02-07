import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SampleImagesProps {
  onSelect: (imageUrl: string) => void;
  onWebcamSelect?: () => void;
  onUploadSelect?: () => void;
  onUrlSelect?: () => void;
  onSampleSelect?: () => void;
}

// Sample leaf images from public folder
const sampleImages = [
  {
    url: "/green.jpg",
    label: "Healthy",
  },
  {
    url: "/spotted.jpg",
    label: "Spotted",
  },
  {
    url: "/yellow.jpg",
    label: "Yellow",
  },
  {
    url: "/green_2.jpg",
    label: "Green",
  },
  {
    url: "/dry.jpg",
    label: "Dry",
  },
  {
    url: "/plant.jpg",
    label: "Plant",
  },
];

export function SampleImages({ onSelect }: SampleImagesProps) {
  const handleImageLoad = async (imageUrl: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onload = (e) => {
        onSelect(e.target?.result as string);
      };
      reader.readAsDataURL(blob);
    } catch (error) {
      console.error("Failed to load sample image:", error);
    }
  };

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
        <div className="w-1 h-1 rounded-full bg-teal-600 dark:bg-teal-400 animate-pulse"></div>
        Try a sample image:
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {sampleImages.map((sample, index) => (
          <Card
            key={index}
            className={cn(
              "group cursor-pointer overflow-hidden border-2 border-emerald-200 dark:border-emerald-800",
              "transition-all duration-300 hover:border-emerald-500 dark:hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/30",
              "hover:scale-110 hover:z-10 relative"
            )}
            onClick={() => handleImageLoad(sample.url)}
          >
            <div className="aspect-square relative overflow-hidden">
              {/* Animated gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-teal-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              
              <img
                src={sample.url}
                alt={sample.label}
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = `https://placehold.co/200x200/10b981/ffffff?text=${sample.label}`;
                }}
              />
              
              {/* Label with gradient background */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-900/90 via-emerald-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 py-2">
                <span className="block text-[9px] text-white text-center font-bold truncate px-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {sample.label}
                </span>
              </div>
              
              {/* Shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 z-30"></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}