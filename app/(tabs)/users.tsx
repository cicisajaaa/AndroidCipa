import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { GetRestaurants } from "../api/GetRestaurants";
import Card from "../components/Card";

export default function Users() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const result = await GetRestaurants();

      const restaurants = Array.isArray(result)
        ? result
        : result?.restaurants || [];

      setData(restaurants);
      setLoading(false);
    };

    load();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Card
            item={{
              id: item.id,
              title: item.name,
              desc: item.city,
              image: `https://restaurant-api.dicoding.dev/images/small/${item.pictureId}`,
            }}
          />
        )}
      />
    </View>
  );
}
