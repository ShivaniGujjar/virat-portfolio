import burgerImg from "../assets/burger.webp";
import carImg from "../assets/car.webp";
import coffeeImg from "../assets/coffee.webp";
import juiceImg from "../assets/juice.webp";
import mountainImg from "../assets/mountain.webp";
import nikeImg from "../assets/nike.webp";
import porscheImg from "../assets/porsche.webp";
import starbucksImg from "../assets/starbucks.webp";
import waterImg from "../assets/water.webp";

export const PROFILE = {
  name: "VIRAT",
  shortName: "Virat",
  studioTag: "VIRAT.",
  roleLabel: "GRAPHIC DESIGNER & VIDEO EDITOR",
  experience: "6 MONTHS IN DESIGN",
  phone: "8920603659",
  whatsappNumber: "918920603659",
  email: "thevthakur93@gmail.com",
  headlineLines: ["DESIGNS", "THAT STICK", "& CUTS THAT"],
  scriptWord: "Flow",
  intro:
    "6 months into graphic design-making posters, ad creatives, and product visuals. Now building my editing reel in Premiere Pro and After Effects.",
  aboutTitle: "HI, I'M VIRAT.",
  aboutRole: "GRAPHIC DESIGN & VIDEO EDITING",
  aboutText:
    "I started with posters, brand marks, and DTP print work, and lately I've been spending my nights learning pacing, sound sync, and motion cuts. Still learning every day, keeping every frame clean and intentional.",
};

export const HERO_PILLARS = [
  "Ad & Poster Creatives",
  "Product & Brand Visuals",
  "Reels & Video Cuts",
  "Print & Social Layouts",
  "Motion & Transitions",
];

export const PROJECTS = [
  {
    id: "01",
    tag: "BEVERAGE",
    title: "JUICE & HYDRATION",
    subtitle: "Fresh Promo Visuals",
    tools: "Photoshop · CorelDRAW",
    image: juiceImg,
    videoUrl: "",
    note: "Bright, refreshing visual study across juice and beverage creatives.",
  },
  {
    id: "02",
    tag: "BRAND VISUAL",
    title: "PORSCHE FRAME",
    subtitle: "Automotive Poster",
    tools: "Photoshop",
    image: porscheImg,
    videoUrl: "",
    note: "Sleek automotive visual treatment focused on lighting, lines, and clean composition.",
  },
  {
    id: "03",
    tag: "AD CREATIVE",
    title: "NIKE CAMPAIGN",
    subtitle: "Sport & Promo Visual",
    tools: "Photoshop · Illustrator",
    image: nikeImg,
    videoUrl: "",
    note: "Bold product framing and high-contrast visual hierarchy for a sporty promo creative.",
  },
  {
    id: "04",
    tag: "COFFEE STUDY",
    title: "MORNING BREW",
    subtitle: "Social Visual",
    tools: "Photoshop",
    image: coffeeImg,
    videoUrl: "",
    note: "Clean coffee visual focused on warm tones, lighting, and rich texture.",
  },
];

export const ALL_WORK_ITEMS = [
  ...PROJECTS,
  {
    id: "05",
    tag: "BRAND VISUAL",
    title: "STARBUCKS & COFFEE",
    subtitle: "Cafe Creatives",
    tools: "Photoshop · Illustrator",
    image: starbucksImg,
    videoUrl: "",
    note: "Cafe-inspired visual study pairing warm tones with clean product focus.",
  },
  {
    id: "06",
    tag: "FOOD & BEV",
    title: "BURGER & JUICE",
    subtitle: "Menu & Promo Set",
    tools: "Photoshop · CorelDRAW",
    image: burgerImg,
    videoUrl: "",
    note: "Appetizing food visual built for social promos and menu-style creatives.",
  },
  {
    id: "07",
    tag: "VIDEO EDIT",
    title: "MOUNTAIN CUT",
    subtitle: "Travel & Reel Frame",
    tools: "Premiere Pro · After Effects",
    image: mountainImg,
    videoUrl: "",
    note: "Scenery and edit frame exploring pacing, mood, and smooth transitions.",
  },
  {
    id: "08",
    tag: "AUTO & MOTION",
    title: "CAR & WATER CUT",
    subtitle: "Visual & Edit Study",
    tools: "Premiere Pro · Photoshop",
    image: carImg,
    videoUrl: "",
    note: "Dynamic framing and motion-ready visual composition.",
  },
  {
    id: "09",
    tag: "MOTION STUDY",
    title: "WATER FLOW",
    subtitle: "Fluid Visual Frame",
    tools: "After Effects · Premiere Pro",
    image: waterImg,
    videoUrl: "",
    note: "Fluid motion and visual texture exploration.",
  },
];

export const SKILLS_WITH_PERCENT = [
  {
    code: "Ps",
    name: "Adobe Photoshop",
    tag: "Photo & Retouch",
    percent: 95,
    desc: "Thumbnails, photo manipulation, posters & social media creatives.",
  },
  {
    code: "Ai",
    name: "Adobe Illustrator",
    tag: "Vector Art",
    percent: 90,
    desc: "Brand logos, custom vector illustrations, icons & typography.",
  },
  {
    code: "Cd",
    name: "CorelDRAW",
    tag: "Print & Vector",
    percent: 88,
    desc: "Banners, packaging layouts, business cards & print-ready graphics.",
  },
  {
    code: "Id",
    name: "Adobe InDesign",
    tag: "Editorial",
    percent: 85,
    desc: "Multi-page brochures, magazines, catalogs & clean grid layouts.",
  },
  {
    code: "Pr",
    name: "Adobe Premiere Pro",
    tag: "Video Editing",
    percent: 94,
    desc: "Storytelling cuts, color grading, sound sync, reels & YouTube edits.",
  },
  {
    code: "Ae",
    name: "Adobe After Effects",
    tag: "Motion & VFX",
    percent: 89,
    desc: "Smooth transitions, kinetic typography, logo reveals & visual effects.",
  },
];