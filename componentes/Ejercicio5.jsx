import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
function Ejercicio5() {
  const frases = [
"Era feliz en su matrimonio",
"Aunque su marido era el mismo demonio",
"Tenía el hombre un poco de mal genio",
"Ella se quejaba de que nunca fue tierno",
"Desde hace ya más de tres años",
"Recibe cartas de un extraño",
"Cartas llenas de poesía",
"Que le han devuelto la alegría",
"¿Quién te escribía a ti versos? Dime niña, ¿quién era?",
"¿Quién te mandaba flores en primavera?",
"Con amor las recibías, como siempre sin tarjeta",
"Te mandaba a ti un ramito de violetas",
"A veces sueña, a veces se imagina",
"Cómo será aquel que a ella tanto la estima"
  ];
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {frases.map((frase, index) => (
          <Text key={index} style={styles.frase}>
            {frase}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#333",
    paddingTop: 50,
  },
  scrollContainer: {
    paddingHorizontal: 20,
  },
  frase: {
    fontSize: 18,
    marginVertical: 10,
    color: "#8e384bff", 
    textAlign: "center",
  },
});
export default Ejercicio5