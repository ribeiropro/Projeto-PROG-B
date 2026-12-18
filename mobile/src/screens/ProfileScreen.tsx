import { useEffect, useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Image,
} from "react-native";
import {
    getCurrentUser,
    updateProfile,
    updateHydrationGoal,
    updateProfilePhoto,
    CurrentUser,
} from "../services/users";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_URL } from "../services/api";
import * as FileSystem from "expo-file-system/legacy";
import { Alert } from "react-native";
import { useNavigation, CommonActions } from "@react-navigation/native";
import { logout } from "../services/auth";

export default function ProfileScreen() {
    const [user, setUser] = useState<CurrentUser | null>(null);
    const [name, setName] = useState("");
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [goal, setGoal] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);
    const [photoUri, setPhotoUri] = useState<string | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const navigation = useNavigation();

    function handleLogout() {
        Alert.alert(
            "Sair da conta",
            "Tem certeza de que deseja desconectar?",
            [
                {
                    text: "Cancelar",
                    style: "cancel",
                },
                {
                    text: "Sair",
                    style: "destructive",
                    onPress: async () => {
                        await logout();

                        navigation.getParent()?.dispatch(
                            CommonActions.reset({
                                index: 0,
                                routes: [{ name: "Login" }],
                            })
                        );
                    },
                },
            ]
        );
    }

    useEffect(() => {
        async function loadProfile() {
            try {
                const data = await getCurrentUser();
                setUser(data);
                setName(data.name);
                setWeight(String(data.weight_kg));
                setHeight(String(data.height_cm));
                setGoal(String(data.hydration_goal_ml ?? data.weight_kg * 35));
                const savedToken = await AsyncStorage.getItem("token");
                setToken(savedToken);
                if (savedToken) {
                    try {
                        const destination = `${FileSystem.cacheDirectory}profile-${Date.now()}.jpg`;

                        const result = await FileSystem.downloadAsync(
                            `${API_URL}/api/users/profile/photo`,
                            destination,
                            {
                                headers: {
                                    Authorization: `Bearer ${savedToken}`,
                                },
                            }
                        );

                        if (result.status === 200) {
                            setPhotoUri(result.uri);
                        }
                    } catch (error) {
                        console.log("Não foi possível carregar a foto:", error);
                    }
                }
            } catch {
                setError(true);
                setMessage("Não foi possível carregar o perfil.");
            } finally {
                setLoading(false);
            }
        }

        loadProfile();
    }, []);

    async function handleChoosePhoto() {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            setError(true);
            setMessage("Permissão para acessar a galeria negada.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (result.canceled) return;

        const uri = result.assets[0].uri;

        try {
            await updateProfilePhoto(uri);
            setPhotoUri(uri);
            setError(false);
            setMessage("Foto de perfil atualizada!");
        } catch (err) {
            setError(true);
            setMessage(
                err instanceof Error
                    ? err.message
                    : "Não foi possível atualizar a foto."
            );
        }
    }

    async function handleSave() {
        const weightNumber = Number(weight.replace(",", "."));
        const heightNumber = Number(height);
        const goalNumber = Number(goal);

        if (
            !name.trim() ||
            !Number.isFinite(weightNumber) ||
            !Number.isFinite(heightNumber) ||
            !Number.isFinite(goalNumber) ||
            weightNumber <= 0 ||
            heightNumber <= 0 ||
            goalNumber <= 0
        ) {
            setError(true);
            setMessage("Preencha todos os campos com valores válidos.");
            return;
        }

        setSaving(true);
        setMessage("");

        try {
            await updateProfile({
                name: name.trim(),
                weight_kg: weightNumber,
                height_cm: heightNumber,
            });

            await updateHydrationGoal(goalNumber);

            setUser((previous) =>
                previous
                    ? {
                        ...previous,
                        name: name.trim(),
                        weight_kg: weightNumber,
                        height_cm: heightNumber,
                        hydration_goal_ml: goalNumber,
                    }
                    : previous
            );

            setError(false);
            setMessage("Perfil atualizado com sucesso!");
        } catch (err) {
            setError(true);
            setMessage(
                err instanceof Error
                    ? err.message
                    : "Não foi possível salvar as alterações."
            );
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#d62828" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Meu perfil</Text>
            <TouchableOpacity
                style={styles.photoContainer}
                onPress={handleChoosePhoto}
            >
                {photoUri ? (
                    <Image source={{ uri: photoUri }} style={styles.photo} />
                ) : (
                    <View style={styles.photoPlaceholder}>
                        <Text style={styles.photoText}>Adicionar foto</Text>
                    </View>
                )}
            </TouchableOpacity>

            <Text style={styles.label}>Nome</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Seu nome"
                placeholderTextColor="#888"
            />

            <Text style={styles.label}>Peso (kg)</Text>
            <TextInput
                style={styles.input}
                value={weight}
                onChangeText={setWeight}
                keyboardType="decimal-pad"
                placeholder="Peso"
                placeholderTextColor="#888"
            />

            <Text style={styles.label}>Altura (cm)</Text>
            <TextInput
                style={styles.input}
                value={height}
                onChangeText={setHeight}
                keyboardType="numeric"
                placeholder="Altura"
                placeholderTextColor="#888"
            />

            <Text style={styles.label}>Meta diária de água (ml)</Text>
            <TextInput
                style={styles.input}
                value={goal}
                onChangeText={setGoal}
                keyboardType="numeric"
                placeholder="Meta de hidratação"
                placeholderTextColor="#888"
            />

            {message ? (
                <Text style={[styles.message, error && styles.error]}>
                    {message}
                </Text>
            ) : null}

            <TouchableOpacity
                style={styles.button}
                onPress={handleSave}
                disabled={saving}
            >
                {saving ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Salvar alterações</Text>
                )}
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
            >
                <Text style={styles.logoutButtonText}>
                    Sair da conta
                </Text>
            </TouchableOpacity>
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
    title: {
        color: "#fff",
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 28,
    },
    label: {
        color: "#ddd",
        fontSize: 14,
        marginBottom: 7,
        marginTop: 14,
    },
    input: {
        backgroundColor: "#242424",
        borderWidth: 1,
        borderColor: "#444",
        borderRadius: 8,
        padding: 13,
        color: "#fff",
        fontSize: 16,
    },
    button: {
        backgroundColor: "#d62828",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 28,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    message: {
        color: "#4caf50",
        marginTop: 16,
        textAlign: "center",
    },
    error: {
        color: "#ff5555",
    },
    photoContainer: {
        alignSelf: "center",
        marginBottom: 20,
    },
    photo: {
        width: 110,
        height: 110,
        borderRadius: 55,
        borderWidth: 2,
        borderColor: "#d62828",
    },
    photoPlaceholder: {
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: "#242424",
        borderWidth: 2,
        borderColor: "#d62828",
        justifyContent: "center",
        alignItems: "center",
    },
    photoText: {
        color: "#fff",
        fontSize: 12,
        textAlign: "center",
    },
    logoutButton: {
        borderWidth: 1,
        borderColor: "#d62828",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 16,
    },

    logoutButtonText: {
        color: "#d62828",
        fontSize: 16,
        fontWeight: "bold",
    },
});
