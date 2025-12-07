import { day1_data } from "./data.js";
import { Dial } from "./Dial.js";

// Part 1
const day1_dial: Dial = new Dial();

day1_dial.processDialRotations(day1_data);

console.log(day1_dial.timesInZero);

// Part 2
const day1_dial2 = new Dial();

day1_dial2.processDialClicks(day1_data);

console.log(day1_dial2.timesInZero);
