import { 
  Utensils, 
  ReceiptText, 
  ScanQrCode, 
  User, 
  ChevronRight, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  ArrowLeft, 
  Bell, 
  ShoppingBag,
  Clock,
  CheckCircle2,
  Zap
} from "lucide-react";

export type Screen = "HOME" | "MENU" | "CART" | "STATUS" | "PROFILE";

export type ThemeType = "ZEN" | "ONE_PIECE" | "NARUTO";

export interface Avatar {
  id: string;
  name: string;
  image: string;
}

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  onSurface: string;
  avatars: Avatar[];
}

export const THEMES: ThemeConfig[] = [
  {
    id: "ZEN",
    name: "Zen Editorial",
    primary: "#006b2c",
    secondary: "#3b6842",
    background: "#f9f9f6",
    surface: "#ffffff",
    onSurface: "#1a1c1b",
    avatars: [
      { id: "zen1", name: "Zen Master", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" },
      { id: "zen2", name: "Tea Curator", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" }
    ]
  },
  {
    id: "ONE_PIECE",
    name: "One Piece",
    primary: "#e11d48", // Red
    secondary: "#f59e0b", // Gold/Yellow
    background: "#fff7ed", // Warm cream
    surface: "#ffffff",
    onSurface: "#1c1917",
    avatars: [
      { id: "op1", name: "Luffy", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Luffy" },
      { id: "op2", name: "Zoro", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Zoro" },
      { id: "op3", name: "Nami", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Nami" },
      { id: "op4", name: "Sanji", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Sanji" },
      { id: "op5", name: "Chopper", image: "https://api.dicebear.com/7.x/pixel-art/svg?seed=Chopper" }
    ]
  },
  {
    id: "NARUTO",
    name: "Hidden Leaf",
    primary: "#f97316", // Orange
    secondary: "#1e293b", // Dark Blue/Slate
    background: "#fff7ed",
    surface: "#ffffff",
    onSurface: "#0f172a",
    avatars: [
      { id: "n1", name: "Naruto", image: "https://api.dicebear.com/7.x/bottts/svg?seed=Naruto" },
      { id: "n2", name: "Sasuke", image: "https://api.dicebear.com/7.x/bottts/svg?seed=Sasuke" },
      { id: "n3", name: "Sakura", image: "https://api.dicebear.com/7.x/bottts/svg?seed=Sakura" },
      { id: "n4", name: "Kakashi", image: "https://api.dicebear.com/7.x/bottts/svg?seed=Kakashi" }
    ]
  }
];

export interface MenuItem {
// ... existing code ...
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  isVeg?: boolean;
  isChefSpecial?: boolean;
  prepTime?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "r1",
    name: "Tonkotsu Ramen",
    price: 420,
    description: "Rich 12-hour pork bone broth, thin straight noodles, wood-ear mushrooms, and scallions.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCK5HFOECW-DtkI127WPc9MNTe8141f3KpUtwaoWkai5SAw58QnXwn_WysvsaiL9Z5OfPdtBjW4e1eWFD5V0OVp4_6iio4Msyp278uAp4Hcjbg0nwP6EtpnbbiJC2rhBsUb9bGTuMUwRft-vJoscyd7uEsoqDRKoMiH-94lbv9RtMJc-D4-SpIxtw8GPPEB7hdzKXkvMz6ndVogudf5dEGkMAnqBoCVwUnaUzMdoAME9A19OiV1KC38r8vYOi4o_0LgHpoifcMd-W77",
    category: "Ramen",
    isVeg: false,
    isChefSpecial: true,
    prepTime: "20 min"
  },
  {
    id: "r2",
    name: "Spicy Veggie Ramen",
    price: 340,
    description: "Creamy miso-based broth with charred corn, spicy silken tofu and scallions.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiXZCx0ogeQ0elqAAuWxJlsOKtCXMohQOoUn31pe-9_uMuJChSKo2w67NMIIZfoCRo1zXj70p8CLxKrVCECTIc8AXS3nnb2yBxrFge2oPLCXmu7FqWblKQytwqkJV1FxoImb9LXGinbL8fejnpT8dVGUXDjZjzcrn0-EwoXNtdfosSLAF0hSb5Q5GKZXwyBKpOQ9wiEhsC-78GdCcEkQJHOwdyMlrG1q8TL54BVlARYUZCfN0lLy3N6B5hK7i_AqLEBenG9DidwImP",
    category: "Ramen",
    isVeg: true
  },
  {
    id: "s1",
    name: "Dragon Roll",
    price: 580,
    description: "Shrimp tempura, cucumber, topped with avocado and sweet unagi sauce.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9zycHC1KQ92gzm1r2cNwShbFeVsDZYs0LuzaqHc2jNppHAryxo2rMRGJ33RaN7rD0oFRHr67eVRCeZqnyUemUlEHKELtBeEX-z9zug9901naEJt8HB6JBnE1lIZ-a7OjXhI3_LDEKxqqfUocxLWo5i--w6vLjoMtN5_jIKVzbzJl6N_A4HWC88EFPBeOVIa4Xr-3HKXMrd5g3CDgswjp7bLzew7zw0A534qNr-mNiVg9idI8G9gRQii7-ggyuSSa6bt6_53MRtw6D",
    category: "Sushi",
    isVeg: false,
    isChefSpecial: true
  },
  {
    id: "s2",
    name: "Avocado Maki",
    price: 280,
    description: "Simple and fresh vegetarian rolls featuring premium buttery avocado.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFqLkpR8t5MEAp68yJbAX47Sw2K6YzOLOfdhxDTEYnziVHLu6SV06jIxmt-XO2WTtzBU2Im-JYwtvuspT_1CHRKcaC7MIcB4XvQzGxajr2GW40oPZ3ELCd198oCEmEleInPk5ASncUGSZb01tcM_w34d8Bk-0ZuHsDrdQATAePACGJd84CjZ0WiajFxmZYVCQWxhXh47IKN-VnGBAxlhdoOnKySAbPxv8bvJe9Ys4RvpkCJeIMhtMHkk4IdhxNCudk6LnktdLnEUbb",
    category: "Sushi",
    isVeg: true
  }
];

export const CATEGORIES = ["All", "Starters", "Ramen", "Rice Bowls", "Sushi", "Desserts"];
