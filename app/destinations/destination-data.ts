export type DestinationTag = "Popular" | "Offbeat" | "Uttarakhand" | "Himachal";

export type DestinationCardData = {
  slug: string;
  name: string;
  region: string;
  summary: string;
  descriptor: string;
  image: string;
  tags: readonly DestinationTag[];
  snapshot: string;
  budget: string;
  tone: string;
};

// Shared source for the Home preview and Explore results. Add to this list to
// update their cards and carousel; add researched guide/rate entries separately.
export const DESTINATIONS: readonly DestinationCardData[] = [
  { slug: "kasar", name: "Kasar", region: "Kumaon · Uttarakhand", summary: "A quieter mountain pause, with orchard air and long views across the ridgelines.", descriptor: "Quiet ridgelines & orchard air", image: "/images/kasar.jpg", tags: ["Popular", "Offbeat", "Uttarakhand"], snapshot: "Ridge walks · Orchard stays", budget: "₹1,500–2,500 / person / day", tone: "kasar" },
  { slug: "munsyari", name: "Munsyari", region: "Kumaon · Uttarakhand", summary: "A high-mountain base for broad Himalayan panoramas and unhurried days outdoors.", descriptor: "Big mountain views, slow mornings", image: "/images/munsyari.jpg", tags: ["Offbeat", "Uttarakhand"], snapshot: "Big views · Day walks", budget: "₹1,800–3,000 / person / day", tone: "munsyari" },
  { slug: "jibhi", name: "Jibhi", region: "Kullu · Himachal Pradesh", summary: "A forest-and-river setting for slow mornings, winding lanes, and time outside.", descriptor: "Riverside trails & cedar woods", image: "/images/jibhi.jpg", tags: ["Popular", "Himachal"], snapshot: "River pauses · Cedar walks", budget: "₹1,500–2,800 / person / day", tone: "jibhi" },
  { slug: "sojha", name: "Sojha", region: "Kullu · Himachal Pradesh", summary: "A small hillside escape surrounded by forest, open slopes, and mountain air.", descriptor: "A little closer to the clouds", image: "/images/sojha.jpg", tags: ["Offbeat", "Himachal"], snapshot: "Forest lanes · Quiet stays", budget: "₹1,400–2,600 / person / day", tone: "sojha" },
];
