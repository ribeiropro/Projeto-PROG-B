export class Hydration {
  constructor(
    public id: number,
    public user_id: number,
    public date: string,
    public amount_ml: number,
    public consumed_at: Date
  ) {}
}

export interface CreateHydrationDTO {
  date: string;
  amount_ml: number;
}

export interface UpdateHydrationDTO {
  date?: string;
  amount_ml?: number;
}
