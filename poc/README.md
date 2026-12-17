# unix-print <= 1.3.2 — OS command injection PoC

PRIVATE until coordinated disclosure. Run only on your own machine.

    ./run.sh        # needs node + npm; installs unix-print@1.3.2 locally (no install scripts)

| file | what it shows |
|---|---|
| poc.js | `print(file, printer)` — shell metacharacters in `printer` execute |
| poc-file.js | single quote in an existing file name breaks out of `'${file}'` |
| server.js | realistic victim: print API where the client picks the printer (127.0.0.1:18631) |
| fixed-print.js / check-fix.js | proposed fix with `execFile` + argv; same payload does nothing |

Expected: vectors 1–3 print `[+] ... uid=...`, vector 4 prints `[+] fixed`.
See ../REPORT.md for the write-up.
