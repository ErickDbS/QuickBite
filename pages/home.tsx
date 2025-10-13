import { View, Text } from "react-native";
import FYP from "./fyp";
import { Ionicons } from "@expo/vector-icons";

export default function Home(){
    return(
        <View className="flex-1">
            {/* Contenido principal - feed, videos, etc */}
            <View className="flex-1 bg-gray-900">
                <FYP/>

                {/* Botones superiores */}
                <View className="absolute top-16 left-0 right-0 z-10">
                    <View className="flex-row justify-center gap-20">
                        <Text className="text-lg text-white font-bold">Siguiendo</Text>
                        <Text className="text-lg text-white font-bold">Para ti</Text>
                    </View>
                </View>

                {/* Botones laterales */}
                <View className="absolute right-4 bottom-24 gap-6 pb-20">
                    <View className="items-center">
                        <Ionicons 
                            name="heart-outline"
                            size={34}
                            color="white"
                        />
                        <Text className="text-white text-xs">123K</Text>
                    </View>
                    <View className="items-center">
                        <Ionicons
                            name="chatbubble-outline"
                            size={34}
                            color="white"
                        />
                        <Text className="text-white text-xs">456</Text>
                    </View>
                    <View className="items-center">
                        <Ionicons
                            name="share-social-outline"
                            size={34}
                            color="white"
                        />
                        <Text className="text-white text-xs">Compartir</Text>
                    </View>
                </View>
            </View>

            {/* Menú inferior fijo */}
            <View className="bg-black pb-8 pt-4">
                <View className="flex-row justify-around items-center px-4">
                    <View className="flex-col items-center">
                        <Ionicons
                            name="home-outline"
                            size={24}
                            color="white"
                        />
                        <Text className="text-white text-xs">Inicio</Text>
                    </View>

                    <Ionicons
                        name="add-circle-outline"
                        size={34}
                        color="white"
                    />

                    <View className="flex-col items-center">
                        <Ionicons
                            name="person-outline"
                            size={24}
                            color="white"
                        />
                        <Text className="text-xs text-white">Perfil</Text>
                    </View>

                </View>
            </View>
        </View>
    )
}