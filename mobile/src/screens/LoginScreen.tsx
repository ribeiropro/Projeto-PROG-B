import { useState } from "react";
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Image,
} from "react-native";
import { login } from "../services/auth";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigation =
        useNavigation<NativeStackNavigationProp<{ MainTabs: undefined; Register: undefined; }>>();

    async function handleLogin() {
        setError("");

        if (!email.trim() || !password) {
            setError("Preencha o e-mail e a senha.");
            return;
        }

        try {
            setLoading(true);

            await login({
                email: email.trim(),
                password,
            });

            navigation.replace("MainTabs");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Erro ao entrar na conta."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.logoContainer}>
                    <Image
                        source={require("../../assets/orbe-logo.jpeg")}
                        style={styles.logoImage}
                        resizeMode="contain"
                    />

                    <Text style={styles.subtitle1}>
                        ORBE
                    </Text>

                    <Text style={styles.subtitle2}>
                        Organização, Bem-estar, Evolução
                    </Text>

                </View>

                <View style={styles.form}>
                    <Text style={styles.formTitle}>Bem-vindo de volta</Text>
                    <Text style={styles.description}>
                        Entre na sua conta para continuar.
                    </Text>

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
                        placeholder="Sua senha"
                        placeholderTextColor="#777"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleLogin}
                        disabled={loading}
                    >
                        <Text style={styles.buttonText}>
                            {loading ? "Entrando..." : "Entrar"}
                        </Text>
                    </TouchableOpacity>

                    {error ? <Text style={styles.errorText}>{error}</Text> : null}

                    <Text style={styles.registerText}>
                        Ainda não tem uma conta?{" "}
                        <Text
                            style={styles.registerLink}
                            onPress={() => navigation.navigate("Register")}
                        >
                            Cadastre-se
                        </Text>
                    </Text>
                </View>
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
    content: {
        width: "100%",
        maxWidth: 420,
        alignSelf: "center",
    },
    logoContainer: {
        alignItems: "center",
        marginBottom: 45,
    },
    logoImage: {
        width: 150,
        height: 150,
        marginBottom: 12,
    },
    subtitle1: {
        color: "#eaeaea",
        fontSize: 30,
        marginTop: 5,
    },
    subtitle2: {
        color: "#999",
        fontSize: 12,
        marginTop: 5,
    },
    form: {
        backgroundColor: "#202020",
        padding: 24,
        borderRadius: 16,
    },
    formTitle: {
        color: "#fff",
        fontSize: 23,
        fontWeight: "bold",
        marginBottom: 6,
    },
    description: {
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
    registerText: {
        color: "#999",
        textAlign: "center",
        marginTop: 22,
        fontSize: 13,
    },
    registerLink: {
        color: "#d62828",
        fontWeight: "bold",
    },
    errorText: {
        color: "#ff6b6b",
        textAlign: "center",
        marginTop: 12,
    },
});
