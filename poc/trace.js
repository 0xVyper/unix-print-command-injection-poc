// prints the exact string unix-print hands to /bin/sh, and what comes back
const cp = require("child_process"); const real = cp.exec;
cp.exec = (cmd, opts, cb) => { console.log("sh -c <<" + cmd + ">>  env=" + JSON.stringify(opts.env));
  return real(cmd, opts, (e, so, se) => { if (so.trim()) console.log("   stdout: " + so.trim().split("\n").slice(0,4).join(" | ")); cb(e, so, se); }); };
