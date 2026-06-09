// ============================================================
// workers.js — Datos simulados de trabajadores para Trabajitos
// 36 trabajadores, 6 por categoría
// ============================================================

const WORKERS = [
  // ── ELECTRICIDAD ──────────────────────────────────────────
  {
    id: "e1",
    categoryId: "electricidad",
    name: "Carlos Mendoza",
    specialty: "Instalaciones eléctricas residenciales",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 4.9,
    experience: 8,
    jobsCompleted: 134,
    verified: true,
    phone: "+50588112233",
    whatsapp: "50588112233",
    location: "Managua",
    bio: "Electricista certificado con más de 8 años de experiencia en instalaciones residenciales y comerciales. Especializado en instalaciones seguras, tableros eléctricos y sistemas de iluminación LED.",
    reviews: [
      { author: "María López", rating: 5, comment: "Excelente trabajo, muy puntual y profesional.", date: "15 mayo 2025" },
      { author: "Roberto Silva", rating: 5, comment: "Resolvió el problema rápido y con garantía.", date: "2 abril 2025" },
      { author: "Ana García", rating: 4, comment: "Buen servicio, precio justo.", date: "18 marzo 2025" }
    ]
  },
  {
    id: "e2",
    categoryId: "electricidad",
    name: "Javier Rueda",
    specialty: "Tableros y sistemas trifásicos",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    rating: 4.7,
    experience: 12,
    jobsCompleted: 210,
    verified: true,
    phone: "+50588223344",
    whatsapp: "50588223344",
    location: "Masaya",
    bio: "Técnico electricista con certificación internacional. Experiencia en sistemas industriales y residenciales, reparación de tableros y mantenimiento preventivo.",
    reviews: [
      { author: "Luis Pérez", rating: 5, comment: "Muy profesional y responsable.", date: "10 mayo 2025" },
      { author: "Carmen Torres", rating: 4, comment: "Trabajo bien hecho, recomendado.", date: "22 abril 2025" }
    ]
  },
  {
    id: "e3",
    categoryId: "electricidad",
    name: "Miguel Ángel Flores",
    specialty: "Iluminación LED y ahorro energético",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    rating: 4.8,
    experience: 6,
    jobsCompleted: 98,
    verified: true,
    phone: "+50588334455",
    whatsapp: "50588334455",
    location: "Managua",
    bio: "Especialista en sistemas de iluminación LED, automatización del hogar y eficiencia energética. Ayudo a reducir tu factura eléctrica con soluciones modernas.",
    reviews: [
      { author: "Patricia Morales", rating: 5, comment: "Transformó mi hogar con iluminación LED. ¡Genial!", date: "5 mayo 2025" },
      { author: "Diego Hernández", rating: 5, comment: "Excelente asesoría y trabajo de calidad.", date: "14 marzo 2025" }
    ]
  },
  {
    id: "e4",
    categoryId: "electricidad",
    name: "Oscar Vásquez",
    specialty: "Mantenimiento y reparación eléctrica",
    image: "https://randomuser.me/api/portraits/men/62.jpg",
    rating: 4.6,
    experience: 10,
    jobsCompleted: 176,
    verified: true,
    phone: "+50588445566",
    whatsapp: "50588445566",
    location: "Carazo",
    bio: "Electricista con experiencia en mantenimiento correctivo y preventivo. Atención rápida a emergencias eléctricas las 24 horas.",
    reviews: [
      { author: "Sandra Núñez", rating: 5, comment: "Llegó en 30 minutos, resolvió todo.", date: "8 mayo 2025" },
      { author: "José Castillo", rating: 4, comment: "Buen trabajo, muy recomendado.", date: "30 abril 2025" }
    ]
  },
  {
    id: "e5",
    categoryId: "electricidad",
    name: "Andrés Chavarría",
    specialty: "Instalación de paneles solares",
    image: "https://randomuser.me/api/portraits/men/78.jpg",
    rating: 4.9,
    experience: 5,
    jobsCompleted: 63,
    verified: true,
    phone: "+50588556677",
    whatsapp: "50588556677",
    location: "Managua",
    bio: "Técnico certificado en energía solar fotovoltaica. Instalación de paneles, inversores y baterías para hogares y negocios.",
    reviews: [
      { author: "Fernanda Ríos", rating: 5, comment: "Instaló mi sistema solar perfectamente.", date: "20 abril 2025" },
      { author: "Ramón Espinoza", rating: 5, comment: "Muy profesional y conocedor del tema.", date: "5 abril 2025" }
    ]
  },
  {
    id: "e6",
    categoryId: "electricidad",
    name: "Luis Fernando Reyes",
    specialty: "Cableado estructurado y redes",
    image: "https://randomuser.me/api/portraits/men/85.jpg",
    rating: 4.7,
    experience: 9,
    jobsCompleted: 145,
    verified: true,
    phone: "+50588667788",
    whatsapp: "50588667788",
    location: "Masaya",
    bio: "Especialista en cableado estructurado, redes eléctricas y de datos. Instalaciones para oficinas, hogares y locales comerciales.",
    reviews: [
      { author: "Marcela Vega", rating: 5, comment: "Organizó todo el cableado de mi oficina.", date: "12 mayo 2025" },
      { author: "Tomás Aguirre", rating: 4, comment: "Trabajo limpio y ordenado.", date: "28 marzo 2025" }
    ]
  },

  // ── PLOMERÍA ──────────────────────────────────────────────
  {
    id: "p1",
    categoryId: "plomeria",
    name: "Roberto Centeno",
    specialty: "Instalaciones hidráulicas",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    rating: 4.8,
    experience: 15,
    jobsCompleted: 287,
    verified: true,
    phone: "+50577112233",
    whatsapp: "50577112233",
    location: "Managua",
    bio: "Plomero con 15 años de experiencia en instalaciones hidráulicas residenciales y comerciales. Especializado en tuberías, fosas sépticas y sistemas de agua potable.",
    reviews: [
      { author: "Elena Gutiérrez", rating: 5, comment: "Resolvió la fuga en menos de una hora.", date: "11 mayo 2025" },
      { author: "Mario Barrios", rating: 5, comment: "Excelente trabajo, muy limpio.", date: "3 mayo 2025" }
    ]
  },
  {
    id: "p2",
    categoryId: "plomeria",
    name: "Ernesto Palma",
    specialty: "Reparación de fugas y tuberías",
    image: "https://randomuser.me/api/portraits/men/36.jpg",
    rating: 4.7,
    experience: 8,
    jobsCompleted: 152,
    verified: true,
    phone: "+50577223344",
    whatsapp: "50577223344",
    location: "Carazo",
    bio: "Técnico especializado en detección y reparación de fugas, sustitución de tuberías y mantenimiento de sistemas hidrosanitarios.",
    reviews: [
      { author: "Gloria Medina", rating: 5, comment: "Encontró la fuga oculta que nadie encontraba.", date: "9 mayo 2025" },
      { author: "Arturo Campos", rating: 4, comment: "Rápido y eficiente, buen precio.", date: "25 abril 2025" }
    ]
  },
  {
    id: "p3",
    categoryId: "plomeria",
    name: "Héctor Laínez",
    specialty: "Instalación de baños y cocinas",
    image: "https://randomuser.me/api/portraits/men/48.jpg",
    rating: 4.9,
    experience: 11,
    jobsCompleted: 198,
    verified: true,
    phone: "+50577334455",
    whatsapp: "50577334455",
    location: "Managua",
    bio: "Plomero experto en instalación y remodelación de baños, cocinas y lavanderías. Trabajo con materiales de calidad y garantía en cada servicio.",
    reviews: [
      { author: "Silvia Ortega", rating: 5, comment: "Remodeló mi baño perfectamente.", date: "14 mayo 2025" },
      { author: "Pedro Canales", rating: 5, comment: "Trabajo impecable y a tiempo.", date: "7 abril 2025" }
    ]
  },
  {
    id: "p4",
    categoryId: "plomeria",
    name: "Nelson Tercero",
    specialty: "Sistemas de agua y tanques",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
    rating: 4.6,
    experience: 7,
    jobsCompleted: 109,
    verified: true,
    phone: "+50577445566",
    whatsapp: "50577445566",
    location: "Masaya",
    bio: "Especialista en instalación de tanques de agua, bombas sumergibles y sistemas de presión domiciliar.",
    reviews: [
      { author: "Rosa Espinal", rating: 4, comment: "Instaló mi bomba de agua sin problemas.", date: "6 mayo 2025" },
      { author: "Alfredo Bravo", rating: 5, comment: "Muy puntual y profesional.", date: "15 marzo 2025" }
    ]
  },
  {
    id: "p5",
    categoryId: "plomeria",
    name: "David Sandino",
    specialty: "Plomería de emergencias",
    image: "https://randomuser.me/api/portraits/men/67.jpg",
    rating: 4.8,
    experience: 13,
    jobsCompleted: 234,
    verified: true,
    phone: "+50577556677",
    whatsapp: "50577556677",
    location: "Managua",
    bio: "Plomero disponible para emergencias. Atención rápida ante fugas, atascamientos y daños en tuberías. Disponible 7 días a la semana.",
    reviews: [
      { author: "Claudia Mendez", rating: 5, comment: "Llegó en 20 minutos, salvó mi casa.", date: "13 mayo 2025" },
      { author: "Ignacio Ruiz", rating: 5, comment: "Muy confiable para emergencias.", date: "29 abril 2025" }
    ]
  },
  {
    id: "p6",
    categoryId: "plomeria",
    name: "Felipe Aguirre",
    specialty: "Fontanería y acabados",
    image: "https://randomuser.me/api/portraits/men/73.jpg",
    rating: 4.7,
    experience: 9,
    jobsCompleted: 167,
    verified: true,
    phone: "+50577667788",
    whatsapp: "50577667788",
    location: "Carazo",
    bio: "Plomero especializado en acabados de alta calidad, instalación de grifería y sistemas sanitarios modernos.",
    reviews: [
      { author: "Nora Salgado", rating: 5, comment: "Instaló toda la grifería nueva perfectamente.", date: "10 mayo 2025" },
      { author: "Blas Contreras", rating: 4, comment: "Trabajo bien hecho, recomendado.", date: "18 abril 2025" }
    ]
  },

  // ── JARDINERÍA ────────────────────────────────────────────
  {
    id: "j1",
    categoryId: "jardineria",
    name: "Antonio Mejía",
    specialty: "Diseño y mantenimiento de jardines",
    image: "https://randomuser.me/api/portraits/men/29.jpg",
    rating: 4.9,
    experience: 7,
    jobsCompleted: 118,
    verified: true,
    phone: "+50566112233",
    whatsapp: "50566112233",
    location: "Managua",
    bio: "Paisajista con pasión por los jardines tropicales. Diseño, siembra, poda y mantenimiento de jardines residenciales y empresariales.",
    reviews: [
      { author: "Beatriz Solano", rating: 5, comment: "Transformó mi jardín completamente.", date: "16 mayo 2025" },
      { author: "César Moreno", rating: 5, comment: "Muy detallista y creativo.", date: "4 mayo 2025" }
    ]
  },
  {
    id: "j2",
    categoryId: "jardineria",
    name: "Sergio Calero",
    specialty: "Poda y control de plagas",
    image: "https://randomuser.me/api/portraits/men/39.jpg",
    rating: 4.7,
    experience: 10,
    jobsCompleted: 201,
    verified: true,
    phone: "+50566223344",
    whatsapp: "50566223344",
    location: "Masaya",
    bio: "Especialista en poda técnica de árboles y arbustos, control de plagas y fumigación de jardines. Uso de productos ecológicos.",
    reviews: [
      { author: "Diana Fonseca", rating: 5, comment: "Podó mis árboles de forma experta.", date: "11 mayo 2025" },
      { author: "Edgar Ríos", rating: 4, comment: "Buen trabajo con las plagas.", date: "2 abril 2025" }
    ]
  },
  {
    id: "j3",
    categoryId: "jardineria",
    name: "Ramón Zelaya",
    specialty: "Sistemas de riego",
    image: "https://randomuser.me/api/portraits/men/57.jpg",
    rating: 4.8,
    experience: 6,
    jobsCompleted: 87,
    verified: true,
    phone: "+50566334455",
    whatsapp: "50566334455",
    location: "Carazo",
    bio: "Técnico en instalación de sistemas de riego automatizados, aspersores y goteo. Ahorra agua y mantén tu jardín siempre verde.",
    reviews: [
      { author: "Flor Jiménez", rating: 5, comment: "Instaló el riego automático perfecto.", date: "8 mayo 2025" },
      { author: "Gustavo Torres", rating: 5, comment: "Sistema de riego impecable.", date: "20 marzo 2025" }
    ]
  },
  {
    id: "j4",
    categoryId: "jardineria",
    name: "Mauricio Herrera",
    specialty: "Jardines verticales y ornamentales",
    image: "https://randomuser.me/api/portraits/men/64.jpg",
    rating: 4.9,
    experience: 5,
    jobsCompleted: 73,
    verified: true,
    phone: "+50566445566",
    whatsapp: "50566445566",
    location: "Managua",
    bio: "Diseñador de jardines verticales, interiores y ornamentales. Especializado en plantas tropicales y decoración verde para espacios modernos.",
    reviews: [
      { author: "Iveth Castro", rating: 5, comment: "Mi jardín vertical quedó hermoso.", date: "15 mayo 2025" },
      { author: "Joel Vargas", rating: 5, comment: "Muy creativo e innovador.", date: "28 abril 2025" }
    ]
  },
  {
    id: "j5",
    categoryId: "jardineria",
    name: "Eduardo Sequeira",
    specialty: "Césped y prados naturales",
    image: "https://randomuser.me/api/portraits/men/71.jpg",
    rating: 4.6,
    experience: 8,
    jobsCompleted: 156,
    verified: true,
    phone: "+50566556677",
    whatsapp: "50566556677",
    location: "Masaya",
    bio: "Especialista en instalación y mantenimiento de césped natural. Resiembra, fertilización y corte regular para un prado perfecto.",
    reviews: [
      { author: "Karen Mendez", rating: 5, comment: "Mi jardín quedó como campo de golf.", date: "7 mayo 2025" },
      { author: "Lorenzo Muñoz", rating: 4, comment: "Buen trabajo con el césped.", date: "14 abril 2025" }
    ]
  },
  {
    id: "j6",
    categoryId: "jardineria",
    name: "Pablo Aburto",
    specialty: "Huertos y jardines orgánicos",
    image: "https://randomuser.me/api/portraits/men/83.jpg",
    rating: 4.8,
    experience: 4,
    jobsCompleted: 61,
    verified: true,
    phone: "+50566667788",
    whatsapp: "50566667788",
    location: "Carazo",
    bio: "Experto en creación de huertos orgánicos domésticos, compostaje y jardinería sostenible. Disfruta de verduras frescas en tu propio hogar.",
    reviews: [
      { author: "Margarita Vidal", rating: 5, comment: "Instaló mi huerto orgánico genial.", date: "12 mayo 2025" },
      { author: "Nicolás Prado", rating: 5, comment: "Aprendí mucho con sus consejos.", date: "5 abril 2025" }
    ]
  },

  // ── ALBAÑILERÍA ───────────────────────────────────────────
  {
    id: "a1",
    categoryId: "albanileria",
    name: "Ismael Guerrero",
    specialty: "Construcción y ampliaciones",
    image: "https://randomuser.me/api/portraits/men/25.jpg",
    rating: 4.8,
    experience: 18,
    jobsCompleted: 312,
    verified: true,
    phone: "+50555112233",
    whatsapp: "50555112233",
    location: "Managua",
    bio: "Maestro de obras con 18 años de experiencia. Construcción de casas, ampliaciones, levantado de paredes y acabados de alta calidad.",
    reviews: [
      { author: "Ofelia Reyes", rating: 5, comment: "Construyó mi cuarto adicional perfectamente.", date: "14 mayo 2025" },
      { author: "Pablo Centeno", rating: 5, comment: "Excelente calidad de trabajo.", date: "6 mayo 2025" }
    ]
  },
  {
    id: "a2",
    categoryId: "albanileria",
    name: "Vicente Navarrete",
    specialty: "Pisos y enchapes",
    image: "https://randomuser.me/api/portraits/men/44.jpg",
    rating: 4.9,
    experience: 12,
    jobsCompleted: 224,
    verified: true,
    phone: "+50555223344",
    whatsapp: "50555223344",
    location: "Masaya",
    bio: "Especialista en instalación de pisos cerámicos, porcelanato, terracota y enchapes decorativos. Resultados perfectos y duraderos.",
    reviews: [
      { author: "Quirina Sandoval", rating: 5, comment: "Mis pisos quedaron perfectos.", date: "13 mayo 2025" },
      { author: "Rodrigo Meza", rating: 5, comment: "Trabajo de alta precisión.", date: "1 mayo 2025" }
    ]
  },
  {
    id: "a3",
    categoryId: "albanileria",
    name: "Wilfredo Espinoza",
    specialty: "Repello y acabados finos",
    image: "https://randomuser.me/api/portraits/men/59.jpg",
    rating: 4.7,
    experience: 9,
    jobsCompleted: 178,
    verified: true,
    phone: "+50555334455",
    whatsapp: "50555334455",
    location: "Carazo",
    bio: "Maestro en repello, fino y acabados exteriores e interiores. Paredes lisas y perfectas para pintar o decorar.",
    reviews: [
      { author: "Sara Ugarte", rating: 5, comment: "Repello perfecto, paredes como nueva.", date: "10 mayo 2025" },
      { author: "Tomás Veloz", rating: 4, comment: "Buen acabado y precio justo.", date: "22 marzo 2025" }
    ]
  },
  {
    id: "a4",
    categoryId: "albanileria",
    name: "Gerardo Obando",
    specialty: "Reparaciones y mantenimiento",
    image: "https://randomuser.me/api/portraits/men/68.jpg",
    rating: 4.6,
    experience: 14,
    jobsCompleted: 267,
    verified: true,
    phone: "+50555445566",
    whatsapp: "50555445566",
    location: "Managua",
    bio: "Albañil con amplia experiencia en reparaciones menores y mayores, impermeabilización de techos y paredes, y mantenimiento general.",
    reviews: [
      { author: "Ursula Franco", rating: 5, comment: "Reparó mi techo antes de lluvias.", date: "9 mayo 2025" },
      { author: "Victor Solís", rating: 4, comment: "Rápido y confiable.", date: "17 abril 2025" }
    ]
  },
  {
    id: "a5",
    categoryId: "albanileria",
    name: "Bernardo Cuarezma",
    specialty: "Estructuras metálicas y concreto",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
    rating: 4.8,
    experience: 16,
    jobsCompleted: 189,
    verified: true,
    phone: "+50555556677",
    whatsapp: "50555556677",
    location: "Masaya",
    bio: "Especialista en fundaciones, columnas, vigas y estructuras de concreto armado. Experiencia en proyectos residenciales y pequeñas obras comerciales.",
    reviews: [
      { author: "Wendy Ortiz", rating: 5, comment: "Fundación sólida y bien hecha.", date: "7 mayo 2025" },
      { author: "Xavier Mora", rating: 5, comment: "Profesional y muy técnico.", date: "24 abril 2025" }
    ]
  },
  {
    id: "a6",
    categoryId: "albanileria",
    name: "Arnaldo Mairena",
    specialty: "Techos y cubiertas",
    image: "https://randomuser.me/api/portraits/men/88.jpg",
    rating: 4.7,
    experience: 11,
    jobsCompleted: 143,
    verified: true,
    phone: "+50555667788",
    whatsapp: "50555667788",
    location: "Carazo",
    bio: "Técnico en instalación y reparación de techos de zinc, teja y losa. Impermeabilización garantizada para la temporada de lluvias.",
    reviews: [
      { author: "Yanira Blandón", rating: 5, comment: "Techó mi casa antes del invierno.", date: "6 mayo 2025" },
      { author: "Zacarías López", rating: 4, comment: "Buen trabajo, sin goteras.", date: "19 marzo 2025" }
    ]
  },

  // ── PINTURA ───────────────────────────────────────────────
  {
    id: "pi1",
    categoryId: "pintura",
    name: "Rodrigo Pastrana",
    specialty: "Pintura interior y exterior",
    image: "https://randomuser.me/api/portraits/men/27.jpg",
    rating: 4.9,
    experience: 10,
    jobsCompleted: 189,
    verified: true,
    phone: "+50544112233",
    whatsapp: "50544112233",
    location: "Managua",
    bio: "Pintor profesional especializado en acabados interiores y exteriores. Uso de pinturas de alta calidad y técnicas modernas para resultados duraderos.",
    reviews: [
      { author: "Amalia Cuadra", rating: 5, comment: "Pintó toda mi casa en 2 días.", date: "15 mayo 2025" },
      { author: "Bernardo Tapia", rating: 5, comment: "Acabado perfecto, sin goteos.", date: "8 mayo 2025" }
    ]
  },
  {
    id: "pi2",
    categoryId: "pintura",
    name: "Cristóbal Lacayo",
    specialty: "Pintura decorativa y texturas",
    image: "https://randomuser.me/api/portraits/men/43.jpg",
    rating: 4.8,
    experience: 8,
    jobsCompleted: 134,
    verified: true,
    phone: "+50544223344",
    whatsapp: "50544223344",
    location: "Masaya",
    bio: "Artista decorativo especializado en pinturas texturizadas, acabados en tiza, mármol y técnicas decorativas para interiores únicos.",
    reviews: [
      { author: "Carolina Pérez", rating: 5, comment: "Mi sala quedó como una revista.", date: "12 mayo 2025" },
      { author: "Darío Mena", rating: 5, comment: "Técnica impresionante.", date: "29 abril 2025" }
    ]
  },
  {
    id: "pi3",
    categoryId: "pintura",
    name: "Emilio Loza",
    specialty: "Pintura anticorrosiva y metales",
    image: "https://randomuser.me/api/portraits/men/53.jpg",
    rating: 4.7,
    experience: 13,
    jobsCompleted: 221,
    verified: true,
    phone: "+50544334455",
    whatsapp: "50544334455",
    location: "Carazo",
    bio: "Especialista en pintura anticorrosiva para estructuras metálicas, verjas, portones y equipos industriales. Protege tu inversión.",
    reviews: [
      { author: "Esther Gómez", rating: 5, comment: "Mi portón quedó como nuevo.", date: "11 mayo 2025" },
      { author: "Francisco Núñez", rating: 4, comment: "Buen trabajo anticorrosivo.", date: "3 abril 2025" }
    ]
  },
  {
    id: "pi4",
    categoryId: "pintura",
    name: "Gilberto Toruño",
    specialty: "Pintura de fachadas",
    image: "https://randomuser.me/api/portraits/men/66.jpg",
    rating: 4.6,
    experience: 7,
    jobsCompleted: 112,
    verified: true,
    phone: "+50544445566",
    whatsapp: "50544445566",
    location: "Managua",
    bio: "Pintor especializado en fachadas y exteriores. Preparación de superficies, selladores y pinturas resistentes a la intemperie tropical.",
    reviews: [
      { author: "Graciela Vindell", rating: 5, comment: "Mi casa luce nueva.", date: "9 mayo 2025" },
      { author: "Hugo Mayorga", rating: 4, comment: "Buen trabajo en la fachada.", date: "16 abril 2025" }
    ]
  },
  {
    id: "pi5",
    categoryId: "pintura",
    name: "Iván Salazar",
    specialty: "Murales y arte urbano",
    image: "https://randomuser.me/api/portraits/men/74.jpg",
    rating: 4.9,
    experience: 6,
    jobsCompleted: 78,
    verified: true,
    phone: "+50544556677",
    whatsapp: "50544556677",
    location: "Masaya",
    bio: "Artista muralista con experiencia en arte urbano, murales temáticos para empresas, escuelas y espacios creativos.",
    reviews: [
      { author: "Ingrid Téllez", rating: 5, comment: "Mural hermoso en mi restaurante.", date: "14 mayo 2025" },
      { author: "Julio Cuarezma", rating: 5, comment: "Arte impresionante.", date: "26 abril 2025" }
    ]
  },
  {
    id: "pi6",
    categoryId: "pintura",
    name: "Karlo Bermúdez",
    specialty: "Pintura y mantenimiento de edificios",
    image: "https://randomuser.me/api/portraits/men/81.jpg",
    rating: 4.7,
    experience: 11,
    jobsCompleted: 167,
    verified: true,
    phone: "+50544667788",
    whatsapp: "50544667788",
    location: "Carazo",
    bio: "Pintor con equipo especializado para edificios y condominios. Andamios, pinturas impermeabilizantes y trabajo en altura seguro.",
    reviews: [
      { author: "Laura Sequeira", rating: 5, comment: "Pintó el edificio sin interrupciones.", date: "8 mayo 2025" },
      { author: "Marco Robleto", rating: 4, comment: "Muy profesional y organizado.", date: "21 marzo 2025" }
    ]
  },

  // ── LIMPIEZA DOMÉSTICA ────────────────────────────────────
  {
    id: "l1",
    categoryId: "limpieza",
    name: "Sofía Martínez",
    specialty: "Limpieza residencial profunda",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    rating: 4.9,
    experience: 6,
    jobsCompleted: 203,
    verified: true,
    phone: "+50533112233",
    whatsapp: "50533112233",
    location: "Managua",
    bio: "Profesional de la limpieza con experiencia en limpieza profunda residencial. Uso de productos biodegradables y técnicas eficientes para un hogar reluciente.",
    reviews: [
      { author: "Natalia Briceño", rating: 5, comment: "Mi casa quedó impecable.", date: "16 mayo 2025" },
      { author: "Omar Sevilla", rating: 5, comment: "Muy detallista y puntual.", date: "9 mayo 2025" }
    ]
  },
  {
    id: "l2",
    categoryId: "limpieza",
    name: "Verónica Guzmán",
    specialty: "Limpieza de oficinas y locales",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 4.8,
    experience: 8,
    jobsCompleted: 167,
    verified: true,
    phone: "+50533223344",
    whatsapp: "50533223344",
    location: "Masaya",
    bio: "Especialista en limpieza comercial y de oficinas. Horarios flexibles incluyendo fines de semana. Equipada con aspiradora industrial y productos profesionales.",
    reviews: [
      { author: "Paola Orozco", rating: 5, comment: "Oficina perfecta cada semana.", date: "13 mayo 2025" },
      { author: "Quintín Escobar", rating: 4, comment: "Muy profesional y discreta.", date: "4 mayo 2025" }
    ]
  },
  {
    id: "l3",
    categoryId: "limpieza",
    name: "Alexandra Dávila",
    specialty: "Limpieza post-construcción",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    rating: 4.9,
    experience: 5,
    jobsCompleted: 89,
    verified: true,
    phone: "+50533334455",
    whatsapp: "50533334455",
    location: "Carazo",
    bio: "Experta en limpieza post-construcción y remodelación. Eliminación de polvo de construcción, sellado de pisos y limpieza de vidrios y marcos.",
    reviews: [
      { author: "Rebeca Flores", rating: 5, comment: "Limpió después de la remodelación genial.", date: "10 mayo 2025" },
      { author: "Samuel Acosta", rating: 5, comment: "Trabajo exhaustivo y completo.", date: "27 abril 2025" }
    ]
  },
  {
    id: "l4",
    categoryId: "limpieza",
    name: "Mariela Palacios",
    specialty: "Lavado de muebles y alfombras",
    image: "https://randomuser.me/api/portraits/women/63.jpg",
    rating: 4.7,
    experience: 7,
    jobsCompleted: 145,
    verified: true,
    phone: "+50533445566",
    whatsapp: "50533445566",
    location: "Managua",
    bio: "Técnica especializada en lavado de sofás, sillas, alfombras y tapicería. Uso de lavadoras de vapor para una limpieza profunda y sanitización.",
    reviews: [
      { author: "Teresa Aguilar", rating: 5, comment: "Mi sofá quedó nuevo.", date: "8 mayo 2025" },
      { author: "Ulises Garmendia", rating: 4, comment: "Muy buena técnica de limpieza.", date: "19 abril 2025" }
    ]
  },
  {
    id: "l5",
    categoryId: "limpieza",
    name: "Daniela Rivas",
    specialty: "Desinfección y sanitización",
    image: "https://randomuser.me/api/portraits/women/71.jpg",
    rating: 4.8,
    experience: 4,
    jobsCompleted: 112,
    verified: true,
    phone: "+50533556677",
    whatsapp: "50533556677",
    location: "Masaya",
    bio: "Especialista en desinfección profunda y sanitización de hogares, oficinas y locales. Uso de productos certificados y técnicas antivirales.",
    reviews: [
      { author: "Valeria Mendoza", rating: 5, comment: "Sanitizó mi clínica perfectamente.", date: "12 mayo 2025" },
      { author: "Walter Cuadra", rating: 5, comment: "Muy profesional y con certificaciones.", date: "30 abril 2025" }
    ]
  },
  {
    id: "l6",
    categoryId: "limpieza",
    name: "Jacqueline Mora",
    specialty: "Limpieza de vidrios y altura",
    image: "https://randomuser.me/api/portraits/women/83.jpg",
    rating: 4.9,
    experience: 9,
    jobsCompleted: 178,
    verified: true,
    phone: "+50533667788",
    whatsapp: "50533667788",
    location: "Carazo",
    bio: "Profesional certificada en limpieza de vidrios, fachadas y espacios en altura. Equipo especializado para ventanas de difícil acceso.",
    reviews: [
      { author: "Xiomara Peralta", rating: 5, comment: "Vidrios perfectos en mi edificio.", date: "7 mayo 2025" },
      { author: "Yolanda Ríos", rating: 5, comment: "Excelente trabajo en altura.", date: "22 abril 2025" }
    ]
  }
];

// Helper function
function getWorkersByCategory(categoryId) {
  return WORKERS.filter(w => w.categoryId === categoryId);
}

function getWorkerById(id) {
  return WORKERS.find(w => w.id === id);
}
