import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile(){
    return(
        <SafeAreaView className="flex-1 bg-black">
            <View className="flex-1 bg-gray-900">
                <View className="absolute top-0 left-0 right-0">
                    <View className="items-center bg-black p-4">
                        <Text className="text-lg text-white font-bold">[Nombre de usuario]</Text>
                    </View>
                </View>

                {/* Contenido principal gris */}
                <View className="flex-1 pt-16">
                    {/* Aquí va el contenido del perfil */}
                </View>
            </View>
        </SafeAreaView>
    )
}