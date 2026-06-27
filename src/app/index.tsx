import { useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

type TodoItem = {
  id: string;
  text: string;
  completed: boolean;
};

export default function HomeScreen() {
  const [tasks, setTasks] = useState<TodoItem[]>([
    { id: '1', text: 'Study React Native components', completed: false },
    { id: '2', text: 'Finish Assignment 3', completed: false },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newTask, setNewTask] = useState('');

  function addTask() {
    if (newTask.trim() === '') return;

    const task: TodoItem = {
      id: Date.now().toString(),
      text: newTask.trim(),
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask('');
    setModalVisible(false);
  }

  function toggleComplete(id: string) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../assets/ou-logo.png')} style={styles.logo} />
        <Text style={styles.title}>OU To-Do List</Text>
        <Text style={styles.subtitle}>Stay organized, Sooners!</Text>
      </View>

      <Pressable style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>Add New Task</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Tasks</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={[styles.taskItem, item.completed && styles.completedItem]}>
            <Pressable
              style={styles.checkboxRow}
              onPress={() => toggleComplete(item.id)}
            >
              <View style={[styles.checkbox, item.completed && styles.checkedBox]}>
                {item.completed && <Text style={styles.checkmark}>✓</Text>}
              </View>

              <Text style={[styles.taskText, item.completed && styles.completedText]}>
                {item.text}
              </Text>
            </Pressable>

            <Pressable
              style={styles.deleteButton}
              onPress={() => deleteTask(item.id)}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks yet. Add one above.</Text>
        }
      />

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Add a New Task</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter task..."
              value={newTask}
              onChangeText={setNewTask}
            />

            <View style={styles.modalButtons}>
              <Pressable style={styles.saveButton} onPress={addTask}>
                <Text style={styles.buttonText}>Add</Text>
              </Pressable>

              <Pressable
                style={styles.cancelButton}
                onPress={() => {
                  setNewTask('');
                  setModalVisible(false);
                }}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF9D8',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#841617',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
    resizeMode: 'contain',
    backgroundColor: '#FFFFFF',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 5,
  },
  addButton: {
    backgroundColor: '#841617',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 18,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#841617',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  taskItem: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#841617',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  completedItem: {
    backgroundColor: '#90EE90',
    borderColor: '#777777',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderColor: '#841617',
    borderRadius: 6,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkedBox: {
    backgroundColor: '#841617',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  taskText: {
    color: '#222222',
    fontSize: 16,
    flex: 1,
  },
  completedText: {
    color: '#777777',
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    backgroundColor: '#841617',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#841617',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 30,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    padding: 25,
  },
  modalBox: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#841617',
  },
  modalTitle: {
    color: '#841617',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 2,
    borderColor: '#841617',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  saveButton: {
    backgroundColor: '#841617',
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginRight: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#555555',
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginLeft: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});