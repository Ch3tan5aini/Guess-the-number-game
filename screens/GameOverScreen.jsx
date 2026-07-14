import { View, Text, Image, StyleSheet } from "react-native";
import React from "react";
import Title from "@/components/ui/Title";
import colors from "@/constants/colors";
import PrimaryButton from "@/components/ui/PrimaryButton";

const GameOverScreen = ({handleGameRestart, noOfRounds, userNumber}) => {
  return (
    <View style={styles.rootContainer}>
      <Title titleText={"Game Over!"} />
      <View style={styles.imgContainer}>
        <Image
          style={styles.image}
          source={require("../assets/images/success.png")}
        />
      </View>
      <Text style={styles.text}>
        Your phone needed <Text style={styles.highlightedText}>{noOfRounds}</Text> rounds to guess the number
        <Text style={styles.highlightedText}>{userNumber}</Text>
      </Text>
      <PrimaryButton onPress={handleGameRestart} text={"Start Again!"} />
    </View>
  );
};

export default GameOverScreen;

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    marginTop: 30,
    alignItems: "center",
  },
  imgContainer: {
    width: 300,
    height: 300,
    borderRadius: 150,
    margin: 50,
    borderWidth: 3,
    borderColor: "white",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  text: {
    color: "white",
    textAlign: 'center',
    fontSize: 20,
    marginBottom: 20,
  },
  highlightedText: {
    color: colors.primary700,
    fontWeight: "bold",
  },
});
