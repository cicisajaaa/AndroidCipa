import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

const profileImage = require("../../assets/images/foto.png");

export default function Profil() {
  return (
    <View style={styles.profil}>
      <Image source={profileImage} style={styles.gambarProfil} />

      <View style={styles.teksContainer}>
        <Text style={styles.teksTebal}>M. Ari Sulthan Sirajuddin</Text>
        <Text>arislthn@gmail.com</Text>
        <Text>+62 831 - 5927 - 9118</Text>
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
