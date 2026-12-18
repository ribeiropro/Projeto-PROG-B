import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import WorkoutsScreen from "../screens/WorkoutsScreen";
import WorkoutTabNavigator from "./WorkoutTabNavigator";
import HistoryScreen from "../screens/HistoryScreen";
import HydrationScreen from "../screens/HydrationScreen";
import ProfileScreen from "../screens/ProfileScreen";
import {
    Dumbbell,
    History,
    Droplet,
    UserRound,
} from "lucide-react-native";

const Tab = createBottomTabNavigator();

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
                    height: 90,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
            }}
        >
            <Tab.Screen
                name="Treino"
                component={WorkoutTabNavigator}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Dumbbell color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Histórico"
                component={HistoryScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <History color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Hidratação"
                component={HydrationScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Droplet color={color} size={size} />
                    ),
                }}
            />
            <Tab.Screen
                name="Perfil"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <UserRound color={color} size={size} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}