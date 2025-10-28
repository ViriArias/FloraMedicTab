import { X, Leaf, Droplets, Book, MapPin, FileText, Box, Images, ZoomIn, Languages } from "lucide-react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import "@google/model-viewer";

interface Plant {
  id: number;
  name: string;
  scientificName: string;
  image: string;
  traditionalNames?: string[];
  characteristics: string;
  traditionalUse: string;
  preparation: string[];
  location: string;
  mapCoordinates?: {
    latitude: number;
    longitude: number;
  };
  scientificValidation: {
    authors: string;
    journal: string;
    year: number;
    doi?: string;
    abstract: string;
  };
  model3d?: string;
  gallery?: string[];
}

interface PlantDetailModalProps {
  plant: Plant | null;
  isOpen: boolean;
  onClose: () => void;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any;
    }
  }
}

export function PlantDetailModal({ plant, isOpen, onClose }: PlantDetailModalProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [modelError, setModelError] = useState(false);
  const modelViewerRef = useRef<any>(null);
  
  useEffect(() => {
    if (!plant?.model3d || !isOpen) return;
    
    const handleError = (error: any) => {
      console.warn("Model viewer error (non-critical):", error);
      setModelError(true);
    };
    
    window.addEventListener('error', handleError);
    
    return () => {
      window.removeEventListener('error', handleError);
      setModelError(false);
    };
  }, [plant?.model3d, isOpen]);
  
  if (!plant) return null;

  return (
    <>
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
          {plant.traditionalNames && plant.traditionalNames.length > 0 && (
            <>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Languages className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-xl">Nombres Tradicionales</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {plant.traditionalNames.map((name, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="text-sm px-3 py-1"
                      data-testid={`badge-traditional-name-${index}`}
                    >
                      {name}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator />
            </>
          )}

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
            <p className="text-muted-foreground mb-4" data-testid="text-location">
              {plant.location}
            </p>
            {plant.mapCoordinates && (
              <div className="rounded-lg overflow-hidden border border-border mt-4">
                <iframe
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  loading="lazy"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${plant.mapCoordinates.longitude - 0.5},${plant.mapCoordinates.latitude - 0.3},${plant.mapCoordinates.longitude + 0.5},${plant.mapCoordinates.latitude + 0.3}&layer=mapnik&marker=${plant.mapCoordinates.latitude},${plant.mapCoordinates.longitude}`}
                  data-testid="map-location"
                />
                <div className="text-xs text-muted-foreground text-center py-2 bg-muted/30">
                  <a 
                    href={`https://www.openstreetmap.org/?mlat=${plant.mapCoordinates.latitude}&mlon=${plant.mapCoordinates.longitude}#map=10/${plant.mapCoordinates.latitude}/${plant.mapCoordinates.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Ver mapa más grande en OpenStreetMap
                  </a>
                </div>
              </div>
            )}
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

          {plant.gallery && plant.gallery.length > 0 && (
            <>
              <Separator />
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Images className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-xl">Galería de Imágenes</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {plant.gallery.map((img, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedImage(img)}
                      className="relative aspect-square rounded-lg overflow-visible border border-border hover-elevate cursor-pointer group"
                      data-testid={`gallery-image-${index}`}
                    >
                      <img
                        src={img}
                        alt={`${plant.name} - Imagen ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {plant.model3d && (
            <>
              <Separator />
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Box className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-xl">Objetos 3D</h3>
                </div>
                {!modelError ? (
                  <>
                    <div className="rounded-lg overflow-hidden bg-muted/30 border border-border">
                      <model-viewer
                        ref={modelViewerRef}
                        src={plant.model3d}
                        alt={`Modelo 3D de ${plant.name}`}
                        auto-rotate
                        camera-controls
                        shadow-intensity="1"
                        style={{
                          width: '100%',
                          height: '400px',
                        }}
                        data-testid="model-3d-viewer"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mt-3">
                      Interactúa con el modelo 3D: rota, acerca y explora la estructura de la planta
                    </p>
                  </>
                ) : (
                  <div className="rounded-lg bg-muted/30 border border-border p-8 text-center">
                    <Box className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">
                      El modelo 3D no está disponible en este navegador
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </DialogContent>
      </Dialog>

      {selectedImage && (
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-7xl p-0 bg-transparent border-none">
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur-sm hover:bg-background/90"
                data-testid="button-close-zoom"
              >
                <X className="h-5 w-5" />
              </Button>
              <img
                src={selectedImage}
                alt="Imagen ampliada"
                className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
