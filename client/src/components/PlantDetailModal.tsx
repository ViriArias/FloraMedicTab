import { X, Leaf, Droplets, Book, MapPin, FileText } from "lucide-react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

interface Plant {
  id: number;
  name: string;
  scientificName: string;
  image: string;
  characteristics: string;
  traditionalUse: string;
  preparation: string[];
  location: string;
  scientificValidation: {
    authors: string;
    journal: string;
    year: number;
    doi?: string;
    abstract: string;
  };
}

interface PlantDetailModalProps {
  plant: Plant | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PlantDetailModal({ plant, isOpen, onClose }: PlantDetailModalProps) {
  if (!plant) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="relative">
          <div className="relative h-64 w-full">
            <img
              src={plant.image}
              alt={plant.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm hover:bg-background/90"
              data-testid="button-close-modal"
            >
              <X className="h-5 w-5" />
            </Button>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h2 className="font-serif text-4xl font-bold text-foreground mb-2" data-testid="text-modal-plant-name">
                {plant.name}
              </h2>
              <p className="font-scientific italic text-xl text-muted-foreground" data-testid="text-modal-scientific-name">
                {plant.scientificName}
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="p-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Leaf className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-xl">Características</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-characteristics">
              {plant.characteristics}
            </p>
          </div>

          <Separator />

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Droplets className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-xl">Uso Tradicional</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-traditional-use">
              {plant.traditionalUse}
            </p>
          </div>

          <Separator />

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Book className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-xl">Formas de Preparación</h3>
            </div>
            <ul className="space-y-2">
              {plant.preparation.map((prep, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <span className="text-muted-foreground flex-1" data-testid={`text-preparation-${index}`}>
                    {prep}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          <div>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-xl">Ubicación Geográfica</h3>
            </div>
            <p className="text-muted-foreground" data-testid="text-location">
              {plant.location}
            </p>
          </div>

          <Separator />

          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-xl">Validación Científica</h3>
            </div>
            <div className="border-l-4 border-primary pl-4 space-y-2">
              <p className="font-medium" data-testid="text-validation-authors">
                {plant.scientificValidation.authors}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium">{plant.scientificValidation.journal}</span>
                {" "}({plant.scientificValidation.year})
              </p>
              {plant.scientificValidation.doi && (
                <Badge variant="outline" className="font-mono text-xs">
                  DOI: {plant.scientificValidation.doi}
                </Badge>
              )}
              <p className="text-sm text-muted-foreground leading-relaxed mt-3" data-testid="text-validation-abstract">
                {plant.scientificValidation.abstract}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
