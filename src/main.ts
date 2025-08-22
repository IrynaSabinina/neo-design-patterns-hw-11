import * as fs from "fs/promises";
import * as path from "path";

import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { DataRecord } from "./models/DataRecord";

// Мапа: який chain використовувати для кожного типу
const handlerMap: Record<DataRecord["type"], () => any> = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

async function main() {
  try {
    // ⚡️ оскільки main.ts всередині src, треба піднятись на рівень data/
    const dataPath = path.join(__dirname, "data", "records.json");
    const raw = await fs.readFile(dataPath, "utf-8");
    const records: DataRecord[] = JSON.parse(raw);

    const mediator = new ProcessingMediator();
    if (!raw.trim()) {
      throw new Error("records.json is empty");
    }

    for (const record of records) {
      mediator.incrementTotal();
      try {
        const handlerBuilder = handlerMap[record.type];
        if (!handlerBuilder) {
          throw new Error(`Unknown record type: ${record.type}`);
        }

        const handler = handlerBuilder();
        const processed = handler.handle(record);
        mediator.onSuccess(processed);
      } catch (err: any) {
        mediator.onRejected(record, err.message);
      }
    }

    await mediator.finalize();
  } catch (err) {
    console.error("[FATAL] Failed to process records:", err);
  }
}

main();
