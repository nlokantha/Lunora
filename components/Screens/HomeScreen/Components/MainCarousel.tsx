import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { useSharedValue } from "react-native-reanimated";
import Carousel from "react-native-reanimated-carousel";


const window = {
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
};


const defaultDataWith6Colors = [
	"#B0604D",
	"#899F9C",
	"#B3C680",
	"#5C6265",
	"#F5D399",
	"#F1F1F1",
];

const MainCarousel = () => {
    const progress = useSharedValue<number>(0);
  return (
    <View>
      <Carousel
				autoPlayInterval={2000}
				data={defaultDataWith6Colors}
				loop={true}
                autoPlay={true}
                width={window.width}
				pagingEnabled={true}
				snapEnabled={true}
				style={{
					width: window.width,
					height: 258,
				}}
				mode="parallax"
				modeConfig={{
					parallaxScrollingScale: 0.9,
					parallaxScrollingOffset: 50,
				}}
				onProgressChange={(offsetProgress, absoluteProgress) => {
					progress.value = absoluteProgress;
				}}
				renderItem={({ item, index }) => (
                    <View
                        style={{
                            flex: 1,
                            borderRadius: 16,
                            marginHorizontal: 5,
                            backgroundColor: item,
                        }}
                    />
                )}  
			/>
    </View>
  )
}

export default MainCarousel

const styles = StyleSheet.create({})