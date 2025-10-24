import { 
  Text, 
  View, 
  ScrollView, 
  TouchableWithoutFeedback, 
  Image, 
  TextInput, 
  TouchableOpacity, 
  Keyboard,
  Animated,
  Platform 
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRef, useState, useEffect } from "react";

const icon = require("../assets/profile-example.png");

export default function CommentsComponents() {
  const comments = [
    { id: 0, name: "Mirsa", comment: "Se me olvido el carro en el centro plebles voy por el, nos vemos mañana" },
    { id: 1, name: "Edgar", comment: "Salud" },
    { id: 2, name: "Mike", comment: "*No llega*" },
    { id: 3, name: "Temu", comment: "Que rollo plebles *Deja 5 proyectos a 2 dias de acabar el semestre*" },
    { id: 4, name: "Edgar", comment: "*Vuleve a dejar la puerta abierta del carro*" },
    { id: 5, name: "El de mineria de datos", comment: "*Se aguita por que nadie lleva su materia" },
    { id: 6, name: "Elizabeth", comment: "Este proyecto esta bien perro, ya tienen 10 plebes ya no vengan si quieren" },
  ];

  const inputRef = useRef<TextInput>(null);
  const [keyboardHeight] = useState(new Animated.Value(0));

  const openEmojiKeyboard = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    const showSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      (event) => {
        Animated.timing(keyboardHeight, {
          toValue: event.endCoordinates.height,
          duration: Platform.OS === "ios" ? event.duration : 100,
          useNativeDriver: false,
        }).start();
      }
    );

    const hideSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => {
        Animated.timing(keyboardHeight, {
          toValue: 0,
          duration: Platform.OS === "ios" ? 200 : 100,
          useNativeDriver: false,
        }).start();
      }
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "black" }}>
      {/* Scroll con los comentarios */}
      <ScrollView
        style={{ flex: 1, marginBottom: 60, paddingTop: 15}} // deja espacio para el input flotante
        showsVerticalScrollIndicator={false}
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
              <Text className="text-white">{item.comment}</Text>
              <View className="flex-row">
                <Text style={{ marginTop: 10, marginRight: 10, color: "gray" }}>1 d</Text>
                <TouchableWithoutFeedback>
                  <Text style={{ marginTop: 10, color: "gray" }}>Responder</Text>
                </TouchableWithoutFeedback>
                <View
                  style={{
                    flexDirection: "row",
                    flex: 1,
                    justifyContent: "flex-end",
                    gap: 40,
                  }}
                >
                  <TouchableWithoutFeedback>
                    <Ionicons name="heart-outline" size={20} color="white" style={{ marginTop: 6 }} />
                  </TouchableWithoutFeedback>
                  <TouchableWithoutFeedback>
                    <Ionicons
                      name="thumbs-down-outline"
                      size={20}
                      color="white"
                      style={{ marginTop: 6 }}
                    />
                  </TouchableWithoutFeedback>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Input flotante */}
      <Animated.View
        style={{
          position: "absolute",
          bottom: keyboardHeight, // se mueve con el teclado
          left: 0,
          right: 0,
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "black",
          paddingHorizontal: 10,
          paddingVertical: 8,
          zIndex: 10
          
        }}
      >
        <Image
          style={{
            width: 40,
            height: 40,
            borderRadius: 50,
            marginRight: 10,
          }}
          source={icon}
        />

        <View style={{ flex: 1, position: "relative" }}>
          <TextInput
            style={{
              color: "white",
              backgroundColor: "#1d1d1d",
              borderRadius: 50,
              width: "100%",
              height: "100%",
              paddingLeft: 10
            }}
            placeholder="Escribe un comentario"
            placeholderTextColor={"gray"}
          />

          <TouchableOpacity
            onPress={openEmojiKeyboard}
            style={{
              position: "absolute",
              right: 10,
              top: 10,
            }}
          >
            <Ionicons name="happy-outline" size={22} color="white" />
          </TouchableOpacity>

          <TextInput ref={inputRef} style={{ height: 0, width: 0 }} />
        </View>
      </Animated.View>
    </View>
  );
}
