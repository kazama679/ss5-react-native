import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Task {
    id: number;
    name: string;
}

export default function Bai6va7() {
    const [task, setStask] = useState<Task[]>([
        {
            id: 1,
            name: "task1"
        },
        {
            id: 2,
            name: "task2"
        },
        {
            id: 3,
            name: "task3"
        },
    ]);
    const [newTask, setNewTask] = useState<string>("");
    const addTask = () => {
        const input: Task = {
            id: Math.ceil(Math.random() * 1000000),
            name: newTask
        }
        setStask([...task, input]);
        setNewTask("");
    }
    const deleteT = (id: number) => {
        const filterTask = task.filter(t => t.id !== id);
        setStask(filterTask);
    }
    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <TextInput
                    placeholder="Nhập ghi task mới..."
                    style={styles.input}
                    value={newTask}
                    onChangeText={(value) => setNewTask(value)}
                />
                <Button title="THÊM" onPress={() => { addTask() }} />
            </View>
            {
                task.map((t) => (
                    <View key={t.id} style={styles.noteItem}>
                        <Text style={styles.noteText}>{t.name}</Text>
                        <TouchableOpacity>
                            <Text style={styles.deleteText} onPress={() => deleteT(t.id)}>Xóa</Text>
                        </TouchableOpacity>
                    </View>
                ))
            }
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 12,
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 4,
        paddingHorizontal: 8,
        marginRight: 8,
    },
    noteItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 6,
        padding: 12,
        marginBottom: 8,
        justifyContent: 'space-between',
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    noteText: {
        fontSize: 16,
    },
    deleteBtn: {
        backgroundColor: 'red',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 4,
    },
    deleteText: {
        color: '#ff0303ff',
        fontWeight: 'bold',
    },
});