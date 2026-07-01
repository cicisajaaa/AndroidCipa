import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function Card({ item }: any) {
  return (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/details/[id]",
          params: {
            id: String(item.id),
            title: item.title,
            desc: item.desc,
            image: item.image,
          },
        })
      }
      style={{
        flexDirection: "row",
        backgroundColor: "#1F2937",
        padding: 10,
        marginBottom: 10,
        borderRadius: 12,
        alignItems: "center",
      }}
    >
      <Image
        source={{ uri: item.image }}
        style={{ width: 55, height: 55, borderRadius: 8, marginRight: 10 }}
      />

      <View>
        <Text style={{ color: "white", fontSize: 14 }}>{item.title}</Text>
        <Text style={{ color: "#9CA3AF", fontSize: 12 }}>{item.desc}</Text>
      </View>
    </TouchableOpacity>
  );
}
