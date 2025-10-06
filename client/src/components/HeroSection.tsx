import heroImage from "@assets/generated_images/Tabasco_tropical_rainforest_landscape_eec74226.png";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface HeroSectionProps {
  onSearch: (query: string) => void;
}

export function HeroSection({ onSearch }: HeroSectionProps) {
  return (
    <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-background" />
      
      <div className="relative h-full flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
          Plantas Medicinales de Tabasco
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-8">
          Descubre la riqueza botánica y el conocimiento ancestral de las plantas curativas del estado de Tabasco
        </p>
        
        <div className="w-full max-w-xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar planta por nombre..."
            className="pl-12 h-12 bg-background/90 backdrop-blur-md border-border"
            onChange={(e) => onSearch(e.target.value)}
            data-testid="input-search-plants"
          />
        </div>
      </div>
    </div>
  );
}
