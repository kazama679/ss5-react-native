import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Bai10() {
    const [red, setRed] = useState<number>(100);
    const [green, setGreen] = useState<number>(100);
    const [blue, setBlue] = useState<number>(100);

    const adjustColor = (color: 'red' | 'green' | 'blue', amount: number) => {
        if (color === 'red') {
            setRed(prev => Math.min(255, Math.max(0, prev + amount)));
        } else if (color === 'green') {
            setGreen(prev => Math.min(255, Math.max(0, prev + amount)));
        } else if (color === 'blue') {
            setBlue(prev => Math.min(255, Math.max(0, prev + amount)));
        }
    };

    return (
        <View style={styles.container}>
            <View
                style={[
                    styles.previewBox,
                    { backgroundColor: `rgb(${red}, ${green}, ${blue})` },
                ]}
            />
            <View style={styles.colorRow}>
                <Text style={[styles.label, { color: 'red' }]}>Red: {red}</Text>
                <View style={styles.buttons}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => adjustColor('red', -15)}
                    >
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => adjustColor('red', 15)}
                    >
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.colorRow}>
                <Text style={[styles.label, { color: 'green' }]}>Green: {green}</Text>
                <View style={styles.buttons}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => adjustColor('green', -15)}
                    >
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => adjustColor('green', 15)}
                    >
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.colorRow}>
                <Text style={[styles.label, { color: 'blue' }]}>Blue: {blue}</Text>
                <View style={styles.buttons}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => adjustColor('blue', -15)}
                    >
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => adjustColor('blue', 15)}
                    >
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'flex-start',
        backgroundColor: '#f0f0f0',
    },
    previewBox: {
        height: 150,
        borderRadius: 10,
        marginBottom: 30,
    },
    colorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    label: {
        fontSize: 18,
        fontWeight: 'bold',
        width: 100,
    },
    buttons: {
        flexDirection: 'row',
    },
    button: {
        backgroundColor: '#fff',
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginHorizontal: 5,
        borderRadius: 8,
        elevation: 2,
    },
    buttonText: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});