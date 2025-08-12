import React from "react";
import { Text, TextStyle } from "react-native";

type TaskCheckboxTextProps = {
  text: string;
  done: boolean;
  style: TextStyle;
  doneStyle: TextStyle;
};

export default function TaskText({ text, done, style, doneStyle }: TaskCheckboxTextProps) {
  return <Text style={[style, done && doneStyle]}>{text}</Text>;
}