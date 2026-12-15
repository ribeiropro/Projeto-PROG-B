import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getWorkout } from "../services/workouts";
import {
    getWorkoutDays,
    getWorkoutExercises,
    getExercises,
    createWorkoutDay,
    updateWorkoutDay,
    deleteWorkoutDay,
    createWorkoutExercise,
    updateWorkoutExercise,
    deleteWorkoutExercise,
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
    const [selectedDayId, setSelectedDayId] = useState<number | null>(null);
    const [editingDayId, setEditingDayId] = useState<number | null>(null);
    const [selectedExerciseId, setSelectedExerciseId] = useState("");
    const [exerciseSets, setExerciseSets] = useState("3");
    const [exerciseRepetitions, setExerciseRepetitions] = useState("12");
    const [exerciseRest, setExerciseRest] = useState("60");
    const [exerciseLoad, setExerciseLoad] = useState("");
    const [savingExercise, setSavingExercise] = useState(false);
    const [exerciseFormMessage, setExerciseFormMessage] = useState("");
    const [editingExerciseId, setEditingExerciseId] = useState<number | null>(null);
    const [editingSets, setEditingSets] = useState("3");
    const [editingRepetitions, setEditingRepetitions] = useState("12");
    const [editingRest, setEditingRest] = useState("60");
    const [editingLoad, setEditingLoad] = useState("");
    const [savingEdit, setSavingEdit] = useState(false);
    const [editMessage, setEditMessage] = useState("");

    async function handleCreateDay(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (!id) return;

        try {
            setSavingDay(true);
            setDayFormMessage("");

            const newDay = await createWorkoutDay(Number(id), {
                name: dayName,
                day_of_week: dayOfWeek,
            });

            setDays((currentDays) => {
                const updatedDays = [...currentDays, newDay];

                const weekOrder = [
                    "segunda",
                    "terca",
                    "quarta",
                    "quinta",
                    "sexta",
                    "sabado",
                    "domingo",
                ];

                return updatedDays.sort(
                    (a, b) =>
                        weekOrder.indexOf(a.day_of_week) -
                        weekOrder.indexOf(b.day_of_week)
                );
            });

            setWorkoutExercises((current) => ({
                ...current,
                [newDay.id]: [],
            }));

            setDayName("");
            setDayOfWeek("");
            setShowDayForm(false);
        } catch (error) {
            setDayFormMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao cadastrar dia."
            );
        } finally {
            setSavingDay(false);
        }
    }

    async function handleUpdateDay(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (!editingDayId) return;

        try {
            setSavingDay(true);
            setDayFormMessage("");

            const updatedDay = await updateWorkoutDay(editingDayId, {
                name: dayName,
                day_of_week: dayOfWeek,
            });

            setDays((currentDays) => {
                const updatedDays = currentDays.map((day) =>
                    day.id === editingDayId ? updatedDay : day
                );

                const weekOrder = [
                    "segunda",
                    "terca",
                    "quarta",
                    "quinta",
                    "sexta",
                    "sabado",
                    "domingo",
                ];

                return updatedDays.sort(
                    (a, b) =>
                        weekOrder.indexOf(a.day_of_week) -
                        weekOrder.indexOf(b.day_of_week)
                );
            });


            setShowDayForm(false);
            setEditingDayId(null);
            setDayName("");
            setDayOfWeek("");
        } catch (error) {
            setDayFormMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao atualizar dia."
            );
        } finally {
            setSavingDay(false);
        }
    }

    async function handleCreateExercise(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (!selectedDayId || !selectedExerciseId) return;

        try {
            setSavingExercise(true);
            setExerciseFormMessage("");

            const currentExercises = workoutExercises[selectedDayId] || [];

            const newExercise = await createWorkoutExercise(selectedDayId, {
                exercise_id: Number(selectedExerciseId),
                sets: Number(exerciseSets),
                repetitions: Number(exerciseRepetitions),
                rest_seconds: Number(exerciseRest),
                load_kg: exerciseLoad === "" ? null : Number(exerciseLoad),
                position: currentExercises.length + 1,
            });

            setWorkoutExercises((current) => ({
                ...current,
                [selectedDayId]: [...(current[selectedDayId] || []), newExercise],
            }));

            setSelectedDayId(null);
            setSelectedExerciseId("");
            setExerciseSets("3");
            setExerciseRepetitions("12");
            setExerciseRest("60");
            setExerciseLoad("");
        } catch (error) {
            setExerciseFormMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao adicionar exercício."
            );
        } finally {
            setSavingExercise(false);
        }
    }

    async function handleUpdateExercise(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (!editingExerciseId || !editingDayId) return;

        try {
            setSavingEdit(true);
            setEditMessage("");

            const updatedExercise = await updateWorkoutExercise(
                editingExerciseId,
                {
                    sets: Number(editingSets),
                    repetitions: Number(editingRepetitions),
                    rest_seconds: Number(editingRest),
                    load_kg: editingLoad === "" ? null : Number(editingLoad),
                }
            );

            setWorkoutExercises((current) => ({
                ...current,
                [editingDayId]: current[editingDayId].map((item) =>
                    item.id === editingExerciseId ? updatedExercise : item
                ),
            }));

            setEditingExerciseId(null);
            setEditingDayId(null);
        } catch (error) {
            setEditMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao atualizar exercício."
            );
        } finally {
            setSavingEdit(false);
        }
    }

    async function handleMoveExercise(
        exerciseId: number,
        dayId: number,
        direction: "up" | "down"
    ) {
        const dayExercises = workoutExercises[dayId] || [];

        const currentIndex = dayExercises.findIndex(
            (item) => item.id === exerciseId
        );

        const newIndex = direction === "up"
            ? currentIndex - 1
            : currentIndex + 1;

        if (newIndex < 0 || newIndex >= dayExercises.length) {
            return;
        }

        const updatedExercises = [...dayExercises];

        const currentExercise = updatedExercises[currentIndex];
        const targetExercise = updatedExercises[newIndex];

        try {
            await Promise.all([
                updateWorkoutExercise(currentExercise.id, {
                    position: targetExercise.position,
                }),
                updateWorkoutExercise(targetExercise.id, {
                    position: currentExercise.position,
                }),
            ]);

            updatedExercises[currentIndex] = {
                ...currentExercise,
                position: targetExercise.position,
            };

            updatedExercises[newIndex] = {
                ...targetExercise,
                position: currentExercise.position,
            };

            updatedExercises.sort((a, b) => a.position - b.position);

            setWorkoutExercises((current) => ({
                ...current,
                [dayId]: updatedExercises,
            }));
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao reordenar exercícios."
            );
        }
    }

    async function handleDeleteExercise(
        exerciseId: number,
        dayId: number
    ) {
        const confirmed = window.confirm(
            "Tem certeza que deseja excluir este exercício?"
        );

        if (!confirmed) return;

        try {
            await deleteWorkoutExercise(exerciseId);

            setWorkoutExercises((current) => ({
                ...current,
                [dayId]: current[dayId].filter(
                    (item) => item.id !== exerciseId
                ),
            }));
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao excluir exercício."
            );
        }
    }

    async function handleDeleteDay(dayId: number) {
        const confirmed = window.confirm(
            "Tem certeza que deseja excluir este dia de treino? Todos os exercícios associados também serão removidos."
        );

        if (!confirmed) return;

        try {
            await deleteWorkoutDay(dayId);

            setDays((currentDays) =>
                currentDays.filter((day) => day.id !== dayId)
            );

            setWorkoutExercises((current) => {
                const updated = { ...current };
                delete updated[dayId];
                return updated;
            });
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Erro ao excluir dia de treino."
            );
        }
    }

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

            <button
                onClick={() => {
                    setShowDayForm(!showDayForm);
                    setEditingDayId(null);
                    setDayName("");
                    setDayOfWeek("");
                    setDayFormMessage("");
                }}
            >
                Adicionar dia
            </button>


            {showDayForm && (
                <div className="day-modal-overlay">
                    <div className="day-modal">
                        <h2>
                            {editingDayId
                                ? "Editar dia de treino"
                                : "Novo dia de treino"}
                        </h2>

                        <form onSubmit={editingDayId ? handleUpdateDay : handleCreateDay}>
                            <input
                                type="text"
                                placeholder="Nome (ex: Treino A)"
                                value={dayName}
                                onChange={(event) => setDayName(event.target.value)}
                                required
                            />

                            <select
                                value={dayOfWeek}
                                onChange={(event) => setDayOfWeek(event.target.value)}
                                required
                            >
                                <option value="">Selecione o dia da semana</option>
                                <option value="segunda">Segunda-feira</option>
                                <option value="terca">Terça-feira</option>
                                <option value="quarta">Quarta-feira</option>
                                <option value="quinta">Quinta-feira</option>
                                <option value="sexta">Sexta-feira</option>
                                <option value="sabado">Sábado</option>
                                <option value="domingo">Domingo</option>
                            </select>

                            {dayFormMessage && <p>{dayFormMessage}</p>}

                            <div className="day-modal-buttons">
                                <button type="submit" disabled={savingDay}>
                                    {savingDay
                                        ? "Salvando..."
                                        : editingDayId
                                            ? "Salvar alterações"
                                            : "Salvar dia"}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowDayForm(false);
                                        setEditingDayId(null);
                                        setDayName("");
                                        setDayOfWeek("");
                                        setDayFormMessage("");
                                    }}
                                >
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}


            <div className="workout-days-list">
                {days.length === 0 ? (
                    <p>Nenhum dia cadastrado nesta ficha.</p>
                ) : (
                    days.map((day) => (
                        <section className="workout-day-card" key={day.id}>
                            <h2>{day.name}</h2>
                            <p>{day.day_of_week}</p>

                            <button
                                className="edit-day-button"
                                onClick={() => {
                                    setEditingDayId(day.id);
                                    setDayName(day.name);
                                    setDayOfWeek(day.day_of_week);
                                    setDayFormMessage("");
                                    setShowDayForm(true);
                                }}
                            >
                                Editar dia
                            </button>

                            <button
                                className="delete-day-button"
                                onClick={() => handleDeleteDay(day.id)}
                            >
                                Excluir dia
                            </button>

                            <button
                                className="add-exercise-button"
                                onClick={() => {
                                    setSelectedDayId(day.id);
                                    setExerciseFormMessage("");
                                }}
                            >
                                Adicionar exercício
                            </button>


                            {selectedDayId === day.id && (
                                <div className="exercise-modal-overlay">
                                    <div className="exercise-modal">
                                        <h2>Adicionar exercício ao {day.name}</h2>

                                        <form onSubmit={handleCreateExercise}>
                                            <label>Exercício</label>
                                            <select
                                                value={selectedExerciseId}
                                                onChange={(event) => setSelectedExerciseId(event.target.value)}
                                                required
                                            >
                                                <option value="">Selecione um exercício</option>

                                                {Array.from(
                                                    new Set(exercises.map((exercise) => exercise.muscle_group))
                                                )
                                                    .sort()
                                                    .map((group) => (
                                                        <optgroup key={group} label={group}>
                                                            {exercises
                                                                .filter((exercise) => exercise.muscle_group === group)
                                                                .sort((a, b) => a.name.localeCompare(b.name))
                                                                .map((exercise) => (
                                                                    <option key={exercise.id} value={exercise.id}>
                                                                        {exercise.name}
                                                                    </option>
                                                                ))}
                                                        </optgroup>
                                                    ))}
                                            </select>

                                            <label>Séries</label>
                                            <input
                                                type="number"
                                                min="1"
                                                placeholder="Séries"
                                                value={exerciseSets}
                                                onChange={(event) => setExerciseSets(event.target.value)}
                                                required
                                            />

                                            <label>Repetições</label>
                                            <input
                                                type="number"
                                                min="1"
                                                placeholder="Repetições"
                                                value={exerciseRepetitions}
                                                onChange={(event) => setExerciseRepetitions(event.target.value)}
                                                required
                                            />

                                            <label>Descanso em segundos</label>
                                            <input
                                                type="number"
                                                min="0"
                                                placeholder="Descanso em segundos"
                                                value={exerciseRest}
                                                onChange={(event) => setExerciseRest(event.target.value)}
                                                required
                                            />

                                            <label>Carga em kg</label>
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.5"
                                                placeholder="Carga (opcional)"
                                                value={exerciseLoad}
                                                onChange={(event) => setExerciseLoad(event.target.value)}
                                            />

                                            {exerciseFormMessage && <p>{exerciseFormMessage}</p>}

                                            <div className="exercise-modal-buttons">
                                                <button type="submit" disabled={savingExercise}>
                                                    {savingExercise ? "Salvando..." : "Salvar exercício"}
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedDayId(null);
                                                        setExerciseFormMessage("");
                                                    }}
                                                >
                                                    Cancelar
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            )}



                            {editingDayId === day.id && editingExerciseId !== null && (
                                <div className="exercise-modal-overlay">
                                    <div className="exercise-modal">
                                        <h2>Editar exercício</h2>

                                        <form onSubmit={handleUpdateExercise}>
                                            <label>Séries</label>
                                            <input
                                                type="number"
                                                min="1"
                                                value={editingSets}
                                                onChange={(event) => setEditingSets(event.target.value)}
                                                required
                                            />

                                            <label>Repetições</label>
                                            <input
                                                type="number"
                                                min="1"
                                                value={editingRepetitions}
                                                onChange={(event) => setEditingRepetitions(event.target.value)}
                                                required
                                            />

                                            <label>Descanso em segundos</label>
                                            <input
                                                type="number"
                                                min="0"
                                                value={editingRest}
                                                onChange={(event) => setEditingRest(event.target.value)}
                                                required
                                            />

                                            <label>Carga em kg</label>
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.5"
                                                value={editingLoad}
                                                onChange={(event) => setEditingLoad(event.target.value)}
                                            />

                                            {editMessage && <p>{editMessage}</p>}

                                            <div className="exercise-modal-buttons">
                                                <button type="submit" disabled={savingEdit}>
                                                    {savingEdit ? "Salvando..." : "Salvar alterações"}
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setEditingExerciseId(null);
                                                        setEditingDayId(null);
                                                        setEditMessage("");
                                                    }}
                                                >
                                                    Cancelar
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            )}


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
                                                <h3>
                                                    {exercise?.name || "Exercício não encontrado"}
                                                </h3>

                                                <div className="exercise-order-actions">
                                                    <button
                                                        onClick={() =>
                                                            handleMoveExercise(
                                                                workoutExercise.id,
                                                                day.id,
                                                                "up"
                                                            )
                                                        }
                                                        disabled={
                                                            workoutExercises[day.id][0]?.id === workoutExercise.id
                                                        }
                                                        title="Mover para cima"
                                                    >
                                                        ↑
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleMoveExercise(
                                                                workoutExercise.id,
                                                                day.id,
                                                                "down"
                                                            )
                                                        }
                                                        disabled={
                                                            workoutExercises[day.id][
                                                                workoutExercises[day.id].length - 1
                                                            ]?.id === workoutExercise.id
                                                        }
                                                        title="Mover para baixo"
                                                    >
                                                        ↓
                                                    </button>
                                                </div>

                                                <div className="exercise-card-actions">
                                                    <button
                                                        onClick={() => {
                                                            setEditingExerciseId(workoutExercise.id);
                                                            setEditingDayId(day.id);
                                                            setEditingSets(String(workoutExercise.sets));
                                                            setEditingRepetitions(String(workoutExercise.repetitions));
                                                            setEditingRest(String(workoutExercise.rest_seconds));
                                                            setEditingLoad(
                                                                workoutExercise.load_kg === null
                                                                    ? ""
                                                                    : String(workoutExercise.load_kg)
                                                            );
                                                            setEditMessage("");
                                                        }}
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleDeleteExercise(workoutExercise.id, day.id)
                                                        }
                                                    >
                                                        Excluir
                                                    </button>
                                                </div>

                                                <span className="exercise-muscle-group">
                                                    {exercise?.muscle_group || "Não informado"}
                                                </span>

                                                <p>Séries: {workoutExercise.sets}</p>

                                                <p>Repetições: {workoutExercise.repetitions}</p>

                                                <p>
                                                    Descanso: {workoutExercise.rest_seconds} segundos
                                                </p>

                                                <p className={workoutExercise.load_kg === null ? "exercise-load-empty" : "exercise-load-filled"}>
                                                    Carga: {workoutExercise.load_kg === null
                                                        ? "Não informada"
                                                        : `${workoutExercise.load_kg} kg`}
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
