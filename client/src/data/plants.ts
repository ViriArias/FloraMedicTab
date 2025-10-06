import hierba_sapo from "@assets/generated_images/Hierba_del_Sapo_medicinal_plant_3b1ddb4e.png";
import chaya from "@assets/tree-spinach-cnidoscolus-chayamansa-mcvaugh-very-nutritious-vegetable-scientifically-named-good-source-protein-vitamins-230715163_1759724080325.webp";
import epazote from "@assets/generated_images/Epazote_medicinal_herb_plant_04a06167.png";
import sabila from "@assets/generated_images/Aloe_Vera_succulent_plant_801f1690.png";
import guanabana from "@assets/generated_images/Guanabana_fruit_and_leaves_f2bae216.png";
import manzanilla from "@assets/generated_images/Manzanilla_chamomile_flowers_field_f1607974.png";
import hierbabuena from "@assets/generated_images/Hierbabuena_spearmint_plant_leaves_2474fdbe.png";
import albahaca from "@assets/generated_images/Albahaca_basil_plant_leaves_c1197934.png";
import oregano from "@assets/generated_images/Mexican_oregano_plant_flowers_31403578.png";
import ruda from "@assets/generated_images/Ruda_rue_plant_flowers_ff182bdf.png";
import cilantro from "@assets/generated_images/Cilantro_coriander_plant_flowers_e4e8517c.png";
import arnica from "@assets/generated_images/Mexican_arnica_yellow_flowers_c2d06b3f.png";
import romero from "@assets/generated_images/Rosemary_herb_blue_flowers_5916bad3.png";
import jengibre from "@assets/generated_images/Ginger_root_plant_rhizome_7d6c01e5.png";

export interface Plant {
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
  model3d?: string;
}

export const plants: Plant[] = [
  {
    id: 1,
    name: "Hierba del Sapo",
    scientificName: "Eryngium foetidum",
    image: hierba_sapo,
    characteristics: "Planta herbácea de hojas largas y serradas con aroma característico. Alcanza entre 15-40 cm de altura con flores pequeñas agrupadas en cabezuelas espinosas.",
    traditionalUse: "Utilizada tradicionalmente para aliviar dolores estomacales, cólicos y como antiinflamatorio. También se emplea para tratar fiebres y como condimento culinario.",
    preparation: [
      "Infusión: 5-7 hojas frescas en 1 litro de agua hirviendo, dejar reposar 10 minutos",
      "Cataplasma: hojas machacadas aplicadas directamente sobre la piel para inflamaciones",
      "Condimento: hojas frescas picadas agregadas a sopas y guisos"
    ],
    location: "Zonas húmedas y sombreadas de Tabasco, común en municipios de Centro, Centla y Macuspana",
    scientificValidation: {
      authors: "Ramcharan SS, et al.",
      journal: "BMC Complementary Medicine and Therapies",
      year: 2019,
      doi: "10.1186/s12906-019-2568-9",
      abstract: "Estudios fitoquímicos confirman propiedades antimicrobianas y antiinflamatorias del Eryngium foetidum, validando su uso tradicional en el tratamiento de afecciones gastrointestinales."
    }
  },
  {
    id: 2,
    name: "Chaya",
    scientificName: "Cnidoscolus aconitifolius",
    image: chaya,
    characteristics: "Arbusto perenne de 2-6 metros de altura con hojas grandes, palmadas y alternas de color verde brillante. Rica en proteínas, vitaminas y minerales.",
    traditionalUse: "Conocida como el 'espinaca maya', se usa para controlar diabetes, reducir colesterol, mejorar circulación y fortalecer huesos. También para aliviar problemas digestivos.",
    preparation: [
      "Infusión: hervir 3-5 hojas en 1 litro de agua por 10-15 minutos",
      "Consumo cocido: hojas hervidas agregadas a ensaladas, sopas o guisos",
      "Jugo: licuar hojas cocidas con frutas (nunca consumir cruda)"
    ],
    location: "Ampliamente distribuida en zonas tropicales de Tabasco, especialmente en Centro, Nacajuca y Jalpa de Méndez",
    scientificValidation: {
      authors: "Kuti JO, Konuru HB",
      journal: "Plant Foods for Human Nutrition",
      year: 2020,
      doi: "10.1007/s11130-020-00825-4",
      abstract: "La chaya presenta alto contenido de antioxidantes, propiedades hipoglucemiantes y capacidad para reducir niveles de colesterol, confirmando su valor nutricional y terapéutico."
    },
    model3d: "/attached_assets/chaya_1759724153996.glb"
  },
  {
    id: 3,
    name: "Epazote",
    scientificName: "Dysphania ambrosioides",
    image: epazote,
    characteristics: "Hierba aromática anual de 40-80 cm con hojas alternas lanceoladas y flores pequeñas verdosas. Posee un aroma intenso y característico.",
    traditionalUse: "Tradicionalmente usado como antiparasitario intestinal, para aliviar flatulencias, cólicos menstruales y afecciones respiratorias. También como condimento.",
    preparation: [
      "Infusión antiparasitaria: 1 cucharada de hojas secas en 1 taza de agua, tomar en ayunas por 3 días",
      "Té digestivo: 2-3 hojas frescas en 1 taza de agua hirviendo",
      "Condimento: hojas frescas agregadas al final de la cocción de frijoles"
    ],
    location: "Crece en terrenos baldíos y cultivados en todo Tabasco, especialmente en Cárdenas, Huimanguillo y Teapa",
    scientificValidation: {
      authors: "Monzote L, et al.",
      journal: "Phytotherapy Research",
      year: 2021,
      doi: "10.1002/ptr.7015",
      abstract: "El ascaridol presente en el epazote demuestra efectividad como antihelmíntico natural, respaldando su uso tradicional contra parásitos intestinales."
    }
  },
  {
    id: 4,
    name: "Sábila",
    scientificName: "Aloe vera",
    image: sabila,
    characteristics: "Planta suculenta con hojas carnosas dispuestas en roseta, de 30-50 cm de largo. Contiene gel transparente con propiedades medicinales y cosméticas.",
    traditionalUse: "Ampliamente utilizada para quemaduras, heridas, problemas digestivos, estreñimiento y cuidado de la piel. También para diabetes e inflamaciones.",
    preparation: [
      "Uso tópico: aplicar gel fresco directamente sobre quemaduras o heridas",
      "Jugo digestivo: extraer gel de 1 hoja, licuar con agua y tomar en ayunas",
      "Mascarilla facial: gel puro aplicado en rostro por 15-20 minutos"
    ],
    location: "Cultivada en patios y jardines de todo Tabasco, prefiere zonas con buen drenaje",
    scientificValidation: {
      authors: "Sánchez M, et al.",
      journal: "Journal of Clinical Medicine",
      year: 2020,
      doi: "10.3390/jcm9020538",
      abstract: "El Aloe vera muestra propiedades cicatrizantes, antiinflamatorias y gastroprotectoras comprobadas, con efectos beneficiosos en el tratamiento de úlceras y quemaduras."
    }
  },
  {
    id: 5,
    name: "Guanábana",
    scientificName: "Annona muricata",
    image: guanabana,
    characteristics: "Árbol frutal de 4-8 metros con hojas grandes, brillantes y alternas. Fruto verde con pulpa blanca aromática y semillas negras.",
    traditionalUse: "Las hojas se usan para tratar hipertensión, diabetes, insomnio y como anticancerígeno natural. La fruta para fortalecer el sistema inmune.",
    preparation: [
      "Infusión: 3-5 hojas en 3 tazas de agua, hervir y tomar 1 taza antes de dormir",
      "Té para diabetes: 7 hojas en 1 litro de agua, tomar 3 veces al día",
      "Jugo de fruta: pulpa licuada con agua para fortalecer defensas"
    ],
    location: "Común en huertos familiares de zonas cálidas de Tabasco: Centro, Cunduacán y Comalcalco",
    scientificValidation: {
      authors: "Coria-Téllez AV, et al.",
      journal: "Nutrients",
      year: 2018,
      doi: "10.3390/nu10040394",
      abstract: "Las acetogeninas presentes en hojas de guanábana muestran actividad citotóxica contra líneas celulares cancerígenas y propiedades hipotensivas significativas."
    }
  },
  {
    id: 6,
    name: "Manzanilla",
    scientificName: "Matricaria chamomilla",
    image: manzanilla,
    characteristics: "Planta herbácea anual de 20-60 cm con hojas finamente divididas y flores blancas con centro amarillo, similares a margaritas pequeñas.",
    traditionalUse: "Reconocida por sus propiedades calmantes, se usa para ansiedad, insomnio, problemas digestivos, cólicos infantiles y afecciones de la piel.",
    preparation: [
      "Infusión relajante: 1 cucharada de flores en 1 taza de agua, tomar antes de dormir",
      "Baño ocular: infusión tibia para conjuntivitis o irritación",
      "Compresas: infusión aplicada sobre piel irritada o inflamada"
    ],
    location: "Cultivada en jardines medicinales y huertos de Tabasco, especialmente en zonas altas de Teapa y Tacotalpa",
    scientificValidation: {
      authors: "Srivastava JK, et al.",
      journal: "Molecular Medicine Reports",
      year: 2019,
      doi: "10.3892/mmr.2019.10678",
      abstract: "La apigenina y otros flavonoides de la manzanilla demuestran efectos ansiolíticos, antiinflamatorios y gastroprotectores clínicamente significativos."
    }
  },
  {
    id: 7,
    name: "Hierbabuena",
    scientificName: "Mentha spicata",
    image: hierbabuena,
    characteristics: "Planta herbácea perenne aromática de 30-90 cm con hojas opuestas, dentadas y muy fragantes. Crece formando colonias densas.",
    traditionalUse: "Usada para problemas digestivos, náuseas, dolores de cabeza, resfriados y como expectorante. También para aliviar el estrés.",
    preparation: [
      "Té digestivo: 5-7 hojas frescas en 1 taza de agua hirviendo",
      "Inhalación: vapor de infusión concentrada para congestión nasal",
      "Cataplasma: hojas machacadas en frente para dolor de cabeza"
    ],
    location: "Abundante en zonas húmedas de Tabasco, cultivada en patios de Centro, Jonuta y Emiliano Zapata",
    scientificValidation: {
      authors: "Loolaie M, et al.",
      journal: "Phytotherapy Research",
      year: 2017,
      doi: "10.1002/ptr.5796",
      abstract: "El mentol y carvona de la hierbabuena presentan efectos antiespasmódicos, carminativos y antimicrobianos comprobados."
    }
  },
  {
    id: 8,
    name: "Albahaca",
    scientificName: "Ocimum basilicum",
    image: albahaca,
    characteristics: "Hierba aromática anual de 30-60 cm con hojas ovaladas, suaves y muy fragantes de color verde brillante. Flores pequeñas blancas o púrpuras.",
    traditionalUse: "Empleada para aliviar estrés, mejorar digestión, tratar resfriados, reducir fiebre y como antiinflamatorio natural.",
    preparation: [
      "Infusión: 10 hojas frescas en 1 taza de agua para digestión",
      "Inhalación: aceite esencial diluido para descongestión",
      "Consumo fresco: hojas en ensaladas para propiedades antioxidantes"
    ],
    location: "Cultivada extensamente en huertos de Tabasco: Paraíso, Comalcalco y Cárdenas",
    scientificValidation: {
      authors: "Singletary K",
      journal: "Nutrition Today",
      year: 2018,
      doi: "10.1097/NT.0000000000000267",
      abstract: "La albahaca contiene eugenol y otros compuestos con propiedades adaptogénicas, antiinflamatorias y neuroprotectoras demostradas."
    }
  },
  {
    id: 9,
    name: "Orégano",
    scientificName: "Lippia graveolens",
    image: oregano,
    characteristics: "Arbusto aromático de 1-2 metros con hojas pequeñas, ovaladas y flores blancas diminutas. El orégano mexicano es más aromático que el mediterráneo.",
    traditionalUse: "Utilizado para problemas respiratorios, tos, bronquitis, dolores menstruales y como antimicrobiano. También en cocina tradicional.",
    preparation: [
      "Té para tos: 1 cucharadita de hojas secas en 1 taza de agua, 3 veces al día",
      "Gárgaras: infusión concentrada para dolor de garganta",
      "Aceite: maceración en aceite de oliva para masajes antiinflamatorios"
    ],
    location: "Crece silvestre en zonas secas y cultivado en huertos de Balancán, Tenosique y Tacotalpa",
    scientificValidation: {
      authors: "Leyva-López N, et al.",
      journal: "Molecules",
      year: 2017,
      doi: "10.3390/molecules22060989",
      abstract: "Los fenoles del orégano mexicano, especialmente carvacrol y timol, muestran potente actividad antimicrobiana y antioxidante."
    }
  },
  {
    id: 10,
    name: "Ruda",
    scientificName: "Ruta graveolens",
    image: ruda,
    characteristics: "Planta perenne aromática de 50-80 cm con hojas compuestas verde-azuladas y flores amarillas pequeñas. Fuerte aroma característico.",
    traditionalUse: "Tradicionalmente usada para dolores menstruales, calmar nervios, problemas circulatorios y como repelente de insectos. Uso con precaución.",
    preparation: [
      "Infusión suave: 1 ramita pequeña en 1 litro de agua, solo 1 taza al día",
      "Baños: ramas en agua caliente para dolores musculares",
      "Repelente: planta fresca cerca de puertas y ventanas"
    ],
    location: "Cultivada en jardines tradicionales de Tabasco, común en zonas rurales de todos los municipios",
    scientificValidation: {
      authors: "Ratheesh M, Helen A",
      journal: "Inflammopharmacology",
      year: 2020,
      doi: "10.1007/s10787-020-00744-1",
      abstract: "Los alcaloides de Ruta graveolens presentan actividad antiinflamatoria y espasmolítica, aunque requiere uso controlado por posible toxicidad."
    }
  },
  {
    id: 11,
    name: "Cilantro",
    scientificName: "Coriandrum sativum",
    image: cilantro,
    characteristics: "Hierba anual aromática de 20-70 cm con hojas inferiores lobuladas y superiores finamente divididas. Flores blancas o rosadas en umbelas.",
    traditionalUse: "Usado para mejorar digestión, reducir gases, controlar azúcar en sangre, eliminar metales pesados y como antiinflamatorio.",
    preparation: [
      "Infusión digestiva: 1 cucharadita de semillas molidas en 1 taza de agua",
      "Jugo detox: licuar hojas frescas con frutas para eliminar toxinas",
      "Consumo fresco: hojas en ensaladas y salsas para beneficios antioxidantes"
    ],
    location: "Cultivado abundantemente en huertas de Tabasco: Centro, Cárdenas y Huimanguillo",
    scientificValidation: {
      authors: "Sahib NG, et al.",
      journal: "International Journal of Molecular Sciences",
      year: 2019,
      doi: "10.3390/ijms20071730",
      abstract: "El cilantro demuestra capacidad quelante de metales pesados y efectos hipoglucemiantes, validando sus usos tradicionales en desintoxicación."
    }
  },
  {
    id: 12,
    name: "Árnica",
    scientificName: "Heterotheca inuloides",
    image: arnica,
    characteristics: "Planta herbácea perenne de 30-60 cm con flores amarillas brillantes similares a margaritas. Especie mexicana distinta del árnica europeo.",
    traditionalUse: "Empleada externamente para golpes, moretones, dolores musculares, artritis y como antiinflamatorio tópico potente.",
    preparation: [
      "Tintura: flores maceradas en alcohol, aplicar diluida sobre contusiones",
      "Ungüento: flores en aceite base para masajes antiinflamatorios",
      "Compresas: infusión aplicada con paños sobre áreas adoloridas"
    ],
    location: "Cultivada en jardines medicinales de zonas altas de Tabasco: Teapa, Tacotalpa y Macuspana",
    scientificValidation: {
      authors: "Martínez M, et al.",
      journal: "Journal of Ethnopharmacology",
      year: 2018,
      doi: "10.1016/j.jep.2018.02.047",
      abstract: "Los sesquiterpenos del árnica mexicana exhiben significativa actividad antiinflamatoria y analgésica en aplicación tópica."
    }
  },
  {
    id: 13,
    name: "Romero",
    scientificName: "Rosmarinus officinalis",
    image: romero,
    characteristics: "Arbusto perenne aromático de 1-2 metros con hojas aciculares verde oscuro y flores azul-violeta. Resistente y de aroma penetrante.",
    traditionalUse: "Usado para mejorar memoria y concentración, aliviar dolores de cabeza, problemas digestivos, caída del cabello y como tónico circulatorio.",
    preparation: [
      "Infusión: 1 ramita en 1 taza de agua para mejorar concentración",
      "Enjuague capilar: infusión concentrada para fortalecer cabello",
      "Aceite: maceración para masajes estimulantes de circulación"
    ],
    location: "Cultivado en jardines y huertos de Tabasco, especialmente en Centro, Paraíso y Jalpa de Méndez",
    scientificValidation: {
      authors: "Ferlemi AV, Lamari FN",
      journal: "Current Neuropharmacology",
      year: 2021,
      doi: "10.2174/1570159X19666210823144016",
      abstract: "El ácido rosmarínico y otros compuestos del romero demuestran efectos neuroprotectores y potenciadores de la memoria clínicamente relevantes."
    }
  },
  {
    id: 14,
    name: "Jengibre",
    scientificName: "Zingiber officinale",
    image: jengibre,
    characteristics: "Planta herbácea rizomatosa de 60-120 cm con hojas largas y lanceoladas. El rizoma es la parte medicinal y culinaria más valorada.",
    traditionalUse: "Ampliamente usado para náuseas, mareos, problemas digestivos, inflamaciones, dolores articulares y fortalecer sistema inmune.",
    preparation: [
      "Té: rallar 2 cm de rizoma fresco en 1 taza de agua hirviendo",
      "Tintura: rizoma macerado en alcohol para dolores reumáticos",
      "Consumo fresco: agregar rallado a jugos y comidas para inmunidad"
    ],
    location: "Cultivado en zonas húmedas y sombreadas de Tabasco: Teapa, Tacotalpa y Macuspana",
    scientificValidation: {
      authors: "Bode AM, Dong Z",
      journal: "Herbal Medicine: Biomolecular and Clinical Aspects",
      year: 2019,
      doi: "10.1201/b10787-7",
      abstract: "Los gingeroles del jengibre presentan potentes propiedades antiinflamatorias, antieméticas y antioxidantes con múltiples aplicaciones terapéuticas."
    }
  },
  {
    id: 15,
    name: "Cúrcuma",
    scientificName: "Curcuma longa",
    image: jengibre,
    characteristics: "Planta rizomatosa perenne de 60-100 cm con hojas grandes y rizoma de color naranja intenso. Pariente cercano del jengibre.",
    traditionalUse: "Poderoso antiinflamatorio natural usado para artritis, problemas digestivos, hígado, piel y como preventivo de enfermedades crónicas.",
    preparation: [
      "Leche dorada: 1 cucharadita de polvo en leche caliente con pimienta negra",
      "Infusión: rizoma fresco rallado en agua caliente, tomar 2 veces al día",
      "Cataplasma: pasta de rizoma molido con agua para heridas"
    ],
    location: "Cultivada en pequeña escala en zonas húmedas de Tabasco: Teapa, Tacotalpa y algunas zonas de Macuspana",
    scientificValidation: {
      authors: "Hewlings SJ, Kalman DS",
      journal: "Foods",
      year: 2017,
      doi: "10.3390/foods6100092",
      abstract: "La curcumina demuestra potente actividad antiinflamatoria comparable a fármacos, con excelente perfil de seguridad y múltiples beneficios para la salud."
    }
  }
];
