---
"@platforma-open/immunewatch.immunewatch-clustcr": patch
"@platforma-open/immunewatch.immunewatch-clustcr.workflow": patch
"@platforma-open/immunewatch.immunewatch-clustcr.kind": patch
---

Clustering and result processing request memory from the size of their input instead of a fixed 32 GiB, so repertoires of several million CDR3s get the memory they need and small inputs request as little as 4 GiB. A value set in the Memory field is used as before. A step that runs out of memory now retries up to twice, each time with double the memory.
