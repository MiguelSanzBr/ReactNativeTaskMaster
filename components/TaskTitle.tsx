import React from "react";
import { Text, TextStyle } from "react-native";

type TitleProps = {
  title: string;
  style?: TextStyle;
};

export default function TaskTitle(
    { title, style }: TitleProps) {
  return <Text style={style}>{title}</Text>;
}
