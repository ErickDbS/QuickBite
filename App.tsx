import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import FYP from "./pages/fyp";
import "./global.css";
import Landing from "./pages/landing";
import Home from "./pages/home";
const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen
                    name="Landing"
                    options={{ headerShown: false }}
                    component={Landing}
                />
                <Stack.Screen
                    name="Login"
                    options={{ headerShown: false }}
                    component={Login}
                />
                <Stack.Screen
                    name="Register"
                    options={{ headerShown: false }}
                    component={Register}
                />
                <Stack.Screen
                    name="Home"
                    options={{ headerShown: false }}
                    component={Home}
                />
                <Stack.Screen
                    name="FYP"
                    options={{ headerShown: false }}
                    component={FYP}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
