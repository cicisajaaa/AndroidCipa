import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

const profileImage = require("../../assets/images/foto.png");

export default function Profil() {
  return (
    <View style={styles.profil}>
      <Image source={profileImage} style={styles.gambarProfil} />

      <View style={styles.teksContainer}>
        <Text style={styles.teksTebal}>Assyifa Nur Aulia</Text>
        <Text>assyifanuraulia12@gmail.com</Text>
        <Text>+62 851-9887-1051</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  gambarProfil: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  profil: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  teksTebal: {
    fontWeight: "bold",
    fontSize: 16,
  },
  teksContainer: {
    justifyContent: "center",
  },
});
