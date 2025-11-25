import { X, Leaf, Droplets, Book, MapPin, FileText, Box, Images, ZoomIn, Languages, Microscope, FlaskConical, Activity, Shield, Pill, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const modelViewerRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentGalleryIndex(0);
    }
  }, [isOpen, plant?.id]);
  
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

  const extractScientificSections = (abstract: string) => {
    const sections: { title: string; content: string; icon: any }[] = [];
    
    if (abstract.includes('metodología') || abstract.includes('análisis') || abstract.includes('caracterización')) {
      const methodMatch = abstract.match(/(.*?(?:mediante|por|utilizando|a través de).*?\.)/i);
      if (methodMatch) {
        sections.push({
          title: 'Metodología',
          content: methodMatch[0],
          icon: Microscope
        });
      }
    }
    
    const resultsKeywords = ['demostraron', 'mostraron', 'revelaron', 'incrementó', 'redujo', 'IC50', 'CMI', 'mg/kg'];
    const hasResults = resultsKeywords.some(keyword => abstract.toLowerCase().includes(keyword.toLowerCase()));
    if (hasResults) {
      const sentences = abstract.split(/(?<=[.!?])\s+/);
      const resultSentences = sentences.filter(s => 
        resultsKeywords.some(kw => s.toLowerCase().includes(kw.toLowerCase()))
      ).slice(0, 3);
      if (resultSentences.length > 0) {
        sections.push({
          title: 'Resultados Principales',
          content: resultSentences.join(' '),
          icon: FlaskConical
        });
      }
    }
    
    if (abstract.includes('mecanismo') || abstract.includes('vía') || abstract.includes('mediado')) {
      const mechanismMatch = abstract.match(/([^.]*(?:mecanismo|vía|mediado)[^.]*\.)/i);
      if (mechanismMatch) {
        sections.push({
          title: 'Mecanismos de Acción',
          content: mechanismMatch[0],
          icon: Activity
        });
      }
    }
    
    if (abstract.includes('valida') || abstract.includes('potencial') || abstract.includes('aplicación')) {
      const lastSentences = abstract.split(/(?<=[.!?])\s+/).slice(-2).join(' ');
      sections.push({
        title: 'Conclusiones',
        content: lastSentences,
        icon: Shield
      });
    }
    
    return sections.length > 0 ? sections : null;
  };

  const scientificSections = extractScientificSections(plant.scientificValidation.abstract);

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

        <div className="p-6 space-y-8">
          {plant.traditionalNames && plant.traditionalNames.length > 0 && (
            <Card className="border-l-4 border-l-primary bg-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Languages className="h-6 w-6 text-primary" />
                  <h3 className="font-semibold text-2xl">Nombres Tradicionales</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {plant.traditionalNames.map((name, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="text-base px-4 py-2 font-medium"
                      data-testid={`badge-traditional-name-${index}`}
                    >
                      {name}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-l-4 border-l-primary bg-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-2xl">Características Botánicas</h3>
              </div>
              <p className="text-foreground/80 leading-relaxed text-base" data-testid="text-characteristics">
                {plant.characteristics}
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-primary bg-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Droplets className="h-6 w-6 text-primary" />
                  <h3 className="font-semibold text-xl">Uso Tradicional</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed" data-testid="text-traditional-use">
                  {plant.traditionalUse}
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary bg-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Book className="h-6 w-6 text-primary" />
                  <h3 className="font-semibold text-xl">Formas de Preparación</h3>
                </div>
                <ul className="space-y-3">
                  {plant.preparation.map((prep, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-foreground/80 flex-1" data-testid={`text-preparation-${index}`}>
                        {prep}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg">
                <FileText className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-2xl">Validación Científica</h3>
                <p className="text-sm text-muted-foreground">Estudios de investigación y evidencia clínica</p>
              </div>
            </div>

            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold text-lg" data-testid="text-validation-authors">
                    {plant.scientificValidation.authors}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="bg-background">
                      <span className="font-medium">{plant.scientificValidation.journal}</span>
                    </Badge>
                    <Badge variant="outline" className="bg-background">
                      {plant.scientificValidation.year}
                    </Badge>
                    {plant.scientificValidation.doi && (
                      <Badge variant="outline" className="font-mono text-xs bg-background">
                        DOI: {plant.scientificValidation.doi}
                      </Badge>
                    )}
                  </div>
                </div>

                {scientificSections ? (
                  <div className="grid gap-4 mt-6">
                    {scientificSections.map((section, index) => {
                      const Icon = section.icon;
                      return (
                        <Card key={index} className="bg-background/50 border-border/50">
                          <CardContent className="pt-4">
                            <div className="flex items-start gap-3">
                              <div className="bg-primary/10 p-2 rounded-md flex-shrink-0">
                                <Icon className="h-5 w-5 text-primary" />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-sm text-primary mb-2">
                                  {section.title}
                                </h4>
                                <p className="text-sm text-foreground/80 leading-relaxed">
                                  {section.content}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                    <p className="text-sm text-foreground/80 leading-relaxed" data-testid="text-validation-abstract">
                      {plant.scientificValidation.abstract}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {plant.gallery && plant.gallery.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Images className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-2xl">Galería de Imágenes</h3>
                  <p className="text-sm text-muted-foreground">Navega entre las imágenes o haz clic para ampliar</p>
                </div>
              </div>
              
              <Card className="border-2 border-primary/20 overflow-hidden">
                <CardContent className="p-4">
                  <div className="relative">
                    <div 
                      className="relative aspect-video rounded-lg overflow-hidden cursor-pointer group"
                      onClick={() => setSelectedImage(plant.gallery![currentGalleryIndex])}
                      data-testid="gallery-main-image"
                    >
                      <img
                        src={plant.gallery[currentGalleryIndex]}
                        alt={`${plant.name} - Imagen ${currentGalleryIndex + 1}`}
                        className="w-full h-full object-contain bg-muted/30"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <ZoomIn className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
                      </div>
                    </div>
                    
                    <Button
                      variant="secondary"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentGalleryIndex(prev => 
                          prev === 0 ? plant.gallery!.length - 1 : prev - 1
                        );
                      }}
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background shadow-lg"
                      data-testid="button-gallery-prev"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    
                    <Button
                      variant="secondary"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentGalleryIndex(prev => 
                          prev === plant.gallery!.length - 1 ? 0 : prev + 1
                        );
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background shadow-lg"
                      data-testid="button-gallery-next"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 mt-4">
                    <span className="text-sm font-medium text-muted-foreground">
                      Imagen {currentGalleryIndex + 1} de {plant.gallery.length}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 mt-3">
                    {plant.gallery.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentGalleryIndex(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                          index === currentGalleryIndex 
                            ? 'bg-primary w-6' 
                            : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                        }`}
                        data-testid={`gallery-dot-${index}`}
                        aria-label={`Ir a imagen ${index + 1}`}
                      />
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2 mt-4">
                    {plant.gallery.map((img, index) => (
                      <div
                        key={index}
                        onClick={() => setCurrentGalleryIndex(index)}
                        className={`relative aspect-square rounded-md overflow-hidden cursor-pointer transition-all duration-200 ${
                          index === currentGalleryIndex 
                            ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' 
                            : 'opacity-60 hover:opacity-100'
                        }`}
                        data-testid={`gallery-thumbnail-${index}`}
                      >
                        <img
                          src={img}
                          alt={`${plant.name} - Miniatura ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {plant.model3d && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Box className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-2xl">Modelo 3D Interactivo</h3>
                  <p className="text-sm text-muted-foreground">Rota, acerca y explora la estructura de la planta</p>
                </div>
              </div>
              {!modelError ? (
                <Card className="border-2 border-primary/20 overflow-hidden">
                  <CardContent className="p-0">
                    <model-viewer
                      ref={modelViewerRef}
                      src={plant.model3d}
                      alt={`Modelo 3D de ${plant.name}`}
                      auto-rotate
                      camera-controls
                      shadow-intensity="1"
                      style={{
                        width: '100%',
                        height: '450px',
                      }}
                      data-testid="model-3d-viewer"
                    />
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-2 border-border">
                  <CardContent className="p-8 text-center">
                    <Box className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground">
                      El modelo 3D no está disponible en este navegador
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          <Card className="border-l-4 border-l-primary bg-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-2xl">Ubicación Geográfica</h3>
              </div>
              <p className="text-foreground/80 mb-4 text-base" data-testid="text-location">
                {plant.location}
              </p>
              {plant.mapCoordinates && (
                <div className="rounded-lg overflow-hidden border-2 border-border mt-4">
                  <iframe
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    loading="lazy"
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${plant.mapCoordinates.longitude - 0.5},${plant.mapCoordinates.latitude - 0.3},${plant.mapCoordinates.longitude + 0.5},${plant.mapCoordinates.latitude + 0.3}&layer=mapnik&marker=${plant.mapCoordinates.latitude},${plant.mapCoordinates.longitude}`}
                    data-testid="map-location"
                  />
                  <div className="text-xs text-muted-foreground text-center py-3 bg-muted/50">
                    <a 
                      href={`https://www.openstreetmap.org/?mlat=${plant.mapCoordinates.latitude}&mlon=${plant.mapCoordinates.longitude}#map=10/${plant.mapCoordinates.latitude}/${plant.mapCoordinates.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors font-medium"
                    >
                      Ver mapa más grande en OpenStreetMap
                    </a>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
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
