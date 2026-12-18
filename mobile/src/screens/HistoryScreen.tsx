import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { ActivityIndicator } from "react-native";
import {
    getWorkoutSessions,
    WorkoutSession,
} from "../services/workoutSessions";

export default function HistoryScreen() {
    const [sessions, setSessions] = useState<WorkoutSession[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadHistory() {
        try {
            setError("");
            const data = await getWorkoutSessions();
            setSessions(data);
        } catch {
            setError("Não foi possível carregar o histórico.");
        } finally {
            setLoading(false);
        }
    }

    useFocusEffect(
        useCallback(() => {
            loadHistory();
        }, [])
    );

    const completedSessions = sessions.filter(
        (session) => session.finished_at !== null
    );

    const groupedSessions = completedSessions.reduce((groups, session) => {
        const date = new Date(session.finished_at!).toLocaleDateString("pt-BR");

        if (!groups[date]) {
            groups[date] = [];
        }

        groups[date].push(session);

        return groups;
    }, {} as Record<string, WorkoutSession[]>);

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Histórico</Text>

            {loading ? (
                <ActivityIndicator color="#d62828" size="large" />
            ) : error ? (
                <Text style={styles.subtitle}>{error}</Text>
            ) : completedSessions.length === 0 ? (
                <Text style={styles.subtitle}>
                    Nenhum treino concluído ainda.
                </Text>
            ) : (
                Object.entries(groupedSessions).map(([date, dateSessions]) => (
                    <View key={date}>
                        <Text style={styles.groupTitle}>{date}</Text>

                        {dateSessions.map((session) => (
                            <View key={session.id} style={styles.card}>
                                <Text style={styles.workoutTitle}>
                                    {session.workout_title}
                                </Text>

                                <Text style={styles.dayName}>
                                    {session.workout_day_name}
                                </Text>

                                <Text style={styles.date}>
                                    {new Date(session.finished_at!).toLocaleTimeString(
                                        "pt-BR",
                                        { hour: "2-digit", minute: "2-digit" }
                                    )}
                                </Text>

                                <Text style={styles.duration}>
                                    Duração: {Math.round(
                                        (new Date(session.finished_at!).getTime() -
                                            new Date(session.started_at).getTime()) / 60000
                                    )} minutos
                                </Text>
                            </View>
                        ))}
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
        marginTop: 50,
        marginBottom: 10,
    },
    subtitle: {
        color: "#aaa",
        fontSize: 15,
    },
    card: {
        backgroundColor: "#202020",
        padding: 16,
        borderRadius: 12,
        marginTop: 15,
    },
    workoutTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
    dayName: {
        color: "#d62828",
        fontSize: 15,
        marginTop: 5,
    },
    date: {
        color: "#aaa",
        fontSize: 13,
        marginTop: 12,
    },
    duration: {
        color: "#fff",
        fontSize: 14,
        marginTop: 5,
    },
    groupTitle: {
        color: "#d62828",
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 20,
        marginBottom: 4,
    },
});