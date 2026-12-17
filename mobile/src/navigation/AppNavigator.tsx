import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import LoginScreen from "../screens/LoginScreen";
import MainTabNavigator from "./MainTabNavigator";
import WorkoutDaysScreen from "../screens/WorkoutDaysScreen";
import WorkoutDayDetailsScreen from "../screens/WorkoutDayDetailsScreen";
import WorkoutExecutionScreen from "../screens/WorkoutExecutionScreen";
import { WorkoutSessionProvider } from "../contexts/WorkoutSessionContext";
import RegisterScreen from "../screens/RegisterScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <WorkoutSessionProvider>
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Login" screenOptions={{headerShown: false, contentStyle: { backgroundColor: "#141414" },
                    }}
                >
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                    <Stack.Screen name="MainTabs" component={MainTabNavigator} />
                    <Stack.Screen name="WorkoutDays" component={WorkoutDaysScreen} />
                    <Stack.Screen name="WorkoutDayDetails" component={WorkoutDayDetailsScreen} />
                    <Stack.Screen name="WorkoutExecution" component={WorkoutExecutionScreen} />
                </Stack.Navigator>
            </NavigationContainer>
        </WorkoutSessionProvider>
    );
}