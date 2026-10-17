export const departureCities = ["Delhi", "Lucknow", "Rishikesh"] as const;
export type BudgetOrigin = (typeof departureCities)[number];

export type DestinationBudgetRates = {
  bus: Record<BudgetOrigin, number>;
  ownVehicle: Record<BudgetOrigin, number>;
  stayPerNight: number;
  foodPerDay: number;
  adventurePerDay: number;
};

export const demoBudgetRates = {
  kasar: {
    bus: { Delhi: 2400, Lucknow: 2200, Rishikesh: 2800 },
    ownVehicle: { Delhi: 6200, Lucknow: 5700, Rishikesh: 6900 },
    stayPerNight: 1600,
    foodPerDay: 850,
    adventurePerDay: 450,
  },
  munsyari: {
    bus: { Delhi: 3400, Lucknow: 2700, Rishikesh: 3600 },
    ownVehicle: { Delhi: 8200, Lucknow: 7200, Rishikesh: 8800 },
    stayPerNight: 1800,
    foodPerDay: 950,
    adventurePerDay: 500,
  },
  jibhi: {
    bus: { Delhi: 2800, Lucknow: 3000, Rishikesh: 2200 },
    ownVehicle: { Delhi: 6800, Lucknow: 7100, Rishikesh: 5600 },
    stayPerNight: 1700,
    foodPerDay: 900,
    adventurePerDay: 650,
  },
  sojha: {
    bus: { Delhi: 2900, Lucknow: 3200, Rishikesh: 2300 },
    ownVehicle: { Delhi: 7000, Lucknow: 7400, Rishikesh: 5700 },
    stayPerNight: 1500,
    foodPerDay: 800,
    adventurePerDay: 450,
  },
} satisfies Record<string, DestinationBudgetRates>;

export type BudgetDestinationSlug = keyof typeof demoBudgetRates;
