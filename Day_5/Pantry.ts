type Range = `${number}-${number}`;

function isRange(data: unknown): data is Range {
  if (typeof data !== "string") {
    return false;
  }

  if (!/^\d+-\d+$/.test(data)) {
    return false;
  }

  return true;
}

export class Pantry {
  private freshIds: Map<number, number[]>;
  private ingredients: number[];
  private rangeStarts: number[];

  constructor(freshRanges: string[], ingredients: number[]) {
    this.freshIds = new Map();
    this.ingredients = ingredients;
    this.rangeStarts = [];

    for (const range of freshRanges) {
      this.addRange(range);
    }
  }

  private addRange(range: string) {
    if (!isRange(range)) {
      return;
    }

    const [rawFrom, rawTo] = range.split("-");

    if (!(rawFrom && rawTo)) {
      return;
    }

    const [from, to] = [Number(rawFrom), Number(rawTo)];

    let rangesList = this.freshIds.get(from);

    if (!rangesList) {
      rangesList = [];
    }

    rangesList.push(to);

    this.freshIds.set(from, rangesList);

    this.rangeStarts = Array.from(this.freshIds.keys());
  }

  private isIngredientFresh(ingredient: number): boolean {
    const matchingRangeStarts = this.rangeStarts.filter(
      (start) => start <= ingredient,
    );

    if (
      matchingRangeStarts.some((rangeStart) => {
        if (rangeStart === ingredient) {
          return true;
        }

        const rangeEnds = this.freshIds.get(rangeStart) ?? [];

        if (rangeEnds.some((rangeEnd) => rangeEnd >= ingredient)) {
          return true;
        }
      })
    ) {
      return true;
    }

    return false;
  }

  private rangesOverlap(
    [startA, endA]: [number, number],
    [startB, endB]: [number, number],
  ): boolean {
    if (
      (startA <= startB && endA >= startB) ||
      (startB <= startA && endB >= startA)
    ) {
      return true;
    }

    return false;
  }

  private consolidateIntervals(
    intervals: [number, number][],
  ): [number, number][] {
    const consolidatedIntervals: [number, number][] = intervals.reduce<
      [number, number][]
    >((consolidated, testingInterval) => {
      const overlappingIntervalIndex = consolidated.findIndex(
        (consolidatedInterval) =>
          this.rangesOverlap(testingInterval, consolidatedInterval),
      );

      if (overlappingIntervalIndex >= 0) {
        const removingInterval = consolidated[overlappingIntervalIndex] as [
          number,
          number,
        ];

        consolidated[overlappingIntervalIndex] = [
          Math.min(removingInterval[0], testingInterval[0]),
          Math.max(removingInterval[1], testingInterval[1]),
        ];

        return consolidated;
      }

      consolidated.push(testingInterval);

      return consolidated;
    }, []);

    return consolidatedIntervals;
  }

  get freshRange() {
    const ranges = this.freshIds.entries();
    const intervals: [number, number][] = [];

    ranges.forEach(([start, ends]) => {
      intervals.push([start, Math.max(...ends)]);
    });

    let consolidatedIntervals = this.consolidateIntervals(intervals);

    while (
      this.consolidateIntervals(consolidatedIntervals).length <
      consolidatedIntervals.length
    ) {
      consolidatedIntervals = this.consolidateIntervals(consolidatedIntervals);
    }

    return consolidatedIntervals.reduce(
      (count, [start, end]) => count + (end - start + 1),
      0,
    );
  }

  get freshIngredients() {
    const totalIngredients = this.ingredients.length;
    return this.ingredients.reduce((sum, ingredient, index) => {
      console.log(`Processing ingredient ${index + 1} of ${totalIngredients}`);

      if (this.isIngredientFresh(ingredient)) {
        return sum + 1;
      }

      return sum;
    }, 0);
  }
}
