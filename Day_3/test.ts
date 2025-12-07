import { BatteryArray } from "./Batteries.ts";
import { day_3_data, day_3_example } from "./data.ts";

const part_1_array = new BatteryArray(day_3_data);

console.log("Part 1 max joltage: ", part_1_array.maxJoltage);

const part_2_test = new BatteryArray(day_3_example, 12);

console.log("Part 2 example joltage: ", part_2_test.maxJoltage);

const part_2_array = new BatteryArray(day_3_data, 12);

console.log("Part 2 max joltage: ", part_2_array.maxJoltage);
