import React from "react";
import { TouchableOpacity, Text, StyleProp, ViewStyle, TextStyle } from "react-native";

type TaskButtonProps = {
  stylebtn?: StyleProp<ViewStyle>;
  stylebtntext?: StyleProp<TextStyle>;
  onClickedFunction: () => void;
}

export default function TaskButton({
  stylebtn,
  stylebtntext,
  onClickedFunction
}: TaskButtonProps) {
  return (
    <TouchableOpacity style={stylebtn} onPress={onClickedFunction}>
      <Text style={stylebtntext}>+</Text>
    </TouchableOpacity>
  );
}