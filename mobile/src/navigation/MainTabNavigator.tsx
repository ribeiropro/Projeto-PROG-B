import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, StyleSheet } from "react-native";
import WorkoutsScreen from "../screens/WorkoutsScreen";
import WorkoutTabNavigator from "./WorkoutTabNavigator";
import HistoryScreen from "../screens/HistoryScreen";

const Tab = createBottomTabNavigator();

function HydrationScreen() {
    return <PlaceholderScreen title="Hidratação" />;
}

function ProfileScreen() {
    return <PlaceholderScreen title="Perfil" />;
}

function PlaceholderScreen({ title }: { title: string }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>Em desenvolvimento</Text>
        </View>
    );
}

export default function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "#d62828",
                tabBarInactiveTintColor: "#888",
                tabBarStyle: {
                    backgroundColor: "#202020",
                    borderTopColor: "#333",
                    height: 65,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
            }}
        >
            <Tab.Screen
                name="Treino"
                component={WorkoutTabNavigator}
            />
            <Tab.Screen
                name="Histórico"
                component={HistoryScreen}
            />
            <Tab.Screen
                name="Hidratação"
                component={HydrationScreen}
            />
            <Tab.Screen
                name="Perfil"
                component={ProfileScreen}
            />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#141414",
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        color: "#fff",
        fontSize: 25,
        fontWeight: "bold",
    },
    subtitle: {
        color: "#aaa",
        marginTop: 10,
    },
});