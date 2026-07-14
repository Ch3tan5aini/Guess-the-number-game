import { View, StyleSheet } from "react-native";
import colors from "../../constants/colors";
import React from "react";

export default function Card({ children }) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    padding: 20,
    backgroundColor: colors.primary500,
    borderRadius: 10,
    elevation: 5,
    gap: 10,
  },
});
