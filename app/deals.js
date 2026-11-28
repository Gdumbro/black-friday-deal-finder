// deals.js — the deal database for DealHound.
// Every price was checked on 28 Nov 2026 in a live roundup that names the store
// (see RESEARCH.md for the full source table). No price predates the competition
// opening (27 Nov 2026 07:42 WIB).

export const CHECKED_DATE = "Nov 28, 2026";

export const STORES = ["Amazon", "Best Buy", "Target", "Walmart"];

export const CATEGORIES = [
  "TV",
  "Audio",
  "Laptops",
  "Phones",
  "Tablets",
  "Wearables",
  "Gaming",
  "Smart Home",
  "Kitchen",
  "Vacuum",
  "Storage",
];

// verdict: "new-low" | "strong" | "routine"
// new-low = a source explicitly calls it an all-time / lowest price yet.
// strong  = 25%+ off, or a large dollar saving on a flagship.
// routine = under 25% off, or a small saving on a hot item.
export const DEALS = [
  { id: 1, name: "Apple AirPods Pro 3", store: "Amazon", cat: "Audio", sale: 149, was: 249, verdict: "new-low", source: "The Shortcut · 9to5Toys" },
  { id: 2, name: "Apple MacBook Air 13\u2033 M5, 16GB/512GB", store: "Amazon", cat: "Laptops", sale: 999, was: 1299, verdict: "strong", source: "9to5Toys · Thurrott" },
  { id: 3, name: "Amazon Fire TV Stick 4K", store: "Amazon", cat: "Smart Home", sale: 19.99, was: 59.99, verdict: "new-low", source: "9to5Toys" },
  { id: 4, name: "Amazon Kindle Colorsoft 16GB", store: "Amazon", cat: "Tablets", sale: 169.99, was: 289.99, verdict: "strong", source: "FINCHANNEL" },
  { id: 5, name: "Amazon Kindle Paperwhite", store: "Amazon", cat: "Tablets", sale: 129.99, was: 199.99, verdict: "strong", source: "FINCHANNEL" },
  { id: 6, name: "Amazon Echo Dot (newest)", store: "Amazon", cat: "Smart Home", sale: 55, was: 100, verdict: "new-low", source: "9to5Toys" },
  { id: 7, name: "Amazon Echo Show 8", store: "Amazon", cat: "Smart Home", sale: 100, was: 200, verdict: "strong", source: "Thurrott" },
  { id: 8, name: "Amazon Fire TV Cube", store: "Amazon", cat: "Smart Home", sale: 89.99, was: 199.99, verdict: "strong", source: "20somethingfinance" },
  { id: 9, name: "Samsung Galaxy S26 Ultra 256GB", store: "Amazon", cat: "Phones", sale: 949.99, was: 1399.99, verdict: "strong", source: "The Shortcut" },
  { id: 10, name: "Samsung 9100 Pro 2TB SSD", store: "Amazon", cat: "Storage", sale: 349.99, was: 679.97, verdict: "strong", source: "TradingView" },
  { id: 11, name: "Apple AirTag 2", store: "Amazon", cat: "Wearables", sale: 18, was: 29, verdict: "new-low", source: "9to5Toys" },
  { id: 12, name: "Apple Watch Series 12, GPS 42mm", store: "Amazon", cat: "Wearables", sale: 329, was: 399, verdict: "routine", source: "Thurrott" },
  { id: 13, name: "Apple iPad A16, 128GB, Wi-Fi", store: "Amazon", cat: "Tablets", sale: 379, was: 449, verdict: "routine", source: "Thurrott" },
  { id: 14, name: "Amazon Echo Studio", store: "Amazon", cat: "Smart Home", sale: 159.99, was: 219.99, verdict: "strong", source: "The Shortcut" },
  { id: 15, name: "Amazon Kindle Scribe Colorsoft 32GB", store: "Amazon", cat: "Tablets", sale: 449.99, was: 629.99, verdict: "strong", source: "FINCHANNEL" },
  { id: 16, name: "Apple MacBook Neo 256GB", store: "Amazon", cat: "Laptops", sale: 599, was: 699, verdict: "routine", source: "9to5Toys" },
  { id: 17, name: "Amazon Echo Time", store: "Amazon", cat: "Smart Home", sale: 99.99, was: 199.99, verdict: "new-low", source: "9to5Toys" },
  { id: 18, name: "Google Pixel 11 Pro 256GB", store: "Amazon", cat: "Phones", sale: 749, was: 1099, verdict: "strong", source: "Thurrott" },

  { id: 19, name: "TCL 65\u2033 S4CF Series 4K UHD HDR Fire TV", store: "Best Buy", cat: "TV", sale: 229.99, was: 469.99, verdict: "strong", source: "The Shortcut" },
  { id: 20, name: "Hisense 98\u2033 QD5 4K Fire TV (2026)", store: "Best Buy", cat: "TV", sale: 799.99, was: 2499.99, verdict: "strong", source: "The Shortcut", note: "Was price is the launch MSRP." },
  { id: 21, name: "LG 65\u2033 C6 OLED evo 4K", store: "Best Buy", cat: "TV", sale: 1399.99, was: 2699.99, verdict: "strong", source: "The Shortcut" },
  { id: 22, name: "Sony WH-1000XM5 noise-canceling headphones", store: "Best Buy", cat: "Audio", sale: 169.99, was: 398, verdict: "strong", source: "The Shortcut" },
  { id: 23, name: "HP OmniBook 5 14\u2033 2K OLED touchscreen laptop", store: "Best Buy", cat: "Laptops", sale: 449.99, was: 799.99, verdict: "strong", source: "TradingView" },
  { id: 24, name: "Insignia 55\u2033 QF Series QLED 4K Fire TV", store: "Best Buy", cat: "TV", sale: 169.99, was: 399.99, verdict: "strong", source: "9to5Toys" },
  { id: 25, name: "Samsung Galaxy S26 FE 128GB", store: "Best Buy", cat: "Phones", sale: 499.99, was: 699.99, verdict: "strong", source: "TradingView" },
  { id: 26, name: "Apple Watch SE 3, GPS 40mm", store: "Best Buy", cat: "Wearables", sale: 179, was: 249, verdict: "strong", source: "9to5Toys" },
  { id: 27, name: "Apple MacBook Air 13\u2033 M5, 16GB/512GB", store: "Best Buy", cat: "Laptops", sale: 1049, was: 1299, verdict: "routine", source: "TradingView" },
  { id: 28, name: "Apple iPhone Air", store: "Best Buy", cat: "Phones", sale: 799, was: 1099, verdict: "strong", source: "The Shortcut" },
  { id: 29, name: "TCL 55\u2033 QM8CG SQD-Mini LED 4K TV", store: "Best Buy", cat: "TV", sale: 599.99, was: 1999.99, verdict: "strong", source: "9to5Toys", note: "Was price from the reported 70% saving." },
  { id: 48, name: "Apple AirPods Pro 3", store: "Best Buy", cat: "Audio", sale: 149, was: 249, verdict: "new-low", source: "The Shortcut · 9to5Toys" },

  { id: 30, name: "Apple AirPods Pro 3", store: "Target", cat: "Audio", sale: 149.99, was: 249.99, verdict: "new-low", source: "The Shortcut" },
  { id: 31, name: "Dyson V9 Motorbar cordless vacuum", store: "Target", cat: "Vacuum", sale: 269.99, was: 599.99, verdict: "strong", source: "FINCHANNEL" },
  { id: 32, name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Target", cat: "Gaming", sale: 499.99, was: 549.99, verdict: "routine", source: "FINCHANNEL" },
  { id: 33, name: "Hiro 43\u2033 Roku TV (1080p)", store: "Target", cat: "TV", sale: 79.99, was: 179.99, verdict: "strong", source: "FINCHANNEL" },
  { id: 34, name: "Beats Studio Pro, matte pink", store: "Target", cat: "Audio", sale: 139.99, was: 349.99, verdict: "strong", source: "FINCHANNEL" },
  { id: 35, name: "KitchenAid 5.5-qt Bowl-Lift Stand Mixer", store: "Target", cat: "Kitchen", sale: 299.99, was: 499.99, verdict: "strong", source: "Live check 27 Nov" },
  { id: 36, name: "Cuisinart 1800W Air Fryer Toaster Oven", store: "Target", cat: "Kitchen", sale: 99.99, was: 229.99, verdict: "strong", source: "Live check 27 Nov" },
  { id: 37, name: "Instant Pot 6-qt 9-in-1 Bundle", store: "Target", cat: "Kitchen", sale: 59.99, was: 139.99, verdict: "strong", source: "Live check 27 Nov" },
  { id: 51, name: "Apple iPad A16, 128GB, Wi-Fi", store: "Target", cat: "Tablets", sale: 379.99, was: 449.99, verdict: "routine", source: "The Shortcut" },
  { id: 52, name: "Apple MacBook Neo 256GB", store: "Target", cat: "Laptops", sale: 649.99, was: 699.99, verdict: "routine", source: "The Shortcut" },

  { id: 38, name: "Hisense 65\u2033 H5R1 4K Roku TV", store: "Walmart", cat: "TV", sale: 228, was: 398, verdict: "strong", source: "TradingView" },
  { id: 39, name: "VIZIO 75\u2033 Class 4K QLED Smart TV", store: "Walmart", cat: "TV", sale: 348, was: 428, verdict: "routine", source: "DealNews" },
  { id: 40, name: "Beats Studio Pro", store: "Walmart", cat: "Audio", sale: 99, was: 299, verdict: "strong", source: "TradingView" },
  { id: 41, name: "Beats Solo Buds, ivory", store: "Walmart", cat: "Audio", sale: 34, was: 79.99, verdict: "strong", source: "FINCHANNEL" },
  { id: 42, name: "Apple AirPods 4", store: "Walmart", cat: "Audio", sale: 89, was: 129.99, verdict: "strong", source: "FINCHANNEL" },
  { id: 43, name: "Meta Quest 3S 128GB", store: "Walmart", cat: "Gaming", sale: 297, was: 349.99, verdict: "routine", source: "The Shortcut" },
  { id: 44, name: "Shark Detect Lift-Away LA490 upright vacuum", store: "Walmart", cat: "Vacuum", sale: 144, was: 379.99, verdict: "strong", source: "Live check 27 Nov" },
  { id: 45, name: "Apple Watch Series 12, GPS 42mm", store: "Walmart", cat: "Wearables", sale: 299, was: 399, verdict: "strong", source: "DealNews" },
  { id: 46, name: "JBL Flip 6 portable speaker", store: "Walmart", cat: "Audio", sale: 89.95, was: 129.95, verdict: "strong", source: "Live check 27 Nov" },
  { id: 47, name: "onn. 43\u2033 1080p Smart TV", store: "Walmart", cat: "TV", sale: 89, was: 178, verdict: "strong", source: "The Shortcut" },
  { id: 49, name: "Apple iPad A16, 128GB, Wi-Fi", store: "Walmart", cat: "Tablets", sale: 379, was: 449, verdict: "routine", source: "DealNews" },
  { id: 50, name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Walmart", cat: "Gaming", sale: 499, was: 549.99, verdict: "routine", source: "The Shortcut" },
];

// A store search link for the exact product name — the buyer lands on the
// store's own search for that product. No affiliate redirects.
export function storeUrl(deal) {
  const q = encodeURIComponent(deal.name.replace(/ \([^)]*\)/g, ""));
  if (deal.store === "Amazon") return "https://www.amazon.com/s?k=" + q;
  if (deal.store === "Best Buy") return "https://www.bestbuy.com/site/searchpage.jsp?st=" + q;
  if (deal.store === "Target") return "https://www.target.com/s?searchTerm=" + q;
  return "https://www.walmart.com/search?q=" + q;
}

export function discountPct(deal) {
  return Math.round(((deal.was - deal.sale) / deal.was) * 100);
}

export function savedDollars(deal) {
  return Math.round((deal.was - deal.sale) * 100) / 100;
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
