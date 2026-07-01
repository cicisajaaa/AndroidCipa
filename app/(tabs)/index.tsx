import { FlatList, View } from "react-native";
import Card from "../components/Card";

const data = [
  {
    id: 1,
    title: "Luar Masjid Nabawi",
    desc: "Pemandangan hotel di luar Masjid Nabawi",
    image: "https://mirzayogy.github.io/assets/image/08.jpeg",
  },
  {
    id: 2,
    title: "Senja Masjid Nabawi",
    desc: "Masjid Nabawi ketika senja melanda",
    image: "https://mirzayogy.github.io/assets/image/02.jpeg",
  },
  {
    id: 3,
    title: "Masjid Nabawi Pagi",
    desc: "Pemandangan Masjid Nabawi di pagi hari",
    image: "https://mirzayogy.github.io/assets/image/09.jpeg",
  },
  {
    id: 4,
    title: "Payung Senja",
    desc: "Payung Masjid Nabawi yang sedang tertutup",
    image: "https://mirzayogy.github.io/assets/image/03.jpeg",
  },
];

export default function Home() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <Card item={item} />}
      />
    </View>
  );
}
