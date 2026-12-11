import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getWorkout } from "../services/workouts";
import {
    getWorkoutDays,
    getWorkoutExercises,
    getExercises,
} from "../services/workoutDetails";
import type {
    Workout,
    WorkoutDay,
    WorkoutExercise,
    Exercise,
} from "../types";
import "./WorkoutDetails.css";

export default function WorkoutDetails() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [workout, setWorkout] = useState<Workout | null>(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [days, setDays] = useState<WorkoutDay[]>([]);
    const [exercises, setExercises] = useState<Exercise[]>([]);
    const [workoutExercises, setWorkoutExercises] = useState<
        Record<number, WorkoutExercise[]>
    >({});
    const [showDayForm, setShowDayForm] = useState(false);
    const [dayName, setDayName] = useState("");
    const [dayOfWeek, setDayOfWeek] = useState("");
    const [savingDay, setSavingDay] = useState(false);
    const [dayFormMessage, setDayFormMessage] = useState("");

    

    useEffect(() => {
        async function loadWorkout() {
            try {
                const workoutData = await getWorkout(Number(id));
                setWorkout(workoutData);

                const daysData = await getWorkoutDays(Number(id));
                setDays(daysData);

                const exercisesData = await getExercises();
                setExercises(exercisesData);

                const exercisesByDay: Record<number, WorkoutExercise[]> = {};

                await Promise.all(
                    daysData.map(async (day) => {
                        const dayExercises = await getWorkoutExercises(day.id);
                        exercisesByDay[day.id] = dayExercises;
                    })
                );

                setWorkoutExercises(exercisesByDay);
            } catch (error) {
                setMessage(
                    error instanceof Error
                        ? error.message
                        : "Erro ao carregar os dados do treino."
                );
            } finally {
                setLoading(false);
            }
        }

        if (!id || !Number.isSafeInteger(Number(id)) || Number(id) <= 0) {
            setMessage("ID do treino inválido.");
            setLoading(false);
            return;
        }

        loadWorkout();
    }, [id]);

    if (loading) {
        return <p>Carregando treino...</p>;
    }

    if (message || !workout) {
        return (
            <div className="workout-details-page">
                <button onClick={() => navigate("/workouts")}>
                    Voltar
                </button>
                <p>{message || "Treino não encontrado."}</p>
            </div>
        );
    }

    return (
        <div className="workout-details-page">
            <button onClick={() => navigate("/workouts")}>
                Voltar
            </button>

            <h1>{workout.title}</h1>

            <p>
                Status: {workout.is_active ? "Ativo" : "Inativo"}
            </p>

            <div className="workout-days-list">
                {days.length === 0 ? (
                    <p>Nenhum dia cadastrado nesta ficha.</p>
                ) : (
                    days.map((day) => (
                        <section className="workout-day-card" key={day.id}>
                            <h2>{day.name}</h2>
                            <p>{day.day_of_week}</p>

                            <div className="workout-exercises-list">
                                {workoutExercises[day.id]?.length ? (
                                    workoutExercises[day.id].map((workoutExercise) => {
                                        const exercise = exercises.find(
                                            (item) => item.id === workoutExercise.exercise_id
                                        );

                                        return (
                                            <div
                                                className="workout-exercise-item"
                                                key={workoutExercise.id}
                                            >
                                                <h3>{exercise?.name || "Exercício não encontrado"}</h3>

                                                <p>Grupo muscular: {exercise?.muscle_group || "Não informado"}</p>
                                                <p>Séries: {workoutExercise.sets}</p>
                                                <p>Repetições: {workoutExercise.repetitions}</p>
                                                <p>Descanso: {workoutExercise.rest_seconds} segundos</p>
                                                <p>
                                                    Carga: {workoutExercise.load_kg ?? "Não informada"} kg
                                                </p>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <p>Nenhum exercício cadastrado neste dia.</p>
                                )}
                            </div>
                        </section>
                    ))
                )}
            </div>
        </div>
    );
}
