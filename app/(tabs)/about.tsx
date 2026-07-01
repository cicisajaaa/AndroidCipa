import { Image, StyleSheet, Text, View } from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/foto.png")}
        style={styles.image}
      />

      <Text style={styles.name}>Assyifa Nur Aulia</Text>
      <Text>assyifanuraulia12@gmail.com</Text>
      <Text>+62 851-9887-1051</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 40,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
