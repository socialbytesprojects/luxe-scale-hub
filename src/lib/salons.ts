import hsrExterior from "@/assets/jld-hsr-exterior.png.asset.json";
import salonThrissur from "@/assets/salon-thrissur.png.asset.json";
import salonCoimbatore from "@/assets/coimbatore-exterior.webp.asset.json";

export const SALONS = [
  { src: hsrExterior.url, alt: "Jean Louis David salon exterior at HSR Layout, Bengaluru", title: "HSR Layout", region: "Bengaluru", to: "/locations/hsr-layout", imagePosition: "object-center" },
  { src: salonThrissur.url, alt: "Jean Louis David salon interior in Thrissur, Kerala", title: "Thrissur", region: "Kerala", to: "/locations/thrissur", imagePosition: "object-center" },
  { src: salonCoimbatore.url, alt: "Jean Louis David salon exterior in Coimbatore", title: "Coimbatore", region: "Tamil Nadu", to: "/locations/coimbatore", imagePosition: "object-[calc(50%_-_60px)_center]" },
] as const;