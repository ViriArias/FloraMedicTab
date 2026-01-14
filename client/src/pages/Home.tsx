import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { PlantCard } from "@/components/PlantCard";
import { PlantDetailModal } from "@/components/PlantDetailModal";
import { ThemeToggle } from "@/components/ThemeToggle";
import { plants, Plant } from "@/data/plants";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredPlants = plants.filter((plant) => {
    const query = searchQuery.toLowerCase();
    return (
      plant.name.toLowerCase().includes(query) ||
      plant.scientificName.toLowerCase().includes(query) ||
      plant.traditionalUse.toLowerCase().includes(query)
    );
  });

  const handlePlantClick = (plant: Plant) => {
    setSelectedPlant(plant);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h2 className="font-serif text-xl md:text-2xl font-semibold text-foreground">
            Catálogo Medicinal
          </h2>
          <ThemeToggle />
        </div>
      </header>

      <HeroSection onSearch={setSearchQuery} />

      <main className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-2">
            Plantas Medicinales
          </h2>
          <p className="text-muted-foreground">
            {filteredPlants.length} {filteredPlants.length === 1 ? 'planta encontrada' : 'plantas encontradas'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredPlants.map((plant) => (
            <PlantCard
              key={plant.id}
              {...plant}
              validated={true}
              onClick={() => handlePlantClick(plant)}
            />
          ))}
        </div>

        {filteredPlants.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No se encontraron plantas con ese criterio de búsqueda
            </p>
          </div>
        )}
      </main>

      <footer className="border-t border-border mt-24 py-12 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-serif text-xl font-semibold mb-3">Sobre el Catálogo</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Este catálogo documenta las plantas medicinales usadas tradicionalmente en el estado de Tabasco. Basados en el libro del Autor: Francisco Maldonado Mares. Referencia artículos de investigación científica de diversos investigadores.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold mb-3">Precauciones</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Consulte a un profesional de la salud antes de usar plantas medicinales.
                La información aquí presentada es educativa y no sustituye consejo médico.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold mb-3">Contacto</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Para más información sobre el uso tradicional y científico de estas plantas,
                consulte las referencias bibliográficas en cada ficha.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-muted-foreground text-sm">
              © 2024 Plantas Medicinales de Tabasco. Preservando el conocimiento ancestral.
            </p>
          </div>
        </div>
      </footer>

      <PlantDetailModal
        plant={selectedPlant}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
