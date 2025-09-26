import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

interface PropsTypes {
    avatarUrl?: string,
    name?: string,
    jobTitle?: string,
    contactInfo?: string
}

export default function Bai1({ avatarUrl, name, jobTitle, contactInfo }: PropsTypes) {
    return (
        <View>
            <View style={styles.container}>
                <Image style={styles.img} source={{ uri: `${avatarUrl}` }}></Image>
                <Text style={styles.text1}>{name}</Text>
                <Text style={styles.text2}>{jobTitle}</Text>
                <Text>{contactInfo}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    img: {
        width: 300,
        height: 300,
        borderWidth: 1,
        borderRadius: "50%",
    },
    text1: {
        fontWeight: "bold",
        fontSize: 36
    },
    text2: {
        fontSize: 18
    },
    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
        borderWidth: 4,
        padding: 40,
        borderColor: "blue",
        borderRadius: 8
    }
})