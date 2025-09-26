import React from "react";
import { StyleSheet, View, Text, StatusBar } from "react-native";
function Ejercicio7() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.texto}>Light</Text>
      <View style={styles.seccionOscura}>
        <StatusBar style="dark" />
        <Text style={styles.textoBlanco}>Dark</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1d4568ff",
    justifyContent: "center",
    alignItems: "center",
  },
  texto: {
    fontSize: 20,
    color: "#000",
    marginBottom: 20,
  },
  seccionOscura: {
    backgroundColor: "#703437ff",
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  textoBlanco: {
    fontSize: 18,
    color: "#000",
  },
});
export default Ejercicio7 ;