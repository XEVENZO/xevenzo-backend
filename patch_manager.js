const fs = require("fs");
let c = fs.readFileSync("admin_routes.js", "utf8");
if (c.includes("xev_business_manager")) {
  console.log("ALREADY PATCHED");
} else {
  c = c.replace('const { calcPricing', 'const { getHealth } = require("./xev_business_manager");\nconst { calcPricing');
  c = c.replace('router.get("/api/admin/overview"', 'router.get("/api/admin/health", checkPasscode, (_req,res)=>{ res.json(getHealth()); });\nrouter.get("/api/admin/overview"');
  fs.writeFileSync("admin_routes.js", c);
  console.log("PATCHED OK");
}
