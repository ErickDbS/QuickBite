import { useEffect, useRef, useState } from "react";
import { View, FlatList, Dimensions, TouchableWithoutFeedback, Animated } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";


const { height } = Dimensions.get("window");

export default function FYP() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const videoRefs = useRef<(Video | null)[]>([])
    const [isPlaying, setIsPlaying] = useState(true)
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const isFocuse = useIsFocused()


      const data = [
    { id: "1", source: require("../assets/video 1.mp4") },
    { id: "2", source: require("../assets/video 2.mp4") },
    { id: "3", source: require("../assets/video 3.mp4") },
    { id: "4", source: require("../assets/video 4.mp4") }
  ];

  useEffect(() => {
    if (!isFocuse){
      videoRefs.current.forEach((video) => video?.pauseAsync())
    } else if (isPlaying){
      videoRefs.current[currentIndex]?.playAsync()
    }
  }, [isFocuse])

  const onViewableItemsChanged = useRef(async ({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
        const newIndex = viewableItems[0].index
        setCurrentIndex(newIndex)
        setIsPlaying(true)

        videoRefs.current.forEach(async (ref) => {
            if (ref) {
                await ref.pauseAsync()
                await ref.setPositionAsync(0)
            }
        })

        const currentVideo = videoRefs.current[newIndex]
        if (currentVideo) {
            await currentVideo.playAsync()
        }
    }
  })

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 80,
    minimumViewTime: 300,
  }

  const showIcon = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        delay: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };


  const handlePlayPause = async (index: number) => {
    const currentVideo = videoRefs.current[index]
    if (!currentVideo) return

    if (isPlaying) {
        await currentVideo.pauseAsync()
        setIsPlaying(false)
    } else {
        showIcon()
        await currentVideo.playAsync()
        setIsPlaying(true)
    }
  }

  return (
    <FlatList
      data={data}
      renderItem={({ item, index }) => (
        <TouchableWithoutFeedback onPress={() => handlePlayPause(index)}>
            <View style={{ height, width: "100%" }}>
            <Video
                ref={(ref) => { if (ref) videoRefs.current[index] = ref}}
                source={item.source}
                style={{ flex: 1 }}
                resizeMode={ResizeMode.COVER}
                isLooping
                shouldPlay={index === currentIndex && isPlaying}
            />

            {index === currentIndex && !isPlaying && (
              <View
                style={{
                  position: "absolute",
                  top: "45%",
                  left: "45%",
                }}
              >
                <Ionicons
                  name="play"
                  size={64}
                  color="white"
                />
              </View>
            )}
            </View>
        </TouchableWithoutFeedback>
      )}
      keyExtractor={(item) => item.id}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      decelerationRate="fast"
      snapToInterval={height}
      snapToAlignment="start"
      onViewableItemsChanged={onViewableItemsChanged.current}
      viewabilityConfig={viewabilityConfig}
    />
  );
}

