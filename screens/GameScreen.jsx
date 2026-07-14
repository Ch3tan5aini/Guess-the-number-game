import { View, Text, StyleSheet, Alert, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import Title from "../components/ui/Title.jsx";
import GuessNum from "../components/game/GuessNum.jsx";
import PrimaryButton from "@/components/ui/PrimaryButton.jsx";
import Card from "@/components/ui/Card.jsx";
import InstructionText from "@/components/ui/InstructionText.jsx";
import { AntDesign } from "@expo/vector-icons";
import GuessRound from "../components/ui/GuessRound.jsx";

export default function GameScreen({ userChoosenNumber, gameIsOver }) {
  function randomNumberBetween(min, max, exclude) {
    const randomNum = Math.floor(Math.random() * (max - min)) + min;
    if (randomNum === exclude) {
      return randomNumberBetween(min, max, exclude);
    } else {
      return randomNum;
    }
  }
  const initialGuess = randomNumberBetween(1, 100, userChoosenNumber);
  const [currentGuess, setCurrentGuess] = useState(initialGuess);
  const [minBoundary, setMinBoundary] = useState(1);
  const [maxBoundary, setMaxBoundary] = useState(100);
  const [guessRounds, setGuessRounds] = useState([initialGuess]);

  useEffect(() => {
    if (currentGuess === userChoosenNumber) {
      gameIsOver(guessRounds.length);
    }
  }, [currentGuess, userChoosenNumber]);

  function handleNewGuess(direction) {
    if (
      (currentGuess > userChoosenNumber && direction === "greater") ||
      (currentGuess < userChoosenNumber && direction === "lower")
    ) {
      Alert.alert("You're Lying!", "Please do not mislead", [
        { text: "Sorry", style: "cancel" },
      ]);
      return;
    }

    let newMin = minBoundary;
    let newMax = maxBoundary;

    if (direction === "lower") {
      newMax = currentGuess;
    } else {
      newMin = currentGuess + 1;
    }

    setMinBoundary(newMin);
    setMaxBoundary(newMax);
    let newGuess = randomNumberBetween(newMin, newMax, currentGuess);
    setCurrentGuess(newGuess);
    setGuessRounds((prevGuess) => [newGuess, ...prevGuess]);
  }
  const guessRoundListLength = guessRounds.length;
  return (
    <View style={styles.outerContainer}>
      <Title titleText={"Game Screen"} />
      <GuessNum guessNum={currentGuess} />
      <View style={styles.innerContainer}>
        <Card>
          <InstructionText text={"Higer or Lower"} />
          {/* buttons  */}
          <View style={styles.btnContainer}>
            <View style={styles.btnInnerContainer}>
              <PrimaryButton
                text={<AntDesign name="plus" color={"white"} />}
                onPress={() => handleNewGuess("greater")}
              />
            </View>
            <View style={styles.btnInnerContainer}>
              <PrimaryButton
                text={<AntDesign name="minus" color={"white"} />}
                onPress={() => handleNewGuess("lower")}
              />
            </View>
          </View>
        </Card>
        <View style={styles.logContainer}>
          {/* Logs */}
          <FlatList
            data={guessRounds}
            keyExtractor={(item) => item.toString()}
            renderItem={({ item, index }) => (
              <GuessRound roundNo={guessRoundListLength - index} guess={item} />
            )}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    padding: 40,
  },
  innerContainer: {
    flex: 1,
    width: "100%",
    marginTop: 24,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  btnContainer: {
    flexDirection: "row",
  },
  btnInnerContainer: {
    flex: 1,
  },
  logContainer: {
    width: "100%",
    height: 'auto',
    marginTop: 20,
    alignItems: "center",
  },
 
});
