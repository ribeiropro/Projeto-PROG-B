import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";
import { getCurrentUser, CurrentUser } from "../services/users";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export default function HomeScreen() {
    const navigation =
        useNavigation<NativeStackNavigationProp<{ Workouts: undefined }>>();
    const [user, setUser] = useState<CurrentUser | null>(null);

    useEffect(() => {
        async function loadUser() {
            try {
                const data = await getCurrentUser();
                setUser(data);
            } catch (error) {
                console.log("Erro ao carregar usuário:", error);
            }
        }

        loadUser();
    }, []);
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>
                        {user ? `OLÁ, ${user.name.toUpperCase()}` : "BEM-VINDO AO"}
                    </Text>
                    <Text style={styles.logo}>ORBE</Text>
                    <Text style={styles.subtitle}>
                        Organização, Bem-estar, Evolução
                    </Text>
                </View>

                <View style={styles.profileIcon}>
                    <Text style={styles.profileLetter}>
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                    </Text>
                </View>
            </View>

            <View style={styles.welcomeCard}>
                <Text style={styles.welcomeTitle}>Vamos treinar?</Text>
                <Text style={styles.welcomeDescription}>
                    Sua evolução começa com um treino de cada vez.
                </Text>
            </View>

            <Text style={styles.sectionTitle}>SEU ESPAÇO</Text>

            <TouchableOpacity
                style={styles.menuCard}
                onPress={() => navigation.navigate("Workouts")}
            >
                <View style={styles.cardIcon}>
                    <Text style={styles.iconText}>🏋️</Text>
                </View>
                <View style={styles.cardContent}>
                    <Text style={styles.cardTitle}>Meus treinos</Text>
                    <Text style={styles.cardDescription}>
                        Consulte suas fichas de treinamento.
                    </Text>
                </View>
                <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.menuCard}>
                <View style={styles.cardIcon}>
                    <Text style={styles.iconText}>📊</Text>
                </View>
                <View style={styles.cardContent}>
                    <Text style={styles.cardTitle}>Histórico</Text>
                    <Text style={styles.cardDescription}>
                        Acompanhe suas sessões anteriores.
                    </Text>
                </View>
                <Text style={styles.arrow}>›</Text>
            </View>

            <View style={styles.menuCard}>
                <View style={styles.cardIcon}>
                    <Text style={styles.iconText}>💧</Text>
                </View>
                <View style={styles.cardContent}>
                    <Text style={styles.cardTitle}>Hidratação</Text>
                    <Text style={styles.cardDescription}>
                        Acompanhe seu consumo de água.
                    </Text>
                </View>
                <Text style={styles.arrow}>›</Text>
            </View>

            <Text style={styles.footer}>
                ORBE • Sua evolução em movimento
            </Text>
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
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 35,
        marginBottom: 30,
    },
    greeting: {
        color: "#999",
        fontSize: 11,
        fontWeight: "bold",
        letterSpacing: 2,
    },
    logo: {
        color: "#fff",
        fontSize: 32,
        fontWeight: "bold",
        letterSpacing: 4,
        marginTop: 4,
    },
    subtitle: {
        color: "#999",
        fontSize: 11,
        marginTop: 4,
    },
    profileIcon: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: "#d62828",
        alignItems: "center",
        justifyContent: "center",
    },
    profileLetter: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "bold",
    },
    welcomeCard: {
        backgroundColor: "#d62828",
        borderRadius: 16,
        padding: 22,
        marginBottom: 32,
    },
    welcomeTitle: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 8,
    },
    welcomeDescription: {
        color: "#fff",
        fontSize: 13,
        lineHeight: 20,
    },
    sectionTitle: {
        color: "#999",
        fontSize: 12,
        fontWeight: "bold",
        letterSpacing: 1.5,
        marginBottom: 15,
    },
    menuCard: {
        backgroundColor: "#202020",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
    },
    cardIcon: {
        width: 46,
        height: 46,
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
        fontSize: 15,
        fontWeight: "bold",
        marginBottom: 5,
    },
    cardDescription: {
        color: "#999",
        fontSize: 12,
    },
    arrow: {
        color: "#d62828",
        fontSize: 28,
    },
    footer: {
        color: "#666",
        fontSize: 11,
        textAlign: "center",
        marginTop: 25,
        marginBottom: 30,
    },
});
