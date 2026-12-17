import { useEffect, useState } from "react";
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
} from "react-native";
import { getWorkouts, Workout } from "../services/workouts";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export default function WorkoutsScreen() {
    const navigation =
        useNavigation<
            NativeStackNavigationProp<{
                WorkoutDays: {
                    workoutId: number;
                    workoutTitle: string;
                };
            }>
        >();
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        async function loadWorkouts() {
            try {
                const data = await getWorkouts();
                setWorkouts(data);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Erro ao carregar treinos."
                );
            } finally {
                setLoading(false);
            }
        }

        loadWorkouts();
    }, []);

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.subtitle}>SUA ROTINA</Text>
                <Text style={styles.title}>Meus treinos</Text>
                <Text style={styles.description}>
                    Escolha uma ficha para consultar seus exercícios.
                </Text>
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#d62828" />
            ) : error ? (
                <Text style={styles.error}>{error}</Text>
            ) : workouts.length === 0 ? (
                <View style={styles.emptyCard}>
                    <Text style={styles.emptyTitle}>Nenhum treino encontrado</Text>
                    <Text style={styles.emptyDescription}>
                        Crie suas fichas pela versão web do ORBE.
                    </Text>
                </View>
            ) : (
                workouts.map((workout) => (
                    <TouchableOpacity
                        key={workout.id}
                        style={styles.workoutCard}
                        onPress={() =>
                            navigation.navigate("WorkoutDays", {
                                workoutId: workout.id,
                                workoutTitle: workout.title,
                            })
                        }
                    >
                        <View style={styles.cardIcon}>
                            <Text style={styles.iconText}>🏋️</Text>
                        </View>

                        <View style={styles.cardContent}>
                            <Text style={styles.cardTitle}>{workout.title}</Text>
                            <Text style={styles.cardStatus}>
                                {workout.is_active ? "Treino ativo" : "Treino inativo"}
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
        padding: 22,
    },
    header: {
        marginTop: 35,
        marginBottom: 28,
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
    },
    workoutCard: {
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
        fontSize: 23,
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
    cardStatus: {
        color: "#999",
        fontSize: 12,
        marginTop: 5,
    },
    arrow: {
        color: "#d62828",
        fontSize: 28,
    },
    emptyCard: {
        backgroundColor: "#202020",
        borderRadius: 12,
        padding: 22,
        alignItems: "center",
    },
    emptyTitle: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },
    emptyDescription: {
        color: "#999",
        textAlign: "center",
        marginTop: 8,
        fontSize: 13,
    },
    error: {
        color: "#ff6b6b",
        textAlign: "center",
        marginTop: 20,
    },
});
