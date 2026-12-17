import { useState } from "react";
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
} from "react-native";
import { register } from "../services/auth";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export default function RegisterScreen() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigation =
        useNavigation<
            NativeStackNavigationProp<{
                Login: undefined;
            }>
        >();

    async function handleRegister() {
        setError("");

        if (!name.trim() || !email.trim() || !password || !weight || !height) {
            setError("Preencha todos os campos.");
            return;
        }

        const weightNumber = Number(weight.replace(",", "."));
        const heightNumber = Number(height);

        if (
            !Number.isFinite(weightNumber) ||
            !Number.isFinite(heightNumber) ||
            weightNumber <= 0 ||
            heightNumber <= 0
        ) {
            setError("Informe peso e altura válidos.");
            return;
        }

        try {
            setLoading(true);

            await register({
                name: name.trim(),
                email: email.trim(),
                password,
                weight_kg: weightNumber,
                height_cm: heightNumber,
            });

            navigation.replace("Login");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Erro ao criar conta."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.form}>
                <Text style={styles.title}>Criar conta</Text>
                <Text style={styles.subtitle}>
                    Preencha seus dados para começar.
                </Text>

                <Text style={styles.label}>Nome</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Seu nome"
                    placeholderTextColor="#777"
                    value={name}
                    onChangeText={setName}
                />

                <Text style={styles.label}>E-mail</Text>
                <TextInput
                    style={styles.input}
                    placeholder="seu@email.com"
                    placeholderTextColor="#777"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />

                <Text style={styles.label}>Senha</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Crie uma senha"
                    placeholderTextColor="#777"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <Text style={styles.label}>Peso (kg)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex.: 70"
                    placeholderTextColor="#777"
                    keyboardType="decimal-pad"
                    value={weight}
                    onChangeText={setWeight}
                />

                <Text style={styles.label}>Altura (cm)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex.: 183"
                    placeholderTextColor="#777"
                    keyboardType="number-pad"
                    value={height}
                    onChangeText={setHeight}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleRegister}
                    disabled={loading}
                >
                    <Text style={styles.buttonText}>
                        {loading ? "Criando conta..." : "Criar conta"}
                    </Text>
                </TouchableOpacity>

                {error ? <Text style={styles.errorText}>{error}</Text> : null}

                <TouchableOpacity
                    style={styles.loginContainer}
                    onPress={() => navigation.replace("Login")}
                >
                    <Text style={styles.loginDescription}>
                        Já tem uma conta?{" "}
                        <Text style={styles.loginLink}>Entrar</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#141414",
        justifyContent: "center",
        padding: 24,
    },
    form: {
        backgroundColor: "#202020",
        padding: 24,
        borderRadius: 16,
    },
    title: {
        color: "#fff",
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 6,
    },
    subtitle: {
        color: "#999",
        marginBottom: 25,
    },
    label: {
        color: "#ddd",
        marginBottom: 8,
        fontWeight: "600",
    },
    input: {
        backgroundColor: "#292929",
        borderWidth: 1,
        borderColor: "#383838",
        borderRadius: 8,
        padding: 14,
        color: "#fff",
        marginBottom: 18,
    },
    button: {
        backgroundColor: "#d62828",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 5,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    errorText: {
        color: "#ff6b6b",
        textAlign: "center",
        marginTop: 12,
    },
    loginContainer: {
        marginTop: 22,
    },
    loginDescription: {
        color: "#999",
        textAlign: "center",
        fontSize: 13,
    },
    loginLink: {
        color: "#d62828",
        fontWeight: "bold",
    },
});