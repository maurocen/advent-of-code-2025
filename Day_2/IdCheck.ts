export type IdRange = `${number}-${number}`;

export class IdCheck {
  idRanges: (IdRange | number)[];
  invalidIds: number[];

  constructor() {
    this.idRanges = [];
    this.invalidIds = [];
  }

  appendRange(range: IdRange | number) {
    this.idRanges.push(range);
  }

  checkId(id: number) {
    const idAsString = `${id}`;

    const checkRegex = new RegExp(/^(\d+)\1+$/);

    if (checkRegex.test(idAsString)) {
      this.invalidIds.push(id);
    }
  }

  checkRange(range: IdRange) {
    const [start, end] = range.split("-");

    for (let i = Number(start); i <= Number(end); i += 1) {
      this.checkId(i);
    }
  }

  checkRanges() {
    this.invalidIds = [];

    this.idRanges.forEach((range) => {
      if (Number.isInteger(range)) {
        this.checkId(Number(range));
      } else {
        this.checkRange(range as IdRange);
      }
    });
  }

  get result() {
    this.checkRanges();

    return this.invalidIds.reduce((sum, elem) => sum + elem);
  }
}
