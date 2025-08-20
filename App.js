import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");

  const addTask = () => {
    if (taskText.trim() === "") {
      console.log("Nothing typed...");
      return;
    }
    const newTaskItem = {
      id: Date.now().toString(),
      text: taskText,
      done: false,
    };
    setTasks([...tasks, newTaskItem]);
    setTaskText("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    console.log("Deleting task with id:", id);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Task..."
          value={taskText}
          onChangeText={(txt) => setTaskText(txt)}
        />
        <Button title="Add" onPress={addTask} />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text
              style={[styles.taskText, item.done && styles.taskTextDone]}
              onPress={() => toggleTask(item.id)}
            >
              {item.text}
            </Text>
            <TouchableOpacity onPress={() => toggleTask(item.id)}>
              <Text style={{ marginRight: 10 }}>
                {item.done ? "[x]" : "[ ]"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={{ color: "red" }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: { flexDirection: "row", marginBottom: 10 },
  input: {
    flex: 1,
    borderColor: "black",
    borderWidth: 1,
    padding: 6,
    import React, { useState } from "react";
    import {
     View,
     Text,
     TextInput,
     Button,
     FlatList,
     TouchableOpacity,
     StyleSheet,
    } from "react-native";
    
    export default function App() {
     const [tasks, setTasks] = useState([]);
     const [taskText, setTaskText] = useState("");
    
     const addTask = () => {
       if (taskText.trim() === "") {
         console.log("Nothing typed..."); 
         return;
       }
       const newTaskItem = {
         id: Date.now().toString(),
         text: taskText,
         done: false,
       };
       setTasks([...tasks, newTaskItem]);
       setTaskText("");
     };
    
     const toggleTask = (id) => {
       setTasks(
         tasks.map((t) =>
           t.id === id ? { ...t, done: !t.done } : t
         )
       );
     };
    
     const deleteTask = (id) => {
       console.log("Deleting task with id:", id);
       setTasks(tasks.filter((t) => t.id !== id));
     };
    
     return (
       <View style={{flex:1, padding:20}}>
         <View style={styles.inputRow}>
           <TextInput
             style={styles.input}
             placeholder="Task..."
             value={taskText}
             onChangeText={(txt) => setTaskText(txt)}
           />
           <Button title="Add" onPress={addTask} />
         </View>
    
         <FlatList
           data={tasks}
           keyExtractor={(item) => item.id}
           renderItem={({ item }) => (
             <View style={styles.taskItem}>
               <Text
                 style={[styles.taskText, item.done && styles.taskTextDone]}
                 onPress={() => toggleTask(item.id)}
               >
                 {item.text}
               </Text>
               <TouchableOpacity onPress={() => toggleTask(item.id)}>
                 <Text style={{marginRight:10}}>
                   {item.done ? "[x]" : "[ ]"}
                 </Text>
               </TouchableOpacity>
               <TouchableOpacity onPress={() => deleteTask(item.id)}>
                 <Text style={{color:"red"}}>Delete</Text>
               </TouchableOpacity>
             </View>
           )}
         />
       </View>
     );
    }
    
    const styles = StyleSheet.create({
     inputRow: { flexDirection: "row", marginBottom: 10 },
     input: {
       flex: 1,
       borderColor: "black",
       borderWidth: 1,
       padding: 6, 
     },
     taskItem: {
       flexDirection: "row",
       alignItems: "center",
       marginBottom: 6,
     },
     taskText: { flex: 1, fontSize: 15 },
     taskTextDone: { textDecorationLine: "line-through", color: "grey" },
    });
    