# unix-print <= 1.3.2 — OS command injection (CWE-78)

**Embargoed:** reported to VulnCheck for coordinated disclosure on 2026-12-17. Keep private until the CVE is published.

`print(file, printer, options)` builds `lp '<file>' -d <printer> ...` and runs it through `/bin/sh`. The printer name is not quoted and single quotes in the file name are not escaped, so either one executes commands. CVSS 3.1 9.8 when the printer or file name comes from a client.

## Run

```bash
./poc/run.sh      # needs node, npm, curl; installs unix-print@1.3.2 locally; works without CUPS
```

Expected: vectors 1–3 print `[+] ... uid=...`, vector 4 prints `[+] fixed`.

| file | what it shows |
|---|---|
| `poc/poc.js` | injection through the `printer` argument |
| `poc/poc-file.js` | injection through a single quote in an existing file name |
| `poc/server.js` | realistic victim: print API where the client picks the printer (127.0.0.1:18631) |
| `poc/fixed-print.js`, `poc/check-fix.js` | proposed fix with `execFile`; same payload does nothing |
| `REPORT.md`, `evidence.txt` | full write-up and redacted output |

Run only on your own machine. Author: Thales Matheus Vasconcelos ([@0xVyper](https://github.com/0xVyper)).
