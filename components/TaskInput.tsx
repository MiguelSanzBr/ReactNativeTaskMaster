import React from "react";
import { TextInput, StyleSheet} from "react-native";

type TitleProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing: () => void;
  style?: object; 
  placeholder?: string;
};

export default function TaskInput({
  value,
  onChangeText,
  onSubmitEditing,
  style,
  placeholder = "Digite uma tarefa...",
}: TitleProps) {
  return (
    <TextInput
      style={[styles.input, style]}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      onSubmitEditing={onSubmitEditing}
      returnKeyType="done"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    fontSize: 16,
  },
});
