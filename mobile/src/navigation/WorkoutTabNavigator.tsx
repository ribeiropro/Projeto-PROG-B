import { createNativeStackNavigator } from "@react-navigation/native-stack";
import WorkoutsScreen from "../screens/WorkoutsScreen";
import WorkoutDaysScreen from "../screens/WorkoutDaysScreen";
import WorkoutDayDetailsScreen from "../screens/WorkoutDayDetailsScreen";
import WorkoutExecutionScreen from "../screens/WorkoutExecutionScreen";

const Stack = createNativeStackNavigator();

export default function WorkoutTabNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: "#141414" },
            }}
        >
            <Stack.Screen name="Workouts" component={WorkoutsScreen} />
            <Stack.Screen name="WorkoutDays" component={WorkoutDaysScreen} />
            <Stack.Screen
                name="WorkoutDayDetails"
                component={WorkoutDayDetailsScreen}
            />
            <Stack.Screen
                name="WorkoutExecution"
                component={WorkoutExecutionScreen}
            />
        </Stack.Navigator>
    );
}