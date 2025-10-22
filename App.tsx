import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import "./global.css";
import Landing from "./pages/landing";
import BottomTap from "./navigation/bottomTap";
import UserProfile from "./pages/userProfile";
import CommentsComponent from "./components/commentsComponent";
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
                    name="Comments"
                    options={{ headerShown: false}}
                    component={CommentsComponent}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
