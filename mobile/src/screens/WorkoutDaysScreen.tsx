import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { getWorkoutDays, WorkoutDay } from "../services/workoutDetails";


type RootStackParamList = {
  WorkoutDays: {
    workoutId: number;
    workoutTitle: string;
  };
  WorkoutDayDetails: {
    dayId: number;
    dayName: string;
  };
};

export default function WorkoutDaysScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "WorkoutDays">>();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { workoutId, workoutTitle } = route.params;

  const [days, setDays] = useState<WorkoutDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDays() {
      try {
        const data = await getWorkoutDays(workoutId);
        setDays(data);
      } catch {
        setError("Não foi possível carregar os dias do treino.");
      } finally {
        setLoading(false);
      }
    }

    loadDays();
  }, [workoutId]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>SUA ROTINA</Text>
      <Text style={styles.title}>{workoutTitle}</Text>
      <Text style={styles.description}>
        Escolha o dia de treino que deseja acessar.
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#d62828" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : days.length === 0 ? (
        <Text style={styles.empty}>Nenhum dia cadastrado neste treino.</Text>
      ) : (
        days.map((day) => (
          <TouchableOpacity
            key={day.id}
            style={styles.dayCard}
            onPress={() =>
              navigation.navigate("WorkoutDayDetails", {
                dayId: day.id,
                dayName: day.name,
              })
            }
          >
            <View style={styles.cardIcon}>
              <Text style={styles.iconText}>📅</Text>
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{day.name}</Text>
              <Text style={styles.cardSubtitle}>
                {day.day_of_week}
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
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
    padding: 22,
    paddingTop: 55,
    paddingBottom: 40,
  },
  subtitle: {
    color: "#d62828",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 7,
  },
  description: {
    color: "#999",
    fontSize: 13,
    marginTop: 8,
    marginBottom: 28,
  },
  dayCard: {
    backgroundColor: "#202020",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: "#292929",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    fontSize: 22,
  },
  cardContent: {
    flex: 1,
    marginLeft: 14,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  cardSubtitle: {
    color: "#999",
    fontSize: 12,
    marginTop: 5,
    textTransform: "capitalize",
  },
  arrow: {
    color: "#d62828",
    fontSize: 28,
  },
  empty: {
    color: "#999",
    marginTop: 15,
  },
  error: {
    color: "#ff6b6b",
    marginTop: 15,
  },
});