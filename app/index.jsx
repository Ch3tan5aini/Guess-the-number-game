import { StyleSheet, ImageBackground } from "react-native";
import React, { useState } from "react";
import StartGameScreen from "../screens/StartGameScreen";
import GameScreen from "../screens/GameScreen";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../constants/colors";
import GameOverScreen from "../screens/GameOverScreen";

export default function index() {
  const [userPickedNumber, setUserPickedNumber] = useState(null);
  const [gameIsOver, setGameIsOver] = useState(true);
  const [guessRounds, setGuessRounds] = useState(0);

  function getUserPickedNumber(number) {
    setUserPickedNumber(number);
    setGameIsOver(false);
  }
  let screen = <StartGameScreen getUserPickedNumber={getUserPickedNumber} />;
  function gameOverHandler(guessRounds) {
    setGameIsOver(true);
    setGuessRounds(guessRounds);
  }

  function handleGameRestart() {
    setUserPickedNumber(null);
    setGuessRounds(0);
  }

  userPickedNumber ? (
    (screen = (
      <GameScreen
        userChoosenNumber={userPickedNumber}
        gameIsOver={gameOverHandler}
      />
    ))
  ) : (
    <StartGameScreen />
  );
  if (gameIsOver && userPickedNumber) {
    screen = (
      <GameOverScreen
        handleGameRestart={handleGameRestart}
        userNumber={userPickedNumber}
        noOfRounds={guessRounds}
      />
    );
  }
  return (
    <LinearGradient
      colors={[colors.accent500, colors.primary700]}
      style={styles.rootContainer}
    >
      <ImageBackground
        style={styles.rootContainer}
        imageStyle={styles.backgroundContainer}
        source={require("../assets/images/background.jpg")}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.rootContainer}>{screen}</SafeAreaView>
      </ImageBackground>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
  },
  backgroundContainer: {
    opacity: 0.25,
  },
});
