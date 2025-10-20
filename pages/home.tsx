import { View, Text, TouchableWithoutFeedback } from "react-native";
import FYP from "./fyp";
import { Ionicons } from "@expo/vector-icons";

export default function Home({ navigation }: any){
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
                        <TouchableWithoutFeedback onPress={() => navigation.navigate("UserProfile")}>
                            <Ionicons 
                                name="person-circle-outline"
                                size={34}
                                color="white"
                            />
                        </TouchableWithoutFeedback>
                        <Text className="text-white text-xs">Perfil</Text>
                    </View>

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
        </View>
    )
}