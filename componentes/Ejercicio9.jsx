import React, { useState } from "react";
import {StyleSheet, View, Text, Image, ScrollView, Pressable, StatusBar,} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function Ejercicio9() {
  const insets = useSafeAreaInsets();
  const [liked, setLiked] = useState(false);
  const hobbies = ["Dormir", "Jugar a buscar la pelota", "Comer"];
  return ( 
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Mini App de Felipe</Text>
      </View>
      <Image
        source={require("../assets/Felipe.png")}
        style={styles.foto}
      />
      <Text style={styles.nombre}> FELIPE </Text>
      <Text style={styles.info}> 6 años </Text>
      <Pressable
        style={[styles.boton, liked ? styles.botonActivo : styles.botonInactivo]}
        onPress={() => setLiked(!liked)}
      >
        <Text style={styles.botonTexto}>{liked ? "Siguiendo" : "Seguir"}</Text>
      </Pressable>
      <ScrollView
        style={styles.scrollHobbies}
        contentContainerStyle={{ paddingBottom: insets.bottom, paddingTop: 10 }}
      >
        {hobbies.map((hobby, index) => (
          <View key={index} style={styles.hobbyCard}>
            <Text style={styles.hobbyTexto}>{hobby}</Text>
          </View>
        ))}
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
  },
  header: {
    width: "100%",
    padding: 15,
    backgroundColor: "#1d3d69ff",
    alignItems: "center",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  foto: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignSelf: "center",
    marginTop: 20,
    marginBottom: 10,
  },
  nombre: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1b186eff",
    textAlign: "center",
  },
  info: {
    fontSize: 16,
    color: "#000",
    textAlign: "center",
    marginBottom: 15,
  },
  boton: {
    alignSelf: "center",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginBottom: 10,
  },
  botonInactivo: {
    backgroundColor: "#333",
  },
  botonActivo: {
    backgroundColor: "#333",
  },
  botonTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  scrollHobbies: {
    maxHeight: 250, 
  },
  hobbyCard: {
    backgroundColor: "#254464ff",
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  hobbyTexto: {
    fontSize: 16,
    color: "#000",
  },
});
export default Ejercicio9