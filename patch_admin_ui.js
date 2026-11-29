const fs = require("fs");
let c = fs.readFileSync("admin_routes.js", "utf8");
if (c.includes("XEV-AI-MANAGER")) {
  console.log("ALREADY UI PATCHED");
} else {
  const card = `<div id="XEV-AI-MANAGER" style="background:#111827;color:#fff;padding:16px;border-radius:14px;margin:14px 0;border:2px solid #f59e0b"><b>🧠 XEVENZO AI MANAGER</b> <span id="xev-health-status">Checking...</span><div id="xev-health-list" style="margin-top:8px;font-size:14px;line-height:1.6"></div><div id="xev-health-tip" style="margin-top:8px;opacity:.9"></div></div><script>fetch(location.pathname.replace("/admin","/api/admin/health")+"?passcode=xevenzo2025").then(r=>r.json()).then(d=>{document.getElementById("xev-health-status").textContent=d.status;document.getElementById("xev-health-list").innerHTML=(d.issues||[]).map(i=>"🔴 "+i.msg+"<br><small>Fix: "+i.fix+"</small>").join("<br>")||"🟢 എല്ലാം OK";document.getElementById("xev-health-tip").textContent="💡 "+d.dailyTip;}).catch(e=>{document.getElementById("xev-health-status").textContent="OFFLINE"})</script>`;
  // Try to inject after <body> if exists, else at top of template
  if (c.includes("<body")) {
    c = c.replace(/<body[^>]*>/, (m) => m + card);
  } else {
    c = c.replace("`", "`" + card);
  }
  fs.writeFileSync("admin_routes.js", c);
  console.log("UI PATCHED OK");
}
