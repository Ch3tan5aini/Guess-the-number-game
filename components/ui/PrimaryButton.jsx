import { View, Text, StyleSheet, Pressable } from "react-native";
import React from "react";

export default function PrimaryButton({ text, onPress }) {
  return (
    <View style={styles.btnOutterContainer}>
      <Pressable
        style={({ pressed }) =>
          pressed
            ? [styles.btnInnerContainer, styles.btnOpaq]
            : styles.btnInnerContainer
        }
        android_ripple={{ color: "#5c0330" }}
        onPress={onPress}
      >
        <Text style={styles.btnText}>{text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  btnOutterContainer: {
    margin: 4,
    overflow: "hidden",
    elevation: 5,
  },
  btnInnerContainer: {
    backgroundColor: "#800844",
    borderRadius: 50,
    padding: 10,
  },
  btnText: {
    color: "white",
    textAlign: "center",
  },
  btnOpaq: {
    opacity: 0.75,
  },
});
