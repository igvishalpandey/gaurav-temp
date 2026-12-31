export const productCategories = ["Software", "Industry systems", "Security"] as const;

type Product = {
  slug: string;
  name: string;
  category: typeof productCategories[number];
};

export const products: Product[] = [
  { slug: "growth", name: "Growth", category: "Software" },
  { slug: "vigil", name: "Vigil", category: "Software" },
  { slug: "prism", name: "Prism", category: "Software" },
  { slug: "parley", name: "Parley", category: "Software" },
  { slug: "relay", name: "Relay", category: "Software" },
  { slug: "salonos", name: "SalonOS", category: "Industry systems" },
  { slug: "garageos", name: "GarageOS", category: "Industry systems" },
  { slug: "cleanos", name: "CleanOS", category: "Industry systems" },
  { slug: "restaurantos", name: "RestaurantOS", category: "Industry systems" },
  { slug: "rampart", name: "Rampart", category: "Security" },
  { slug: "gauntlet", name: "Gauntlet", category: "Security" },
  { slug: "probe", name: "Probe", category: "Security" },
  { slug: "perimeter", name: "Perimeter", category: "Security" },
  { slug: "verity", name: "Verity", category: "Security" },
  { slug: "herald", name: "Herald", category: "Security" },
];
