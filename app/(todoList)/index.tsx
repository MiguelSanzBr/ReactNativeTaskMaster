import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { TaskTitle, TaskInput, TaskButton, TaskLabel } from "../../components";

type Task = {
  text: string;
  done: boolean;
};

export default function App() {
  const [taskValue, alteraOvalorfn] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState("");

  const addTask = () => {
    if (inputValue.trim() === "") return;
    alteraOvalorfn([...taskValue, { text: inputValue, done: false }]);
    setInputValue("");
  };

  const toggleTask = (index: number) => {
    const newTasks = [...taskValue];
    newTasks[index].done = !newTasks[index].done;
    alteraOvalorfn(newTasks);
  };

  return (
    <View style={styles.container}>
      <TaskTitle title="📝 Lista de Tarefas" style={styles.title} />

      <View style={styles.inputContainer}>

        <TaskInput
          value={inputValue}
          onChangeText={setInputValue}
          onSubmitEditing={addTask}
          style={styles.input}
        />
        <TaskButton
          stylebtn={styles.addButton}
          stylebtntext={styles.addButtonText}
          onClickedFunction={addTask}
        />
      </View>

      <TaskLabel taskValue={taskValue} toggleTask={toggleTask} styles={styles} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: "#4CAF50",
    marginLeft: 10,
    paddingHorizontal: 15,
    justifyContent: "center",
    borderRadius: 5,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  taskContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#4CAF50",
    marginRight: 10,
    textAlign: "center",
    textAlignVertical: "center",
    borderRadius: 5,
    fontSize: 16,
  },
  checked: {
    backgroundColor: "#4CAF50",
    color: "#fff",
  },
  taskText: {
    fontSize: 18,
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "#aaa",
  },
});
