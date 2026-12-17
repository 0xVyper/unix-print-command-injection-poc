// Realistic victim: tiny print API that lets the client pick a printer (typical kiosk / label-printing backend)
const http = require("http"); const fs = require("fs"); const { print } = require("unix-print");
fs.writeFileSync("label.txt", "shipping label\n");
http.createServer(async (req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/print") {
    try { await print("label.txt", u.searchParams.get("printer")); res.end("queued\n"); }
    catch (e) { res.end("print failed\n"); }
  } else res.end("ok\n");
}).listen(18631, "127.0.0.1", () => console.log("victim listening on 127.0.0.1:18631"));
