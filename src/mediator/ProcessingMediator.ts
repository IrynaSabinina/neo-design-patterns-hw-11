import { DataRecord } from "../models/DataRecord";
import { AccessLogWriter } from "./writers/AccessLogWriter";
import { TransactionWriter } from "./writers/TransactionWriter";
import { ErrorLogWriter } from "./writers/ErrorLogWriter";
import { RejectedWriter } from "./writers/RejectedWriter";

export class ProcessingMediator {
  private accessLogWriter = new AccessLogWriter();
  private transactionWriter = new TransactionWriter();
  private errorLogWriter = new ErrorLogWriter();
  private rejectedWriter = new RejectedWriter();

  private stats = { total: 0, success: 0, rejected: 0 };

  onSuccess(record: DataRecord): void {
    this.stats.success++;
    switch (record.type) {
      case "access_log":
        this.accessLogWriter.write(record);
        break;
      case "transaction":
        this.transactionWriter.write(record);
        break;
      case "system_error":
        this.errorLogWriter.write(record);
        break;
    }
  }

  onRejected(record: DataRecord, error: string): void {
    this.stats.rejected++;
    this.rejectedWriter.write({ record, error });
  }

  incrementTotal() {
    this.stats.total++;
  }

  async finalize() {
    await Promise.all([
      this.accessLogWriter.finalize(),
      this.transactionWriter.finalize(),
      this.errorLogWriter.finalize(),
      this.rejectedWriter.finalize(),
    ]);

    console.log("[INFO] Завантажено записів:", this.stats.total);
    console.log("[INFO] Успішно оброблено:", this.stats.success);
    console.log("[WARN] Відхилено з помилками:", this.stats.rejected);
    console.log("[INFO] Звіт збережено у директорії output/");
  }
}
