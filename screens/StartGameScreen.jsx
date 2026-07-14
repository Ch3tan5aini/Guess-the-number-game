import { View, Text, TextInput, StyleSheet, Alert } from "react-native";
import React, { useState } from "react";
import PrimaryButton from "../components/ui/PrimaryButton";
import Card from "../components/ui/Card";
import colors from "../constants/colors";
import Title from "@/components/ui/Title";
import InstructionText from "../components/ui/InstructionText";

export default function StartGameScreen({ getUserPickedNumber }) {
  const [enteredNumber, setEnteredNumber] = useState("");

  const handleConfirm = () => {
    const chosenNumber = parseInt(enteredNumber, 10);

    if (isNaN(chosenNumber) || chosenNumber < 0 || chosenNumber > 99) {
      Alert.alert("Invalid Number", "Please Enter A Number Between 0 To 99!", [
        { text: "Okay", style: "destructive", onPress: handleReset },
      ]);
      return;
    }

    getUserPickedNumber(chosenNumber);
  };
  const handleReset = () => {
    setEnteredNumber("");
  };
  return (
    <View style={styles.rootContainer}>
      <Title titleText={"Guess The Number"} />
      <Card>
        <InstructionText text={"Enter A Number"} />
        <TextInput
          style={styles.numberInput}
          maxLength={2}
          keyboardType="number-pad"
          autoCorrect={false}
          autoFocus={true}
          onChangeText={(text) => setEnteredNumber(text)}
          value={enteredNumber}
        />
        {/* Buttons  */}
        <View style={styles.btnContainer}>
          <View style={styles.btnInnerConatainer}>
            <PrimaryButton text={"Reset"} onPress={handleReset} />
          </View>
          <View style={styles.btnInnerConatainer}>
            <PrimaryButton text={"Confirm"} onPress={handleConfirm} />
          </View>
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    alignItems: "center",
    marginTop: 50,
    gap: 30,
    padding: 40,
  },
  numberInput: {
    color: colors.accent500,
    borderBottomColor: colors.accent500,
    borderBottomWidth: 3,
    width: 50,
    fontSize: 28,
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 10,
  },
  btnContainer: {
    flexDirection: "row",
  },
  btnInnerConatainer: {
    flex: 1,
  },
});
