import { PlantCard } from '../PlantCard';
import exampleImage from '@assets/generated_images/Hierba_del_Sapo_medicinal_plant_3b1ddb4e.png';

export default function PlantCardExample() {
  return (
    <div className="max-w-sm">
      <PlantCard
        id={1}
        name="Hierba del Sapo"
        scientificName="Eryngium foetidum"
        image={exampleImage}
        location="Zona tropical"
        validated={true}
        onClick={() => console.log('Plant clicked')}
      />
    </div>
  );
}
