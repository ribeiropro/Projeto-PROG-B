import { useCallback, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    ActivityIndicator,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import {
    getHydration,
    createHydration,
    deleteHydration,
    Hydration,
} from "../services/hydration";
import { getCurrentUser } from "../services/users";

function getToday() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export default function HydrationScreen() {
    const [records, setRecords] = useState<Hydration[]>([]);
    const [goal, setGoal] = useState(2500);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const today = getToday();

    const todayRecords = records.filter(
        (record) => String(record.date).slice(0, 10) === today
    );

    const total = todayRecords.reduce(
        (sum, record) => sum + Number(record.amount_ml),
        0
    );

    const progress = Math.min(total / goal, 1);

    const loadData = useCallback(async () => {
        try {
            setError("");

            const [hydrationData, user] = await Promise.all([
                getHydration(),
                getCurrentUser(),
            ]);

            setRecords(hydrationData);

            const userGoal =
                user.hydration_goal_ml ??
                (user.weight_kg ? user.weight_kg * 35 : 2500);

            setGoal(userGoal);
        } catch {
            setError("Não foi possível carregar os dados de hidratação.");
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [loadData])
    );

    async function handleAddWater(amount: number) {
        try {
            setError("");

            const newRecord = await createHydration({
                date: today,
                amount_ml: amount,
            });

            setRecords((previous) => [...previous, newRecord]);
        } catch {
            setError("Não foi possível registrar a água.");
        }
    }

    async function handleDelete(id: number) {
        try {
            await deleteHydration(id);

            setRecords((previous) =>
                previous.filter((record) => record.id !== id)
            );
        } catch {
            setError("Não foi possível excluir o registro.");
        }
    }

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator color="#d62828" size="large" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Hidratação</Text>
            <Text style={styles.subtitle}>
                Acompanhe seu consumo diário de água.
            </Text>

            <View style={styles.progressCard}>
                <Text style={styles.total}>{total} ml</Text>
                <Text style={styles.goal}>
                    de {goal} ml por dia
                </Text>

                <View style={styles.progressBackground}>
                    <View
                        style={[
                            styles.progressFill,
                            { width: `${progress * 100}%` },
                        ]}
                    />
                </View>

                <Text style={styles.percentage}>
                    {Math.round(progress * 100)}% da meta
                </Text>
            </View>

            <Text style={styles.sectionTitle}>Adicionar água</Text>

            <View style={styles.buttonsContainer}>
                {[150, 250, 500].map((amount) => (
                    <TouchableOpacity
                        key={amount}
                        style={styles.addButton}
                        onPress={() => handleAddWater(amount)}
                    >
                        <Text style={styles.addButtonText}>
                            + {amount} ml
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {error ? (
                <Text style={styles.error}>{error}</Text>
            ) : null}

            <Text style={styles.sectionTitle}>Registros de hoje</Text>

            {todayRecords.length === 0 ? (
                <Text style={styles.empty}>
                    Nenhum registro hoje.
                </Text>
            ) : (
                todayRecords.map((record) => (
                    <View key={record.id} style={styles.recordCard}>
                        <Text style={styles.recordText}>
                            {record.amount_ml} ml
                        </Text>

                        <TouchableOpacity
                            onPress={() => handleDelete(record.id)}
                        >
                            <Text style={styles.deleteText}>Excluir</Text>
                        </TouchableOpacity>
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
    center: {
        flex: 1,
        backgroundColor: "#141414",
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        color: "#fff",
        fontSize: 26,
        fontWeight: "bold",
        marginTop: 50,
    },
    subtitle: {
        color: "#999",
        marginTop: 5,
    },
    progressCard: {
        backgroundColor: "#202020",
        padding: 22,
        borderRadius: 14,
        marginTop: 25,
    },
    total: {
        color: "#fff",
        fontSize: 32,
        fontWeight: "bold",
    },
    goal: {
        color: "#aaa",
        marginTop: 5,
    },
    progressBackground: {
        height: 12,
        backgroundColor: "#383838",
        borderRadius: 10,
        marginTop: 22,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#d62828",
        borderRadius: 10,
    },
    percentage: {
        color: "#aaa",
        marginTop: 10,
    },
    sectionTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 28,
        marginBottom: 14,
    },
    buttonsContainer: {
        flexDirection: "row",
        gap: 10,
    },
    addButton: {
        flex: 1,
        backgroundColor: "#d62828",
        padding: 14,
        borderRadius: 9,
        alignItems: "center",
    },
    addButtonText: {
        color: "#fff",
        fontWeight: "bold",
    },
    recordCard: {
        backgroundColor: "#202020",
        padding: 16,
        borderRadius: 10,
        marginBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    recordText: {
        color: "#fff",
        fontSize: 15,
    },
    deleteText: {
        color: "#d62828",
        fontWeight: "bold",
    },
    empty: {
        color: "#999",
    },
    error: {
        color: "#ff6b6b",
        marginTop: 15,
    },
});