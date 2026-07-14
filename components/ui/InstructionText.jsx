import { Text, StyleSheet } from "react-native";
import React from "react";
import colors from "../../constants/colors";

export default function InstructionText({ text }) {
  return <Text style={styles.text}>{text}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    color: colors.accent500,
    fontWeight: "semibold",
  },
});
