export class EnergyMixPerDay {
    constructor(
        public date: string,
        public cleanEnergyPercentage: number,
        public sourcePercentages: Record<string, number>
    ) {}

    getFuelLabels(): string[] {
        return Object.keys(this.sourcePercentages);
    }

    getFuelPercentages(): number[] {
        return Object.values(this.sourcePercentages);
    }
}