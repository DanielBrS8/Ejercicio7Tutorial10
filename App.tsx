import React, { useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { useInterval } from "usehooks-ts";

export default function App() {

  
  const [contador, setContador] = useState(0);

  
  const [enMarcha, setEnMarcha] = useState(true);

  
  useInterval(
    () => {
      if (enMarcha) {
        setContador((c) => c + 1);
      }
    },
    1000
  );


  function pausarReanudar() {
    setEnMarcha(() => !enMarcha);
  }

  function reset() {
    setContador(0);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Contador: {contador}</Text>

      <Pressable style={styles.boton} onPress={pausarReanudar}>
        <Text>{enMarcha ? "Pausar" : "Reanudar"}</Text>
      </Pressable>

      <Pressable style={styles.boton} onPress={reset}>
        <Text>Reset</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  texto: {
    fontSize: 24,
    marginBottom: 16,
  },
  boton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 8,
  },
});
