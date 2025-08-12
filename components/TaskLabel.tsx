import React from "react";
import { FlatList, TouchableOpacity, Text, ViewStyle, TextStyle } from "react-native";
import TaskCheckbox from "./TaskCheckbox";
import TaskText from "./TaskCheckboxText";

type Task = {
  text: string;
  done: boolean;
};

type TaskLabelProps = {
  taskValue: Task[];
  toggleTask: (index: number) => void;
  styles: {
    taskContainer: ViewStyle;
    checkbox: TextStyle;
    checked: TextStyle;
    taskText: TextStyle;
    doneText: TextStyle;
  };
};

export default function TaskLabel({ taskValue, toggleTask, styles }: TaskLabelProps) {
  return (
    <FlatList
      data={taskValue}
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item, index }) => (
        <TouchableOpacity
          style={styles.taskContainer}
          onPress={() => toggleTask(index)}
        >
           <TaskCheckbox
            checked={item.done}
            style={styles.checkbox}
            checkedStyle={styles.checked}
          />
          <TaskText
            text={item.text}
            done={item.done}
            style={styles.taskText}
            doneStyle={styles.doneText}
            />
        </TouchableOpacity>
      )}
    />
  );
}
