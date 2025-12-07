type RotationDirection = "L" | "R";
export type Rotation = `${RotationDirection}${number}`;

type RotationData = {
  direction: RotationDirection;
  amount: number;
};

export class Dial {
  value: number;
  timesInZero: number;

  constructor(initialValue = 50) {
    this.value = initialValue;
    this.timesInZero = initialValue === 0 ? 1 : 0;
  }

  checkValue() {
    if (this.value === 0) {
      this.timesInZero += 1;
    }
  }

  __getRotationData(rotation: Rotation): RotationData {
    const direction = rotation[0] as unknown as RotationDirection;
    const amount = Number(rotation.substring(1));

    return {
      direction,
      amount,
    };
  }

  rotate(rotation: Rotation) {
    const { direction, amount } = this.__getRotationData(rotation);

    if (direction === "L") {
      this.value -= amount;

      this.value %= 100;

      if (this.value < 0) {
        this.value += 100;
      }
    }

    if (direction === "R") {
      this.value += amount;
      this.value %= 100;
    }

    this.checkValue();
  }

  clickRotate(rotation: Rotation) {
    const { direction, amount } = this.__getRotationData(rotation);

    for (let i = 1; i <= amount; i += 1) {
      this.rotate(`${direction}1`);
    }
  }

  processDialRotations(rotations: Rotation[]) {
    rotations.forEach((rotation) => {
      this.rotate(rotation);
    });
  }

  processDialClicks(rotations: Rotation[]) {
    rotations.forEach((rotation) => {
      this.clickRotate(rotation);
    });
  }
}
