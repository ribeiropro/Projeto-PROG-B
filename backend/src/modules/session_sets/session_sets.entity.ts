export class SessionSet {
  constructor(
    public id: number,
    public session_id: number,
    public workout_exercise_id: number,
    public set_number: number,
    public reps_done: number,
    public loads_used: number | null,
    public completed_at: Date
  ) {}
}

export interface CreateSessionSetDTO {
  session_id: number;
  workout_exercise_id: number;
  set_number: number;
  reps_done: number;
  loads_used?: number | null;
}

export interface UpdateSessionSetDTO {
  reps_done?: number;
  loads_used?: number | null;
}
