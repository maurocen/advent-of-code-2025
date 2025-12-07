export class BatteryBank {
  batteries: number[];
  maxBatteries: number;

  constructor(batteries: string, maxBatteries = 2) {
    this.batteries = [];
    this.maxBatteries = maxBatteries;

    for (const battery of batteries) {
      const batteryValue = Number.parseInt(battery);

      if (!Number.isNaN(batteryValue)) {
        this.batteries.push(batteryValue);
      }
    }
  }

  get batteriesInBank() {
    return this.batteries.length;
  }

  calculateMaxJoltage(startIndex = 0, numOfBatteries = 1) {
    let maxJoltage = 0;
    let maxSingleValue = 0;

    if (numOfBatteries === 0 || startIndex >= this.batteriesInBank) {
      return 0;
    }

    for (
      let index = startIndex;
      index < this.batteriesInBank - numOfBatteries + 1;
      index += 1
    ) {
      const currentBattery = this.batteries[index] ?? 0;
      if (currentBattery <= maxSingleValue) {
        continue;
      }

      maxSingleValue = currentBattery;

      const currentBatteryJoltage = currentBattery * 10 ** (numOfBatteries - 1);

      const restOfBankJoltage = this.calculateMaxJoltage(
        index + 1,
        numOfBatteries - 1,
      );

      const currentJoltage = currentBatteryJoltage + restOfBankJoltage;

      maxJoltage = Math.max(currentJoltage, maxJoltage);
    }

    return maxJoltage;
  }

  get joltage() {
    return this.calculateMaxJoltage(0, this.maxBatteries);
  }
}

export class BatteryArray {
  batteryBanks: BatteryBank[];
  maxBatteries: number;

  constructor(banks: string[], maxBatteries = 2) {
    this.maxBatteries = maxBatteries;
    this.batteryBanks = [];

    for (const batteryBank of banks) {
      this.batteryBanks.push(new BatteryBank(batteryBank, maxBatteries));
    }
  }

  get maxJoltage() {
    return this.batteryBanks.reduce((maxJoltage, batteryBank, index) => {
      const batteryBankJoltage = batteryBank.joltage;

      console.log(
        `Battery bank #${index + 1}/${this.batteryBanks.length} max joltage: ${batteryBankJoltage}`,
      );
      return maxJoltage + batteryBankJoltage;
    }, 0);
  }
}
