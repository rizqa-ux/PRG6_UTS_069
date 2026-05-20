// src/screens/LoginScreen.js
import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity,
    StyleSheet, Alert, ScrollView,
} from 'react-native';
import { saveUser } from '../storage/AuthStorage';

const STATIC_USERS = [
    { username: 'admin', password: 'admin123' },
    { username: 'user',  password: 'user123'  },
];

export default function LoginScreen({ navigation }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
    const found = STATIC_USERS.find(
        u => u.username === username && u.password === password
    );
    if (found) {
        await saveUser(username);
        navigation.replace('Dashboard');
    } else {
        window.alert('Username atau password salah!');
    }
};

    const handleClear = () => {
        setUsername('');
        setPassword('');
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Farm Apps_069</Text>

                <Text style={styles.label}>Username</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Username"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                />

                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.btnLogin} onPress={handleLogin}>
                        <Text style={styles.btnLoginText}>Login</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.btnClear} onPress={handleClear}>
                        <Text style={styles.btnClearText}>Clear</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.infoBox}>
                    <Text style={styles.infoTitle}>Information</Text>
                    <Text style={styles.infoText}>
                        <Text style={styles.infoQuote}>"All login user will be static and hard coded"{'\n'}</Text>
                        <Text style={styles.infoQuote}>"use the </Text>
                        <Text style={[styles.infoQuote, styles.infoLink]}>asyncronus</Text>
                        <Text style={styles.infoQuote}> storage to keep user data"</Text>
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#f0f4f8',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 24,
        width: '100%',
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2c3e50',
        textAlign: 'center',
        marginBottom: 20,
        textDecorationLine: 'underline',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2c3e50',
        marginTop: 12,
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: '#bdc3c7',
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        backgroundColor: '#fafafa',
    },
    buttonRow: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 10,
    },
    btnLogin: {
        flex: 1,
        backgroundColor: '#5b9bd5',
        borderRadius: 6,
        paddingVertical: 12,
        alignItems: 'center',
    },
    btnLoginText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 15,
    },
    btnClear: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 6,
        paddingVertical: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#bdc3c7',
    },
    btnClearText: {
        color: '#2c3e50',
        fontWeight: '600',
        fontSize: 15,
    },
    infoBox: {
        marginTop: 20,
    },
    infoTitle: {
        fontWeight: 'bold',
        fontSize: 13,
        color: '#2c3e50',
        marginBottom: 4,
    },
    infoText: {
        fontSize: 12,
        color: '#555',
        lineHeight: 20,
    },
    infoQuote: {
        fontStyle: 'italic',
        color: '#555',
    },
    infoLink: {
        textDecorationLine: 'underline',
        color: '#2980b9',
    },
});