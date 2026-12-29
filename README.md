# CSV column count

Entry for the make.fun bounty
[First to pass: CSV column count](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/ascsy/csv-column-count-dec29b/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/ascsy/csv-column-count-dec29b/reward.svg)

`main.ts` (Node.js 22, standard library only) reads the one
`/input/<id>.in` file as raw bytes and writes `/output/<id>.out` with,
for each LF-terminated line, the number of CSV fields by the brief's
scanner: 1 plus the commas seen while the quote flag is off. A
double-quote toggles the flag anywhere it stands, except that a
double-quote immediately followed by another one while inside quotes
consumes both as a literal quote and leaves the flag on. The flag
resets at each LF; only the bytes `,` (0x2C), `"` (0x22) and LF (0x0A)
mean anything.
