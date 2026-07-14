import { View, Text, StyleSheet } from "react-native";
import React from "react";
import colors from "../../constants/colors";

export default function GuessNum({ guessNum }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{guessNum}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 4,
    borderColor: colors.primary500,
    borderRadius: 10,
    padding: 20,
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: colors.primary500,
  },
});
