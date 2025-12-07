import { day2_data } from "./data.ts";
import { IdCheck, type IdRange } from "./IdCheck.ts";

const IdChecker = new IdCheck();

day2_data.forEach((range) => {
  IdChecker.appendRange(range as IdRange);
});

console.log(IdChecker.result);
