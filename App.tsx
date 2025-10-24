import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import "./global.css";
import Landing from "./pages/landing";
import BottomTap from "./navigation/bottomTap";
import UserProfile from "./pages/userProfile";
import Settings from "./components/settings";
import SettingsPage from "./pages/settings";
import VideoGrid from "./components/videoGrid";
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
                    name="BottomTap"
                    options={{ headerShown: false }}
                    component={BottomTap}
                />

                <Stack.Screen 
                    name="UserProfile"
                    options={{ headerShown: false}}
                    component={UserProfile}
                />
                <Stack.Screen
                    name="SettingsPage"
                    options={{headerShown: false}}
                    component={SettingsPage}
                />
                <Stack.Screen
                    name="VideoGrid"
                    options={{headerShown: false}}
                    component={VideoGrid}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
