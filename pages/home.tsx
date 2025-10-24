import { View, Text, TouchableWithoutFeedback, Animated, Dimensions } from "react-native";
import FYP from "../components/fyp";
import { Ionicons } from "@expo/vector-icons";
import CommentsComponents from "../components/commentsComponent";
import { useRef, useState } from "react"

const { height } = Dimensions.get("window")

export default function Home({ navigation }: any){

    const [visible, setVisible] = useState(false)
    const translateY = useRef(new Animated.Value(height)).current;
    const  [like, setLike] = useState(true)
    const scale = useRef(new Animated.Value(1)).current;


    const openModal = () => {
        setVisible(true);
        Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
        }).start();
    };

    const closeModal = () => {
        Animated.timing(translateY, {
        toValue: height,
        duration: 300,
        useNativeDriver: true,
        }).start(() => setVisible(false));
    };

    const handleLike = () => {
        if(!like){
            setLike(true)
            Animated.timing(scale, {
                toValue: 0.9,
                duration: 100,
                useNativeDriver: true,
            }).start(() => {
                Animated.timing(scale, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
                }).start();
            });
        } else {
            setLike(false)
            Animated.sequence([
                Animated.spring(scale, {
                toValue: 1.2,
                friction: 6,
                useNativeDriver: true,
                }),
                Animated.spring(scale, {
                toValue: 1,
                friction: 6,
                useNativeDriver: true,
                }),
            ]).start();
        }
    }


    return(
        <View className="flex-1">
            <View className="flex-1 bg-gray-900">
                <FYP/>

                <View className="absolute top-16 left-0 right-0 z-10">
                    <View className="flex-row justify-center gap-20">
                        <Text className="text-lg text-white font-bold">Siguiendo</Text>
                        <Text className="text-lg text-white font-bold">Para ti</Text>
                    </View>
                </View>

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
                        <TouchableWithoutFeedback onPress={handleLike}>
                            <Animated.View
                                style={{transform: [{scale}] }}>
                                {like ? (
                                    <Ionicons 
                                        name="heart-outline"
                                        size={34}
                                        color="white"
                                    />
                                ) : (
                                    <Ionicons
                                        name="heart"
                                        size={34}
                                        color="red"
                                    />
                                )}
                            </Animated.View>

                        </TouchableWithoutFeedback>

                        <Text className="text-white text-xs">123K</Text>
                    </View>
                    <View className="items-center">
                        <TouchableWithoutFeedback onPress={openModal}>
                            <Ionicons
                                name="chatbubble-outline"
                                size={34}
                                color="white"
                            />
                        </TouchableWithoutFeedback>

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

            {visible && (
                <View className="absolute inset-0">
                    <TouchableWithoutFeedback onPress={closeModal}>
                    <View className="flex-1 bg-black/50" />
                    </TouchableWithoutFeedback>

                    <Animated.View
                        style={{
                            transform: [{ translateY }],
                            position: "absolute",
                            left: 0,
                            right: 0,
                            height: "70%",
                            bottom: 0,
                            backgroundColor: "black",
                            borderTopLeftRadius: 20,
                            borderTopRightRadius: 20,
                            overflow: "hidden",
                        }}
                    >
                    <CommentsComponents />
                    </Animated.View>
                </View>
            )}

            
        </View>
    )
}