import React, { useState } from 'react';
import { Alert, Button, TextInput, View } from 'react-native';

export default function Bai5() {
    const [email, setEmail] = useState<string>("");
    const [pass, setPass] = useState<string>("");
    const handleSubmit = () => {
        Alert.alert("Thêm thành công!", `Email: ${email}, Password: ${pass}`);
        setEmail("");
        setPass("");
    }
    return (
        <View>
            <TextInput placeholder='Nhập email' onChangeText={(value) => setEmail(value)} value={email} />
            <TextInput placeholder='Nhập password' onChangeText={(value) => setPass(value)} value={pass} />
            <Button title="Nhập" onPress={() => { handleSubmit() }}></Button>
        </View>
    )
}