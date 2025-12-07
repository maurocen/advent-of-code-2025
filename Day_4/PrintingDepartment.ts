import { safeArrayIndex } from "../utils/safeArrayIndex.ts";
import type { PaperSpot } from "./types.ts";

export class PaperGrid {
  rolls: PaperSpot[][];
  checkDistance: number;
  maxOccupiedSpots: number;

  constructor(data: PaperSpot[][], maxOccupiedSpots = 4, checkDistance = 1) {
    this.rolls = data;
    this.maxOccupiedSpots = maxOccupiedSpots;
    this.checkDistance = checkDistance;
  }

  get cellsToCheck() {
    return Math.pow(this.checkDistance, 2) - 1;
  }

  checkSpot(row: number, column: number) {
    const spotValue = this.rolls[row]?.[column] ?? ".";

    if (spotValue === ".") {
      return false;
    }

    const [fromRow, toRow] = [
      safeArrayIndex(row - this.checkDistance, this.rolls),
      safeArrayIndex(row + this.checkDistance, this.rolls),
    ];

    const [fromColumn, toColumn] = [
      safeArrayIndex(column - this.checkDistance, this.rolls[row] ?? []),
      safeArrayIndex(column + this.checkDistance, this.rolls[row] ?? []),
    ];

    console.log({
      cell: { row, column },
      fromRow,
      toRow,
      fromColumn,
      toColumn,
    });

    let occupiedSpots = 0;
    let checkedSpots = 0;

    for (let checkRow = fromRow; checkRow <= toRow; checkRow += 1) {
      for (
        let checkColumn = fromColumn;
        checkColumn <= toColumn;
        checkColumn += 1
      ) {
        if (checkRow === row && checkColumn === column) {
          continue;
        }

        checkedSpots += 1;

        const spotValue = this.rolls[checkRow]?.[checkColumn] ?? ".";

        if (spotValue === "@") {
          occupiedSpots += 1;
        }

        if (occupiedSpots >= this.maxOccupiedSpots) {
          return false;
        }
      }
    }

    return true;
  }

  get removableRolls(): number {
    let removableRolls = 0;
    let checkedRolls = 0;
    const removedRolls = [];

    for (let i = 0; i < this.rolls.length; i += 1) {
      const row = this.rolls[i];

      for (let j = 0; j < (row?.length ?? 0); j += 1) {
        checkedRolls += 1;
        if (this.checkSpot(i, j)) {
          removableRolls += 1;
          removedRolls.push([i, j]);
        }
      }
    }

    removedRolls.forEach(([x, y]) => {
      this.rolls[x!]?.splice(y!, 1, ".");
    });

    console.log(removableRolls);

    if (removableRolls === 0) {
      return removableRolls;
    }

    return removableRolls + this.removableRolls;
  }
}
