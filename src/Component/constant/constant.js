
import { FaUtensils, FaBath, FaHome, FaSun, FaSwimmingPool, FaWarehouse, FaBuilding, FaHotTub } from "react-icons/fa";
import { MdRoofing, MdKitchen, MdBathtub } from "react-icons/md";

// Import your video assets

export const ServiceData = [
  // KITCHEN PROJECTS - UNIQUE TITLES
  {
  id: "kitchen-1",
  icon: FaUtensils,
  title: "Modern Kitchen Renovation",
  subtitle: "Premium Kitchen Design",
  content: "Contemporary kitchen with smart storage, quartz countertops, and integrated appliances",
  videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1770371960/LAMINANCE_v1joqa.mov",
  category: "kitchen",
  color: "from-orange-500 to-amber-500",
  features: [
    "Custom Cabinetry",
    "Quartz Countertops",
    "Smart Appliances",
    "LED Lighting"
  ],
  size: "350 sq.ft.",
  duration: "6 weeks"
},
  {
    id: "kitchen-2",
    icon: FaUtensils,
    title: "Transitional Kitchen Design",
    subtitle: "Modern Transitional Style",
    content: "Seamless blend of traditional and contemporary elements with elegant finishes",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1770372466/transition_final_1_a71j3b.mp4",
    category: "kitchen",
    color: "from-amber-600 to-yellow-500",
    features: ["Shaker Style Cabinets", "Marble Countertops", "Farmhouse Sink", "Under Cabinet Lighting"],
    size: "320 sq.ft.",
    duration: "5 weeks"
  },
  {
    id: "kitchen-3",
    icon: FaUtensils,
    title: "Gourmet Kitchen Remodel",
    subtitle: "Chef's Dream Kitchen",
    content: "Professional-grade kitchen with high-end appliances and functional layout",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1770371813/KITCHEN_REMODEL_final-2.mov_e99rtq.mov",
    category: "kitchen",
    color: "from-red-500 to-orange-400",
    features: ["Professional Range", "Double Oven", "Large Island", "Wine Cooler"],
    size: "420 sq.ft.",
    duration: "8 weeks"
  },

  {
    id: "kitchen-4",
    icon: FaUtensils,
    title: "Gourmet Kitchen Remodel",
    subtitle: "Chef's Dream Kitchen",
    content: "Professional-grade kitchen with high-end appliances and functional layout",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1770372575/WhatsApp_Video_2025-11-12_at_16.10.20_bmjn66.mp4",
    category: "kitchen",
    color: "from-red-500 to-orange-400",
    features: ["Professional Range", "Double Oven", "Large Island", "Wine Cooler"],
    size: "420 sq.ft.",
    duration: "8 weeks"
  },
  {
    id: "kitchen-5",
    icon: MdKitchen,
    title: "Compact Kitchen Makeover",
    subtitle: "Space-Saving Solutions",
    content: "Efficient kitchen design for small spaces with multi-functional features",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347940/WhatsApp_Video_2026-01-29_at_22.14.34_ejs7s2.mp4",
    category: "kitchen",
    color: "from-yellow-500 to-lime-400",
    features: ["Pull-Out Pantry", "Foldable Table", "Compact Appliances", "Vertical Storage"],
    size: "150 sq.ft.",
    duration: "4 weeks"
  },

  // BATHROOM PROJECTS - UNIQUE TITLES
  {
    id: "bathroom-1",
    icon: FaBath,
    title: "Spa Bathroom Suite",
    subtitle: "Luxury Bathroom",
    content: "Spa-inspired bathroom with rainfall shower, freestanding tub, and heated floors",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347933/bathr1_fecad3.mp4",
    category: "bathroom",
    color: "from-blue-500 to-cyan-400",
    features: ["Rainfall Shower", "Freestanding Tub", "Heated Floors", "Smart Mirror"],
    size: "180 sq.ft.",
    duration: "4 weeks"
  },
  {
    id: "bathroom-2",
    icon: MdBathtub,
    title: "Modern Bathroom",
    subtitle: "Contemporary Design",
    content: "Modern bathroom with floating vanity, backlit mirror, and frameless shower",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347942/bathr2_r0ee7h.mp4",
    category: "bathroom",
    color: "from-teal-500 to-emerald-400",
    features: ["Floating Vanity", "Backlit Mirror", "Frameless Shower", "Towel Warmer"],
    size: "120 sq.ft.",
    duration: "3 weeks"
  },
  {
    id: "bathroom-3",
    icon: FaHotTub,
    title: "Master Bathroom",
    subtitle: "Premium Master Suite",
    content: "Luxurious master bathroom with dual vanities and smart toilet",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347936/bathr3_v70evl.mp4",
    category: "bathroom",
    color: "from-indigo-500 to-purple-400",
    features: ["Dual Vanities", "Smart Toilet", "Steam Shower", "Marble Walls"],
    size: "220 sq.ft.",
    duration: "5 weeks"
  },
  {
    id: "bathroom-4",
    icon: FaBath,
    title: "Powder Room",
    subtitle: "Compact Luxury",
    content: "Elegant powder room with decorative lighting and premium fixtures",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347963/bathroom2_final_do1ijz.mp4",
    category: "bathroom",
    color: "from-violet-500 to-pink-400",
    features: ["Decorative Lighting", "Premium Fixtures", "Wallpaper Feature", "Small Space Design"],
    size: "45 sq.ft.",
    duration: "2 weeks"
  },
  {
    id: "bathroom-5",
    icon: FaBath,
    title: "Modern Bathroom Renovation",
    subtitle: "Complete Makeover",
    content: "Complete bathroom renovation with modern fixtures and efficient layout",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347946/bathroom_final_vr705h.mp4",
    category: "bathroom",
    color: "from-cyan-500 to-blue-400",
    features: ["Walk-in Shower", "Floating Toilet", "Vanity Storage", "Waterproof Flooring"],
    size: "150 sq.ft.",
    duration: "4 weeks"
  },
  {
    id: "bathroom-6",
    icon: FaBath,
    title: "Compact Bathroom Design",
    subtitle: "Space Optimized",
    content: "Smart design solutions for small bathroom spaces",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347960/bathr4_ukq8cx.mp4",
    category: "bathroom",
    color: "from-purple-500 to-indigo-400",
    features: ["Corner Sink", "Sliding Door", "Vertical Storage", "Compact Fixtures"],
    size: "75 sq.ft.",
    duration: "3 weeks"
  },
  {
    id: "bathroom-7",
    icon: FaHome,
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347960/vid2_sqr5hn.mp4",
    category: "bathroom",
    color: "from-gray-800 to-gray-600",
    features: ["7.1 Surround Sound", "Tiered Seating", "Acoustic Panels", "Mini Bar"],
    size: "800 sq.ft.",
    duration: "10 weeks"
  },
  {
    id: "bathroom-8",
    icon: FaWarehouse,
    title: "Home Gym Basement",
    subtitle: "Fitness Studio",
    content: "Professional home gym with rubber flooring, wall mirrors, and equipment",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347949/WhatsApp_Video_2026-01-29_at_22.11.25_lsidfn.mp4",
    category: "bathroom",
    color: "from-gray-900 to-gray-700",
    features: ["Rubber Flooring", "Wall Mirrors", "Equipment Storage", "Air Conditioning"],
    size: "600 sq.ft.",
    duration: "8 weeks"
  },
  {
    id: "bathroom-8",
    icon: FaWarehouse,
    title: "Home Gym Basement",
    subtitle: "Fitness Studio",
    content: "Professional home gym with rubber flooring, wall mirrors, and equipment",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347942/vid7_chvyas.mp4",
    category: "bathroom",
    color: "from-gray-900 to-gray-700",
    features: ["Rubber Flooring", "Wall Mirrors", "Equipment Storage", "Air Conditioning"],
    size: "600 sq.ft.",
    duration: "8 weeks"
  },

  // BASEMENT PROJECTS - UNIQUE TITLES

  {
    id: "basement-1",
    icon: MdRoofing,
    title: "Sky Lounge Rooftop",
    subtitle: "Urban Oasis",
    content: "Rooftop lounge with outdoor kitchen, fire pit, and panoramic views",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347936/vid3_tky20r.mp4",
    category: "basement",
    color: "from-emerald-500 to-teal-400",
    features: ["Outdoor Kitchen", "Fire Pit", "Lounge Area", "Green Wall"],
    size: "1200 sq.ft.",
    duration: "8 weeks"
  },
  
  // {
  //   id: "basement-3",
  //   icon: FaBuilding,
  //   title: "Guest Suite Basement",
  //   subtitle: "Additional Living Space",
  //   content: "Complete basement apartment with kitchenette, bedroom, and bathroom",
  //   videoSrc: basement3,
  //   category: "basement",
  //   color: "from-gray-700 to-gray-900",
  //   features: ["Kitchenette", "Bedroom", "Full Bathroom", "Private Entrance"],
  //   size: "900 sq.ft.",
  //   duration: "12 weeks"
  // },
  {
    id: "basement-4",
    icon: FaBuilding,
    title: "Recreation Room Basement",
    subtitle: "Family Entertainment",
    content: "Multi-purpose recreation room for family activities and entertainment",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347955/laminancebasement1_qdnkl2.mp4",
    category: "basement",
    color: "from-blue-900 to-gray-800",
    features: ["Game Area", "TV Lounge", "Storage Solutions", "Wet Bar"],
    size: "750 sq.ft.",
    duration: "9 weeks"
  },
  {
    id: "basement-5",
    icon: FaBuilding,
    title: "Home Office Basement",
    subtitle: "Professional Workspace",
    content: "Soundproofed home office with custom built-ins and natural lighting",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347937/laminancebasement2_uuylqd.mp4",
    category: "basement",
    color: "from-gray-600 to-blue-900",
    features: ["Soundproofing", "Custom Built-ins", "Conference Area", "Storage Wall"],
    size: "500 sq.ft.",
    duration: "7 weeks"
  },
  {
    id: "basement-6",
    icon: FaBuilding,
    title: "Media Lounge Basement",
    subtitle: "Cinema Experience",
    content: "State-of-the-art media lounge with premium audio-visual setup",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347955/laminancebasement3_t2rq90.mp4",
    category: "basement",
    color: "from-gray-800 to-black",
    features: ["4K Projector", "Dolby Atmos", "Recliner Seating", "Smart Controls"],
    size: "650 sq.ft.",
    duration: "8 weeks"
  },
  {
    id: "basement-7",
    icon: FaBuilding,
    title: "Wine Cellar Basement",
    subtitle: "Temperature Controlled",
    content: "Custom wine cellar with climate control and tasting area",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347936/laminancebasement4_lpbuqm.mp4",
    category: "basement",
    color: "from-red-900 to-gray-800",
    features: ["Climate Control", "Wine Racks", "Tasting Table", "Humidity Control"],
    size: "400 sq.ft.",
    duration: "6 weeks"
  },

  // ROOFTOP PROJECTS - UNIQUE TITLES
  
  {
    id: "rooftop-2",
    icon: FaSun,
    title: "Sunset Terrace",
    subtitle: "Entertainment Space",
    content: "Entertainment terrace with pergola, seating areas, and lighting system",
    videoSrc: "https://res.cloudinary.com/dbelveonz/video/upload/v1772347940/vid4_m1nksj.mp4",
    category: "roof",
    color: "from-amber-500 to-orange-400",
    features: ["Pergola", "Seating Areas", "Lighting System", "Planter Boxes"],
    size: "800 sq.ft.",
    duration: "6 weeks"
  },
  // {
  //   id: "rooftop-3",
  //   icon: FaSwimmingPool,
  //   title: "Penthouse Garden",
  //   subtitle: "Urban Garden Retreat",
  //   content: "Rooftop garden with decking, green spaces, and relaxation zones",
  //   videoSrc: rooftop3,
  //   category: "rooftop",
  //   color: "from-green-500 to-lime-400",
  //   features: ["Wood Decking", "Green Spaces", "Relaxation Zones", "Irrigation System"],
  //   size: "1000 sq.ft.",
  //   duration: "7 weeks"
  // },
];

// Group data by category - FIXED CATEGORIES
export const groupedData = {
  kitchen: ServiceData.filter(item => item.category === "kitchen"),
  bathroom: ServiceData.filter(item => item.category === "bathroom"),
  basement: ServiceData.filter(item => item.category === "basement"),
  roof: ServiceData.filter(item => item.category === "roof"),
};

// Category titles and colors
export const categoryInfo = {
  kitchen: { title: "Kitchen Projects", color: "from-orange-500 to-red-500", icon: FaUtensils },
  bathroom: { title: "Bathroom Projects", color: "from-blue-500 to-cyan-500", icon: FaBath },
  basement: { title: "Basement Projects", color: "from-gray-700 to-gray-900", icon: FaHome },
  roof: { title: "Roof Projects", color: "from-green-500 to-emerald-500", icon: MdRoofing },
};