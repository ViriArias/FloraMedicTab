import { MapPin, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PlantCardProps {
  id: number;
  name: string;
  scientificName: string;
  image: string;
  location: string;
  validated: boolean;
  onClick: () => void;
}

export function PlantCard({ name, scientificName, image, location, validated, onClick }: PlantCardProps) {
  return (
    <Card
      className="group overflow-hidden cursor-pointer transition-all duration-300 hover-elevate active-elevate-2 hover:shadow-xl"
      onClick={onClick}
      data-testid={`card-plant-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        <div className="absolute top-3 right-3 flex gap-2">
          {validated && (
            <Badge variant="secondary" className="bg-primary/90 text-primary-foreground backdrop-blur-sm">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Validado
            </Badge>
          )}
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-serif text-2xl font-semibold text-white mb-1" data-testid="text-plant-name">
            {name}
          </h3>
          <p className="font-scientific italic text-sm text-white/90 mb-2" data-testid="text-scientific-name">
            {scientificName}
          </p>
          <div className="flex items-center gap-1 text-white/80 text-sm">
            <MapPin className="h-4 w-4" />
            <span>{location}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
