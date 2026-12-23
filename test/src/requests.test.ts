import { awaitStableState, tplTest } from "@platforma-sdk/test";
import { deepStrictEqual } from "node:assert";
import { resolve } from "node:path";

// Build the workflow first. Rendering a plan requires a backend, but runs no jobs.
tplTest.skipIf(!process.env.PL_ADDRESS)(
  "Clustering and result retries scale the floor and input terms while preserving CPU",
  async ({ helper }) => {
    const result = await helper.renderTemplate(
      false,
      {
        type: "from-file",
        path: resolve(
          import.meta.dirname,
          "../../workflow/dist/tengo/tpl/test.requests.test.plj.gz",
        ),
      },
      ["attempts"],
      () => ({}),
    );
    const attempts = await awaitStableState(
      result.computeOutput("attempts", (a) => a?.getDataAsJson()),
      30000,
    );
    const GiB = 2 ** 30;
    const MiB = 2 ** 20;
    deepStrictEqual(attempts, {
      clustering: [1, 2, 4].map((factor) => ({
        cpu: 16,
        small: factor * 8 * GiB,
        large: factor * 34476 * MiB,
      })),
      results: [1, 2, 4].map((factor) => ({
        cpu: 8,
        small: factor * 4 * GiB,
        large: factor * 42701 * MiB,
      })),
    });
  },
);
