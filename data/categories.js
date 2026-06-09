// ============================================================
// categories.js — Categorías de servicios de Trabajitos
// ============================================================

const CATEGORIES = [
  {
    id: "electricidad",
    name: "Electricidad",
    icon: "⚡",
    emoji: "💡",
    description: "Instalaciones eléctricas, tableros, iluminación y sistemas de energía solar.",
    color: "#FFB800",
    bgColor: "#FFF8E1",
    workerCount: 6
  },
  {
    id: "plomeria",
    name: "Plomería",
    icon: "🔧",
    emoji: "🚿",
    description: "Reparación de fugas, instalaciones hidráulicas, baños y sistemas de agua.",
    color: "#2196F3",
    bgColor: "#E3F2FD",
    workerCount: 6
  },
  {
    id: "jardineria",
    name: "Jardinería",
    icon: "🌿",
    emoji: "🌱",
    description: "Diseño de jardines, poda, sistemas de riego y huertos orgánicos.",
    color: "#4CAF50",
    bgColor: "#E8F5E9",
    workerCount: 6
  },
  {
    id: "albanileria",
    name: "Albañilería",
    icon: "🏗️",
    emoji: "🧱",
    description: "Construcciones, ampliaciones, pisos, repello y estructuras de concreto.",
    color: "#795548",
    bgColor: "#EFEBE9",
    workerCount: 6
  },
  {
    id: "pintura",
    name: "Pintura",
    icon: "🎨",
    emoji: "🖌️",
    description: "Pintura interior, exterior, decorativa, anticorrosiva y murales artísticos.",
    color: "#9C27B0",
    bgColor: "#F3E5F5",
    workerCount: 6
  },
  {
    id: "limpieza",
    name: "Limpieza",
    icon: "✨",
    emoji: "🧹",
    description: "Limpieza profunda residencial, oficinas, desinfección y lavado de muebles.",
    color: "#00BCD4",
    bgColor: "#E0F7FA",
    workerCount: 6
  }
];

function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id);
}
