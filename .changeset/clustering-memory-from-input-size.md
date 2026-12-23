---
"@platforma-open/immunewatch.immunewatch-clustcr": patch
"@platforma-open/immunewatch.immunewatch-clustcr.workflow": patch
"@platforma-open/immunewatch.immunewatch-clustcr.kind": patch
---

Clustering and result processing now size memory from the input, starting at 4 GiB. Clustering also reserves memory for each requested CPU core based on the input size. A manual Memory setting still controls the initial request. On supported queues, these steps can retry twice after an out-of-memory failure, doubling memory each time.
