const fs = require("fs");
const path = require("path");

function getHealth() {
  const catalogFile = path.join(__dirname, "meesho_products.json");
  const ordersFile = path.join(__dirname, "orders.json");
  const reelsDir = path.join(__dirname, "reels");
  
  let products = [];
  try { products = JSON.parse(fs.readFileSync(catalogFile, "utf8")); } catch(e) {}
  let orders = [];
  try { orders = JSON.parse(fs.readFileSync(ordersFile, "utf8")); } catch(e) {}
  
  let reelsCount = 0;
  try { reelsCount = fs.readdirSync(reelsDir).filter(f=>f.endsWith(".mp4")).length; } catch(e) {}
  
  const issues = [];
  const alerts = [];

  // 1. Reel Check - ഇതാണ് നമ്മുടെ ഇപ്പോഴത്തെ പ്രശ്നം
  const productsWithoutReel = products.filter(p => !p.reelUrl && !p.videoUrl);
  if (productsWithoutReel.length > 0) {
    issues.push({
      type: "REEL_MISSING",
      level: "HIGH",
      msg: `${productsWithoutReel.length} Product-ന് Reel ഇല്ല: ${productsWithoutReel.map(p=>p.name).join(", ")}`,
      fix: "Admin-ൽ Make Video & Post 【entity-IG¦canonical_name=IG】 Click ചെയ്യൂ"
    });
  }

  // 2. 【entity-IG¦canonical_name=IG】 Token Check
  if (!process.env.IG_ACCESS_TOKEN && !process.env.INSTAGRAM_TOKEN) {
    issues.push({ type: "IG_TOKEN", level: "HIGH", msg: "【entity-Instagram¦canonical_name=Instagram】 Token .env-ൽ ഇല്ല. അതുകൊണ്ട് 【entity-IG¦canonical_name=IG】 Post Fail ആകും.", fix: "Render Dashboard -> Environment -> IG_ACCESS_TOKEN Add ചെയ്യൂ" });
  }

  // 3. Order Check - Pending Orders
  const pending = orders.filter(o => !o.paymentStatus || o.paymentStatus.includes("PENDING") || o.paymentStatus.includes("COD"));
  if (pending.length > 0) {
    alerts.push({ type: "ORDER_PENDING", level: "MEDIUM", msg: `${pending.length} Order Payment / Confirm Pending ആണ്` });
  }

  // 4. Catalog Check
  if (products.length === 0) {
    issues.push({ type: "NO_PRODUCT", level: "HIGH", msg: "Catalog Empty ആണ്. Product Add ചെയ്യൂ" });
  }

  const status = issues.length === 0 ? "ALL_GOOD" : "NEEDS_ATTENTION";
  
  return {
    status,
    time: new Date().toISOString(),
    summary: { totalProducts: products.length, totalOrders: orders.length, reelsReady: reelsCount, productsWithoutReel: productsWithoutReel.length },
    issues,
    alerts,
    dailyTip: products.length > 0 && productsWithoutReel.length === 0 ? "Super! എല്ലാ Product-നും Reel ഉണ്ട്. ഇന്ന് പുതിയ 1 Product Add ചെയ്യൂ." : "ആദ്യം Reel Fail Fix ചെയ്യൂ, പിന്നെ പുതിയ Product ഇടാം."
  };
}

module.exports = { getHealth };
