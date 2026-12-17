import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import {
  getWorkoutExercises,
  WorkoutExercise,
} from "../services/workoutDetails";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useWorkoutSession } from "../contexts/WorkoutSessionContext";

type RootStackParamList = {
  WorkoutDayDetails: {
    dayId: number;
    dayName: string;
  };
};

export default function WorkoutDayDetailsScreen() {
  const { activeSession } = useWorkoutSession();
  const route =
    useRoute<RouteProp<RootStackParamList, "WorkoutDayDetails">>();

  const { dayId, dayName } = route.params;
  const navigation =
    useNavigation<
      NativeStackNavigationProp<{
        WorkoutExecution: {
          dayId: number;
          dayName: string;
        };
      }>
    >();

  const [exercises, setExercises] = useState<WorkoutExercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getWorkoutExercises(dayId)
      .then(setExercises)
      .catch(() => setError("Não foi possível carregar os exercícios."))
      .finally(() => setLoading(false));
  }, [dayId]);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{dayName}</Text>
      <Text style={styles.subtitle}>Exercícios do treino</Text>

      {activeSession && activeSession.dayId !== dayId ? (
        <View style={styles.messageContainer}>
          <Text style={styles.message}>
            Você já possui um treino em andamento: {activeSession.dayName}.
            Conclua esse treino antes de iniciar outro.
          </Text>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.startButton}
          onPress={() =>
            navigation.navigate("WorkoutExecution", {
              dayId,
              dayName,
            })
          }
        >
          <Text style={styles.startButtonText}>
            {activeSession ? "CONTINUAR TREINO" : "INICIAR TREINO"}
          </Text>
        </TouchableOpacity>
      )}

      {loading ? (
        <ActivityIndicator color="#d62828" size="large" />
      ) : error ? (
        <Text style={styles.message}>{error}</Text>
      ) : exercises.length === 0 ? (
        <Text style={styles.message}>Nenhum exercício cadastrado.</Text>
      ) : (
        exercises.map((exercise) => (
          <View key={exercise.id} style={styles.card}>
            <Text style={styles.exerciseName}>
              {exercise.exercise_name}
            </Text>

            <Text style={styles.details}>
              {exercise.muscle_group}
            </Text>

            <Text style={styles.details}>
              {exercise.sets} séries • {exercise.repetitions} repetições
            </Text>

            <Text style={styles.details}>
              Descanso: {exercise.rest_seconds} segundos
            </Text>

            <Text style={styles.details}>
              Carga: {exercise.load_kg ?? "Não definida"} kg
            </Text>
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
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 6,
  },
  subtitle: {
    color: "#aaa",
    fontSize: 15,
    marginBottom: 22,
  },
  card: {
    backgroundColor: "#202020",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#d62828",
  },
  exerciseName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  details: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 4,
  },
  message: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 30,
  },
  startButton: {
    backgroundColor: "#d62828",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  startButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  messageContainer: {
  backgroundColor: "#202020",
  padding: 16,
  borderRadius: 10,
  marginTop: 20,
  },
});