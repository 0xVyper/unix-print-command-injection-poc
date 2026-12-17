// Proposed fix: no shell, every value is a separate argv entry
const { execFile } = require("child_process"); const fs = require("fs");
module.exports = function print(file, printer, options = []) {
  if (!file || !fs.existsSync(file)) return Promise.reject("No such file");
  const argv = [file]; if (printer) argv.push("-d", printer); argv.push(...options);
  return new Promise((ok, ko) => execFile("lp", argv, (e, so, se) => e ? ko(e) : ok({ stdout: so, stderr: se })));
};
