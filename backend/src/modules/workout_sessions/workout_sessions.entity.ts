export class WorkoutSession {
  constructor(
    public id: number,
    public workout_day_id: number,
    public started_at: Date,
    public finished_at: Date | null,
    public workout_title: string | null,
    public workout_day_name: string | null
  ) { }
}

export interface CreateWorkoutSessionDTO {
  workout_day_id: number;
}

export interface UpdateWorkoutSessionDTO {
  finished_at?: Date | null;
}