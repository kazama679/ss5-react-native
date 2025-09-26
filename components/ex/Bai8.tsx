import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Bai8() {
    const [currentInput, setCurrentInput] = useState<string>("");
    const [result, setResult] = useState<string>("");
    const [isResult, setIsResult] = useState<boolean>(false);

    const handlePress = (label: string) => {
        if (label === "C") {
            setCurrentInput("");
            setResult("");
            setIsResult(false);
            return;
        }

        if (label === "=") {
            try {
                const evalResult = eval(currentInput);
                setResult(evalResult.toString());
                setIsResult(true);
            } catch (e) {
                setResult("Lỗi");
            }
            return;
        }

        if (isResult) {
            setCurrentInput(label);
            setResult("");
            setIsResult(false);
            return;
        }

        setCurrentInput(currentInput + label);
    };

    const renderButton = (label: string) => (
        <TouchableOpacity key={label} style={styles.button} onPress={() => handlePress(label)}>
            <Text style={styles.buttonText}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.display}>
                <Text style={styles.displayInput}>{currentInput || "0"}</Text>
                {result !== "" && <Text style={styles.displayResult}>= {result}</Text>}
            </View>
            <View style={styles.row}>
                {["7", "8", "9", "/"].map(renderButton)}
            </View>
            <View style={styles.row}>
                {["4", "5", "6", "*"].map(renderButton)}
            </View>
            <View style={styles.row}>
                {["1", "2", "3", "-"].map(renderButton)}
            </View>
            <View style={styles.row}>
                {["0", "C", "=", "+"].map(renderButton)}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
        padding: 16,
        justifyContent: 'center',
    },
    display: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 8,
        marginBottom: 20,
        alignItems: 'flex-end',
    },
    displayInput: {
        fontSize: 28,
        fontWeight: '500',
        color: '#333',
    },
    displayResult: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#007AFF',
        marginTop: 4,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#fff',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 4,
        paddingVertical: 16,
        borderRadius: 8,
        elevation: 2,
    },
    buttonText: {
        fontSize: 22,
        fontWeight: '600',
        color: '#333',
    },
});