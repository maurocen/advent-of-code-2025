import { day_5_data, day_5_example } from "./data.ts";
import { Pantry } from "./Pantry.ts";

const { ids: example_ids, ranges: example_ranges } = day_5_example;
const day_5_example_pantry = new Pantry(example_ranges, example_ids);

console.log(day_5_example_pantry.freshIngredients);

const { ids, ranges } = day_5_data;

const day_5_pantry = new Pantry(ranges, ids);

console.log(day_5_pantry.freshRange);
