import { View, Text, StyleSheet } from "react-native";
import React from "react";
import colors from "../../constants/colors";

export default function Title({ titleText }) {
  return (
    <View>
      <Text style={styles.title}>{titleText}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    padding: 10,
    borderWidth: 2,
    borderColor: "white",
    textAlign: "center",
  },
});
