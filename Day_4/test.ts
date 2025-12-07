import { day_4_data, day_4_example } from "./data.ts";
import { PaperGrid } from "./PrintingDepartment.ts";

const part_1_example = new PaperGrid(day_4_example, 4);

console.log(part_1_example.removableRolls);

const part_1 = new PaperGrid(day_4_data, 4);

console.log(part_1.removableRolls);
