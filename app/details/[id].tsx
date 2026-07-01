import { useLocalSearchParams } from "expo-router";
import { Image, Text, View } from "react-native";

export default function Detail() {
  const { title, desc, image } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Image
        source={{ uri: image as string }}
        style={{ width: "100%", height: 200, borderRadius: 12 }}
      />

      <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 10 }}>
        {title}
      </Text>

      <Text style={{ marginTop: 5 }}>{desc}</Text>

      {/* ❌ jangan tampilkan ID */}
    </View>
  );
}
