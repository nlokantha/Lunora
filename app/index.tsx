import MainCarousel from "@/components/Screens/HomeScreen/Components/MainCarousel";
import SearchBar from "@/components/Screens/HomeScreen/Components/SearchBar";
import ScreenWrapper from "@/components/UI/ScreenWrapper";
import { View } from "react-native";

export default function Index() {
  return (
    <ScreenWrapper bg="white">
      <View className="flex-1">
        <View className="px-4">
          <SearchBar />
        </View>
        <MainCarousel />
      </View>
    </ScreenWrapper>
  );
}
