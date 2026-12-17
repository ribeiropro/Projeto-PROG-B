import { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import {
    getWorkoutExercises,
    WorkoutExercise,
} from "../services/workoutDetails";
import { useWorkoutSession } from "../contexts/WorkoutSessionContext";
import { useNavigation } from "@react-navigation/native";
import { createWorkoutSession } from "../services/workoutSessions";
import { finishWorkoutSession } from "../services/workoutSessions";

type RootStackParamList = {
    WorkoutExecution: {
        dayId: number;
        dayName: string;
    };
};

export default function WorkoutExecutionScreen() {
    const route =
        useRoute<RouteProp<RootStackParamList, "WorkoutExecution">>();

    const { dayId, dayName } = route.params;
    const { activeSession, setActiveSession } = useWorkoutSession();
    const [exercises, setExercises] = useState<WorkoutExercise[]>([]);
    const [currentExercise, setCurrentExercise] = useState(0);
    const [currentSet, setCurrentSet] = useState(1);
    const [exerciseFinished, setExerciseFinished] = useState(false);
    const [workoutFinished, setWorkoutFinished] = useState(false);
    const [isResting, setIsResting] = useState(false);
    const [restTimeLeft, setRestTimeLeft] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigation = useNavigation<any>();

    useEffect(() => {
        getWorkoutExercises(dayId)
            .then(setExercises)
            .catch(() => setError("Não foi possível carregar os exercícios."))
            .finally(() => setLoading(false));
    }, [dayId]);

    useEffect(() => {
        if (loading || exercises.length === 0) return;

        if (activeSession && activeSession.dayId === dayId) {
            setCurrentExercise(activeSession.currentExercise);
            setCurrentSet(activeSession.currentSet);
            setExerciseFinished(activeSession.exerciseFinished);
            setIsResting(activeSession.isResting);

            if (activeSession.restEndsAt) {
                const remaining = Math.max(
                    0,
                    Math.ceil((activeSession.restEndsAt - Date.now()) / 1000)
                );

                setRestTimeLeft(remaining);
            }
        } else if (!activeSession && !workoutFinished) {
            createWorkoutSession(dayId)
                .then((session) => {
                    setActiveSession({
                        dayId,
                        dayName,
                        currentExercise: 0,
                        currentSet: 1,
                        exerciseFinished: false,
                        isResting: false,
                        restEndsAt: null,
                        backendSessionId: session.id,
                    });
                })
                .catch(() => {
                    setError("Não foi possível registrar o início do treino.");
                });
        }
    }, [loading, exercises.length, activeSession, dayId, dayName, setActiveSession, workoutFinished]);

    useEffect(() => {
        if (!isResting) return;

        if (restTimeLeft <= 0) {
            const nextSet = currentSet + 1;

            setIsResting(false);
            setCurrentSet(nextSet);

            setActiveSession({
                dayId,
                dayName,
                currentExercise,
                currentSet: nextSet,
                exerciseFinished: false,
                isResting: false,
                restEndsAt: null,
            });

            return;
        }

        const timer = setTimeout(() => {
            setRestTimeLeft((previous) => previous - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [isResting, restTimeLeft]);

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator color="#d62828" size="large" />
            </View>
        );
    }

    if (error || exercises.length === 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.message}>
                    {error || "Nenhum exercício encontrado."}
                </Text>
            </View>
        );
    }

    const exercise = exercises[currentExercise];

    function handleCompleteSet() {
        if (currentSet < exercise.sets) {
            const restEndsAt = Date.now() + exercise.rest_seconds * 1000;

            setRestTimeLeft(exercise.rest_seconds);
            setIsResting(true);

            setActiveSession({
                dayId,
                dayName,
                currentExercise,
                currentSet,
                exerciseFinished: false,
                isResting: true,
                restEndsAt,
            });
        } else {
            setExerciseFinished(true);

            setActiveSession({
                dayId,
                dayName,
                currentExercise,
                currentSet,
                exerciseFinished: true,
                isResting: false,
                restEndsAt: null,
            });
        }
    }

    function handleCompleteExercise() {
        if (currentExercise < exercises.length - 1) {
            const nextExercise = currentExercise + 1;

            setCurrentExercise(nextExercise);
            setCurrentSet(1);
            setExerciseFinished(false);

            setActiveSession({
                dayId,
                dayName,
                currentExercise: nextExercise,
                currentSet: 1,
                exerciseFinished: false,
                isResting: false,
                restEndsAt: null,
            });
        } else {
            async function finishSession() {
                if (!activeSession?.backendSessionId) {
                    setError("Não foi possível identificar a sessão do treino.");
                    return;
                }

                try {
                    await finishWorkoutSession(activeSession.backendSessionId);

                    setActiveSession(null);
                    setWorkoutFinished(true);
                } catch {
                    setError("Não foi possível salvar a conclusão do treino.");
                }
            }

            finishSession();
        }
    }

    if (workoutFinished) {
        return (
            <View style={styles.container}>
                <Text style={styles.label}>ORBE</Text>
                <Text style={styles.exerciseName}>TREINO CONCLUÍDO!</Text>
                <Text style={styles.progress}>
                    Você terminou todos os exercícios deste dia.
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate("Workouts")}
                >
                    <Text style={styles.buttonText}>VOLTAR AOS TREINOS</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{dayName}</Text>

            <Text style={styles.exerciseName}>
                {exercise.exercise_name}
            </Text>

            <Text style={styles.progress}>
                Exercício {currentExercise + 1} de {exercises.length}
            </Text>

            <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>SÉRIE</Text>
                <Text style={styles.repetitions}>
                    {currentSet} / {exercise.sets}
                </Text>

                <Text style={styles.infoLabel}>REPETIÇÕES PLANEJADAS</Text>
                <Text style={styles.reps}>
                    {exercise.repetitions}
                </Text>

                <Text style={styles.details}>
                    Descanso: {exercise.rest_seconds} segundos
                </Text>
            </View>

            {isResting ? (
                <View style={styles.infoCard}>
                    <Text style={styles.infoLabel}>TEMPO DE DESCANSO</Text>
                    <Text style={styles.repetitions}>
                        {Math.floor(restTimeLeft / 60)}:
                        {String(restTimeLeft % 60).padStart(2, "0")}
                    </Text>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => {
                            const nextSet = currentSet + 1;

                            setIsResting(false);
                            setCurrentSet(nextSet);
                            setRestTimeLeft(0);

                            setActiveSession({
                                dayId,
                                dayName,
                                currentExercise,
                                currentSet: nextSet,
                                exerciseFinished: false,
                                isResting: false,
                                restEndsAt: null,
                            });
                        }}
                    >
                        <Text style={styles.buttonText}>PULAR DESCANSO</Text>
                    </TouchableOpacity>
                </View>
            ) : !exerciseFinished ? (
                <TouchableOpacity
                    style={styles.button}
                    onPress={handleCompleteSet}
                >
                    <Text style={styles.buttonText}>CONCLUIR SÉRIE</Text>
                </TouchableOpacity>
            ) : (
                <TouchableOpacity
                    style={styles.button}
                    onPress={handleCompleteExercise}
                >
                    <Text style={styles.buttonText}>CONCLUIR EXERCÍCIO</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#141414",
        padding: 24,
        justifyContent: "center",
    },
    label: {
        color: "#d62828",
        fontSize: 14,
        fontWeight: "bold",
        textAlign: "center",
    },
    exerciseName: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginTop: 12,
    },
    progress: {
        color: "#aaa",
        fontSize: 16,
        textAlign: "center",
        marginTop: 12,
    },
    infoCard: {
        backgroundColor: "#202020",
        borderRadius: 14,
        padding: 25,
        alignItems: "center",
        marginVertical: 30,
    },
    infoLabel: {
        color: "#aaa",
        fontSize: 13,
        marginTop: 10,
    },
    repetitions: {
        color: "#fff",
        fontSize: 45,
        fontWeight: "bold",
    },
    reps: {
        color: "#fff",
        fontSize: 35,
        fontWeight: "bold",
        marginTop: 5,
    },
    details: {
        color: "#aaa",
        marginTop: 15,
    },
    button: {
        backgroundColor: "#d62828",
        padding: 18,
        borderRadius: 10,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    message: {
        color: "#fff",
        textAlign: "center",
    },
});