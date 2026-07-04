import { Image, StyleSheet, Text, View } from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/foto.png")}
        style={styles.image}
      />

      <Text style={styles.name}>M. Ari Sulthan Sirajuddin</Text>
      <Text>arislthn@gmail.com</Text>
      <Text>+62 831 - 5927 - 9118</Text>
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
