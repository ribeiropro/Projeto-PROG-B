import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import {
  getWorkoutDays,
  getWorkoutExercises,
  WorkoutDay,
  WorkoutExercise,
} from "../services/workoutDetails";

type RootStackParamList = {
  WorkoutDetails: {
    workoutId: number;
    workoutTitle: string;
  };
};

export default function WorkoutDetailsScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "WorkoutDetails">>();
  const { workoutId, workoutTitle } = route.params;

  const [days, setDays] = useState<WorkoutDay[]>([]);
  const [exercises, setExercises] = useState<Record<number, WorkoutExercise[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDetails() {
      try {
        const workoutDays = await getWorkoutDays(workoutId);
        setDays(workoutDays);

        const results = await Promise.all(
          workoutDays.map(async (day) => ({
            dayId: day.id,
            exercises: await getWorkoutExercises(day.id),
          }))
        );

        const exercisesByDay: Record<number, WorkoutExercise[]> = {};

        results.forEach((result) => {
          exercisesByDay[result.dayId] = result.exercises;
        });

        setExercises(exercisesByDay);
      } catch {
        setError("Não foi possível carregar os detalhes do treino.");
      } finally {
        setLoading(false);
      }
    }

    loadDetails();
  }, [workoutId]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.label}>MEUS TREINOS</Text>
      <Text style={styles.title}>{workoutTitle}</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#d62828" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : days.length === 0 ? (
        <Text style={styles.empty}>Nenhum dia cadastrado neste treino.</Text>
      ) : (
        days.map((day) => (
          <View key={day.id} style={styles.dayCard}>
            <Text style={styles.dayTitle}>{day.name}</Text>
            <Text style={styles.weekday}>{day.day_of_week}</Text>

            {(exercises[day.id] || []).length === 0 ? (
              <Text style={styles.empty}>Nenhum exercício cadastrado.</Text>
            ) : (
              (exercises[day.id] || []).map((exercise) => (
                <View key={exercise.id} style={styles.exerciseCard}>
                  <Text style={styles.exerciseName}>
                    {exercise.exercise_name}
                  </Text>
                  <Text style={styles.muscle}>
                    {exercise.muscle_group}
                  </Text>
                  <Text style={styles.details}>
                    {exercise.sets} séries · {exercise.repetitions} repetições
                  </Text>
                  <Text style={styles.details}>
                    Descanso: {exercise.rest_seconds}s
                  </Text>
                  <Text style={styles.details}>
                    Carga: {exercise.load_kg ?? "Não definida"} kg
                  </Text>
                </View>
              ))
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141414",
  },
  content: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 40,
  },
  label: {
    color: "#d62828",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 8,
    marginBottom: 25,
  },
  dayCard: {
    backgroundColor: "#202020",
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  dayTitle: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "bold",
  },
  weekday: {
    color: "#999",
    marginTop: 5,
    marginBottom: 15,
    textTransform: "capitalize",
  },
  exerciseCard: {
    backgroundColor: "#292929",
    borderRadius: 10,
    padding: 13,
    marginTop: 10,
  },
  exerciseName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  muscle: {
    color: "#d62828",
    fontSize: 12,
    marginTop: 4,
    marginBottom: 8,
  },
  details: {
    color: "#bbb",
    fontSize: 13,
    marginTop: 3,
  },
  empty: {
    color: "#999",
    marginTop: 12,
  },
  error: {
    color: "#ff7777",
    marginTop: 15,
  },
});