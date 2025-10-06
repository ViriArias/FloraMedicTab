import { PlantDetailModal } from '../PlantDetailModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import exampleImage from '@assets/tree-spinach-cnidoscolus-chayamansa-mcvaugh-very-nutritious-vegetable-scientifically-named-good-source-protein-vitamins-230715163_1759724080325.webp';

export default function PlantDetailModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  
  const examplePlant = {
    id: 1,
    name: "Chaya",
    scientificName: "Cnidoscolus aconitifolius",
    image: exampleImage,
    characteristics: "Arbusto perenne con hojas grandes, palmadas y alternas.",
    traditionalUse: "Utilizada tradicionalmente para el control de la diabetes y colesterol.",
    preparation: [
      "Infusión: hervir 3-4 hojas en 1 litro de agua por 10 minutos",
      "Consumo fresco: agregar hojas cocidas a ensaladas"
    ],
    location: "Zonas tropicales de Tabasco, principalmente en municipios de Centro y Nacajuca",
    scientificValidation: {
      authors: "García-Rodríguez et al.",
      journal: "Journal of Ethnopharmacology",
      year: 2021,
      doi: "10.1016/j.jep.2021.114123",
      abstract: "Los estudios demuestran que la chaya posee propiedades hipoglucemiantes y antioxidantes significativas."
    },
    model3d: "/attached_assets/chaya_1759724153996.glb"
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Ver Detalle de Planta</Button>
      <PlantDetailModal
        plant={examplePlant}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
