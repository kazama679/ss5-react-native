import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Bai9() {
    const [currentLight, setCurrentLight] = useState<'red' | 'yellow' | 'green'>('green');

    const changeLight = () => {
        if (currentLight === 'green') setCurrentLight('yellow');
        else if (currentLight === 'yellow') setCurrentLight('red');
        else setCurrentLight('green');
    };

    const renderLight = (color: string, isActive: boolean) => (
        <View
            style={[
                styles.light,
                { backgroundColor: color, opacity: isActive ? 1 : 0.3 },
            ]}
        />
    );

    return (
        <View style={styles.container}>
            <View style={styles.trafficLightBox}>
                {renderLight('red', currentLight === 'red')}
                {renderLight('yellow', currentLight === 'yellow')}
                {renderLight('green', currentLight === 'green')}
            </View>

            <TouchableOpacity style={styles.button} onPress={changeLight}>
                <Text style={styles.buttonText}>Chuyển đèn</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    trafficLightBox: {
        backgroundColor: '#333',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
    },
    light: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginVertical: 10,
    },
    button: {
        marginTop: 40,
        backgroundColor: '#007AFF',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});