import React from "react";
import { Text, TextStyle } from "react-native";

type TaskCheckboxProps = {
  checked: boolean;
  style?: TextStyle;
  checkedStyle?: TextStyle;
};

export default function TaskCheckbox({ checked, style, checkedStyle }: TaskCheckboxProps) {
  return (
    <Text style={[style, checked && checkedStyle]}>
      {checked ? "✓" : ""}
    </Text>
  );
}
