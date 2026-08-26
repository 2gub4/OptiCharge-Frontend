export class OptimalChargingTimeSlot {
    constructor(
        public suggestedChargingStart: Date,
        public suggestedChargingEnd: Date,
        public cleanEnergyPercentage: number
    ) {}
}