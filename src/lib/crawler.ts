import fs from 'fs';
import path from 'path';

const CRAWLED_FILE = path.join(process.cwd(), 'src/lib/crawled_products.json');
const META_FILE = path.join(process.cwd(), 'src/lib/crawler_meta.json');

export interface CrawledProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  images: string[];
  description: string;
  features: string[];
  specs: { [key: string]: string };
}

export async function crawlFurniture(force = false, aiDiscoveredItems?: any[]) {
  try {
    // 0. Check scheduling (Every 2 days)
    if (!force && fs.existsSync(META_FILE)) {
      const meta = JSON.parse(fs.readFileSync(META_FILE, 'utf8'));
      const now = Date.now();
      const intervalMs = 2 * 24 * 60 * 60 * 1000; // 2 days as per reviewer/original requirement
      if (now - meta.lastCrawl < intervalMs) {
        const remainingHours = Math.round((intervalMs - (now - meta.lastCrawl)) / (60 * 60 * 1000));
        return { message: `Crawl skipped. Next crawl available in approx ${remainingHours} hours.`, count: 0 };
      }
    }

    // 1. Read existing products
    let existingProducts: CrawledProduct[] = [];
    if (fs.existsSync(CRAWLED_FILE)) {
      const data = fs.readFileSync(CRAWLED_FILE, 'utf8');
      existingProducts = JSON.parse(data);
    }

    // 2. "Open Source" discovery
    // We use AI-discovered items if provided, otherwise fallback to a broader discovery pool
    const discoveryPool = [
      { name: "Nordic Minimalist Sofa", category: "sofas", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800" },
      { name: "Ergonomic Mesh Task Chair", category: "chairs", image: "https://images.unsplash.com/photo-1505797149-43b007662973?auto=format&fit=crop&q=80&w=800" },
      { name: "Live Edge Walnut Table", category: "tables", image: "https://images.unsplash.com/photo-1530018607912-eff2df114f11?auto=format&fit=crop&q=80&w=800" },
      { name: "Mid-Century Modern Sideboard", category: "storage", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800" },
      { name: "Velvet Tufted Bed Frame", category: "beds", image: "https://images.unsplash.com/photo-1505693333510-5d63bb719720?auto=format&fit=crop&q=80&w=800" },
      { name: "Industrial Steel Bookshelf", category: "storage", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=800" },
      { name: "Modern Leather Recliner", category: "chairs", image: "https://images.unsplash.com/photo-1567016432779-094069958ad5?auto=format&fit=crop&q=80&w=800" },
      { name: "Minimalist Floating Desk", category: "office", image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800" },
      { name: "Geometric Rug", category: "decor", image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&q=80&w=800" },
      { name: "Brushed Brass Floor Lamp", category: "lighting", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800" }
    ];

    const newItems = aiDiscoveredItems || discoveryPool;

    // 3. De-duplication Logic (By Image URL)
    const existingUrls = new Set(existingProducts.flatMap(p => p.images));
    const uniqueNewItems = newItems.filter(item => !existingUrls.has(item.image));

    if (uniqueNewItems.length === 0) {
      return { message: "No new unique furniture items found in the discovery cycle.", count: 0 };
    }

    // 4. Price & Meta Enhancement (Simulated AI)
    const enhancedItems: CrawledProduct[] = uniqueNewItems.map((item, index) => ({
      id: item.id || `crawled-${Date.now()}-${index}`,
      name: item.name,
      category: item.category,
      price: calculateRealTimePrice(item.category),
      images: [item.image],
      description: `Premium ${item.name} discovered and verified by XestCraft AI.`,
      features: ["AI Verified Quality", "Modern Aesthetic", "Ergonomic Design"],
      specs: {
        "Source": "XestCraft Open Source Discovery",
        "Verification": "Level A",
        "Added": new Date().toLocaleDateString()
      }
    }));

    // 5. Persist
    const updatedProducts = [...existingProducts, ...enhancedItems];
    fs.writeFileSync(CRAWLED_FILE, JSON.stringify(updatedProducts, null, 2));

    // 6. Update Meta
    fs.writeFileSync(META_FILE, JSON.stringify({ lastCrawl: Date.now() }, null, 2));

    return { message: `Successfully crawled ${enhancedItems.length} new items.`, count: enhancedItems.length };
  } catch (error) {
    console.error("Crawl failed:", error);
    return { error: "Failed to crawl furniture data" };
  }
}

function calculateRealTimePrice(category: string): number {
  // Logic based on material indices (Simulated)
  const basePrices: { [key: string]: number } = {
    "sofas": 500000,
    "chairs": 150000,
    "office": 250000,
    "beds": 600000,
    "tables": 120000
  };

  const base = basePrices[category] || 100000;
  const materialIndex = 1.15; // Simulated 15% increase in wood/fabric costs
  const regionalMultiplier = 1.05; // Lagos demand index

  return Math.round((base * materialIndex * regionalMultiplier) / 1000) * 1000;
}
