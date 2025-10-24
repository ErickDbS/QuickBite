import { Ionicons } from "@expo/vector-icons";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RootStackParamList = {
    SettingsPage: undefined;
    Landing: undefined
    // Agrega aquí otras rutas si las tienes
};

type SettingsNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SettingsPage'>;

export default function Settings({navigation}: {navigation: SettingsNavigationProp}){

    return (
        <View className="flex-1"
        style={{
            backgroundColor: "#1d1d1d"
        }}>
            <ScrollView 
                contentContainerStyle={{
                    flexGrow: 1,
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    backgroundColor: "#1d1d1d"
                }}>

                <View style={{
                    width: "100%",
                    paddingTop: 10
                }}>
                    <TouchableOpacity onPress={() => navigation.navigate("SettingsPage")}>
                        <View style={{ 
                                marginBottom: 10,
                                marginLeft: 10,
                                marginTop: 10,
                                width: "100%",
                                }}
                                className="flex-row items-center gap-6">
                                <Ionicons
                                    name="settings-outline"
                                    size={24}
                                    color="white"
                                />
                                <Text className="text-white text-center">Ajustes</Text>
                        </View>
                    </TouchableOpacity>

                    <View style={{ marginLeft: 10, marginBottom: 10, backgroundColor: "white", width: "95%", height: 1}}></View>


                    <TouchableOpacity onPress={() => navigation.reset({index: 0, routes: [{name: "Landing"}]})}>
                        <View style={{ 
                                marginBottom: 10,
                                marginLeft: 10,
                                marginTop: 10,
                                width: "100%",
                                }}
                                className="flex-row items-center gap-6">
                                <Ionicons
                                    name="log-out-outline"
                                    size={24}
                                    color="white"
                                />
                                <Text className="text-white text-center">Cerrar Sesión</Text>
                        </View>
                    </TouchableOpacity>

                    <View style={{ marginLeft: 10, marginBottom: 10, backgroundColor: "white", width: "95%", height: 1}}></View>

                </View>
            </ScrollView>
        </View>
    )
}