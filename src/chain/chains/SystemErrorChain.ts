import { AbstractHandler } from "../AbstractHandler";
import { LevelValidator } from "../handlers/LevelValidator";
import { MessageTrimmer } from "../handlers/MessageTrimmer";
import { TimestampParser } from "../handlers/TimestampParser";

export function buildSystemErrorChain(): AbstractHandler {
  const ts = new TimestampParser();
  const level = new LevelValidator();
  const msg = new MessageTrimmer();
  ts.setNext(level).setNext(msg);
  return ts;
}
