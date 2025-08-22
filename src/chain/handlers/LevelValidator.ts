import { AbstractHandler } from "../AbstractHandler";
import { SystemErrorRecord } from "../../models/DataRecord";

export class LevelValidator extends AbstractHandler {
  private allowed = ["info", "warning", "critical"];

  protected process(record: SystemErrorRecord): SystemErrorRecord {
    if (!this.allowed.includes(record.level)) {
      throw new Error("Invalid error level");
    }
    return record;
  }
}
