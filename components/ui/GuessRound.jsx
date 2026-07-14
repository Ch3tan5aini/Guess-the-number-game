import { View, Text, StyleSheet } from "react-native";
import React from "react";
import colors from "../../constants/colors";

export default function GuessRound({ roundNo, guess }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>#{roundNo}</Text>
      <Text style={styles.text}>Opponent's Guess: {guess}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: 'row',
    justifyContent: "space-between",
    backgroundColor: colors.accent500,
    padding: 15,
    borderRadius: 50,
    borderWidth: 1,
    elevation: 10,
    marginBottom: 10
  },
  text: {
    fontSize: 15,
    fontWeight: '500'
  }
});
