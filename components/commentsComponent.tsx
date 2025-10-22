import { Text, View, ScrollView, TouchableWithoutFeedback } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CommentsComponents(){
    const comments = [
        {
            id: 0,
            name: "erick",
            comment: "yo soy joto yo soy joto"
        },
        {
            id: 1,
            name: "erick",
            comment: "yo soy joto yo soy joto"
        },
        {
            id: 2,
            name: "erick",
            comment: "yo soy joto yo soy joto"
        },
        {
            id: 3,
            name: "erick",
            comment: "yo soy joto yo soy joto"
        },
        {
            id: 4,
            name: "erick",
            comment: "yo soy joto yo soy joto"
        },
        {
            id: 5,
            name: "erick",
            comment: "yo soy joto yo soy joto"
        },
        {
            id: 6,
            name: "erick",
            comment: "yo soy joto yo soy joto"
        },
        {
            id: 7,
            name: "erick",
            comment: "yo soy joto yo soy joto"
        },
    ]
    return (
        <>
            <View className="flex-1 bg-black">
                <ScrollView
                    className="flex-1"
                    contentContainerStyle={{
                        flexGrow: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingHorizontal: 16,
                        paddingVertical: 32
                    }}
                >
                    {comments.map((item) => (
                        <View className="flex-row items-start w-full max-w-md mb-4" key={item.id}>
                            <Ionicons
                                name="person-circle-outline"
                                size={44}
                                color="white"
                                style={{ marginRight: 5 }}
                            />
                            <View className="flex-1">
                                <Text className="text-lg text-green-400">{item.name}</Text>
                                <Text className="text-white">
                                    {item.comment}
                                </Text>
                                <View className="flex-row">
                                    <Text style={{ 
                                        marginTop: 10,
                                        marginRight: 10,
                                        color: "gray" 
                                        }}>1 d</Text>
                                    <TouchableWithoutFeedback>
                                    <Text style={{ 
                                        marginTop: 10, 
                                        color: "gray"
                                        }}>Responder</Text> 
                                    </TouchableWithoutFeedback> 
                                    <View style={{
                                        flexDirection: "row",
                                        flex: 1, 
                                        justifyContent: "flex-end",
                                        gap: 40
                                    }}>
                                        <TouchableWithoutFeedback>
                                            <Ionicons
                                                name="heart-outline"
                                                size={20}
                                                color="white"
                                                style={{
                                                    marginTop: 6,
                                                }}
                                            />
                                        </TouchableWithoutFeedback>
                                        <TouchableWithoutFeedback>
                                            <Ionicons
                                                name="thumbs-down-outline"
                                                size={20}
                                                color="white"
                                                style={{
                                                    marginTop: 6,
                                                }}
                                            />
                                        </TouchableWithoutFeedback>
                                    </View>
                                </View>
                            </View>
                        </View>
                    ))}

                </ScrollView>
            </View>
        </>
    )
}