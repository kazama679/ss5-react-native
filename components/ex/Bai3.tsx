import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Bai3() {
    const [count, setCount] = useState<number>(0);
    const handleUp = () => {
        setCount((prevState) => prevState + 1);
    }
    const handleDown = () => {
        setCount((prevState) => prevState - 1);
    }
    return (
        <View>
            <Text>{count}</Text>
            <TouchableOpacity onPress={() => handleUp}>Tang</TouchableOpacity>
            <TouchableOpacity onPress={() => handleDown}>Giam</TouchableOpacity>
        </View>
    )
}
