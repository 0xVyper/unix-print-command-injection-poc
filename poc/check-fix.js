const print = require("./fixed-print"); const fs = require("fs");
const m = "/tmp/unix-print-fixcheck"; fs.writeFileSync("doc.txt","x");
print("doc.txt", `x; id > ${m} #`).catch(()=>{}).finally(()=>{
  console.log(fs.existsSync(m) ? "[-] still injectable" : "[+] fixed: payload treated as a literal printer name, nothing executed");
  try{fs.unlinkSync(m)}catch{} });
