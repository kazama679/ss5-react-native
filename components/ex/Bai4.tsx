import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Bai4() {
    const [check, setCheck] = useState<boolean>(false);
    const handle = () => {
        setCheck(!check);
    }
    return (
        <View>
            <Text style={{ color: check ? "red" : "blue" }}>Thich</Text>
            <TouchableOpacity onPress={() => handle()}>
                <Text style={{ color: check ? "red" : "blue" }}>{check ? "Thich" : "Da thich"}</Text>
            </TouchableOpacity>
        </View>
    )
}