// src/screens/DashboardScreen.js
import React, { useEffect, useState } from 'react';
import {
    View, Text, ScrollView, TouchableOpacity,
    StyleSheet, ActivityIndicator, Alert,
} from 'react-native';
import { getUser, removeUser } from '../storage/AuthStorage';
import { API } from '../config/api';

const COLOR_PALETTES = ['#51A9FF', '#FE9276', '#CAEEFB'];

export default function DashboardScreen({ navigation }) {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading]     = useState(true);
    const [username, setUsername]   = useState('');

    useEffect(() => {
        loadUser();
        fetchDashboard();
    }, []);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', fetchDashboard);
        return unsubscribe;
    }, [navigation]);

    const loadUser = async () => {
        const u = await getUser();
        setUsername(u || 'User');
    };

    const fetchDashboard = async () => {
    setLoading(true);
    try {
        const res  = await fetch(API.dashboard);
        const data = await res.json();

        if (data.data && data.data.length > 0) {
            const count = {};
            data.data.forEach(item => {
                count[item.jenisHewan] = (count[item.jenisHewan] || 0) + 1;
            });
            data.mostType = Object.keys(count).reduce((a, b) => count[a] > count[b] ? a : b);
            data.mostExpensive = Math.max(...data.data.map(item => item.hargaHewan ?? 0)); 
        }

        setDashboard(data);
    } catch (e) {
        Alert.alert('Error', 'Gagal memuat data dashboard');
    } finally {
        setLoading(false);
    }
};

    const handleLogout = async () => {
        await removeUser();
        navigation.replace('Login');
    };

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#3498db" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Farm Apps_069</Text>
                <TouchableOpacity onPress={handleLogout}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            {/* Dashboard Section */}
            <Text style={styles.sectionTitle}>Dashboard</Text>

            {/* Card Row 1: Total Hewan & Total Harga */}
            <View style={styles.cardRow}>
                <View style={[styles.card, { backgroundColor: '#5b9bd5' }]}>
                    <Text style={styles.cardNum}>{dashboard?.totalHewan ?? 0} Ekor</Text>
                    <Text style={styles.cardLabel}>Total Hewan</Text>
                </View>
                <View style={[styles.card, { backgroundColor: '#e07b6a' }]}>
                    <Text style={styles.cardNum}>
                        Rp {(dashboard?.totalHarga ?? 0).toLocaleString('id-ID')}
                    </Text>
                    <Text style={styles.cardLabel}>Total Assets</Text>
                </View>
            </View>

            {/* Card Row 2: Most Type & Most Expensive */}
            <View style={styles.cardRow}>
                <View style={[styles.card, { backgroundColor: '#e07b6a' }]}>
                    <Text style={styles.cardNum}>{dashboard?.mostType ?? 'Sapi'}</Text>
                    <Text style={styles.cardLabel}>Jenis Terbanyak</Text>
                </View>
                <View style={[styles.card, { backgroundColor: '#5b9bd5' }]}>
                    <Text style={styles.cardNum}>
                        Rp {(dashboard?.mostExpensive ?? 0).toLocaleString('id-ID')}
                    </Text>
                    <Text style={styles.cardLabel}>Harga Termahal</Text>
                </View>
            </View>

            {/* Feature Section */}
            <Text style={styles.sectionTitle}>Feature</Text>
            <View style={styles.featureRow}>
                <TouchableOpacity
                    style={styles.featureBtn}
                    onPress={() => navigation.navigate('Sapi')}>
                    <Text style={styles.btnNavIcon}>🐄</Text>
                    <Text style={styles.featureBtnText}>Sapi</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.featureBtn}
                    onPress={() => navigation.navigate('Domba')}>
                    <Text style={styles.btnNavIcon}>🐏</Text>
                    <Text style={styles.featureBtnText}>Domba</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.featureBtn}
                    onPress={() => navigation.navigate('Kambing')}>
                    <Text style={styles.btnNavIcon}>🐐</Text>
                    <Text style={styles.featureBtnText}>Kambing</Text>
                </TouchableOpacity>
            </View>

            {/* Form Data Section */}
            <Text style={styles.sectionTitle}>Form Data</Text>
            <TouchableOpacity
                style={styles.addBtn}
                onPress={() => navigation.navigate('Detail', { mode: 'create' })}>
                <Text style={styles.addBtnText}>+ Add Data</Text>
            </TouchableOpacity>


            {/* Welcome */}
            <Text style={styles.welcome}>Welcome {username} !</Text>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container:    { flex: 1, backgroundColor: '#f0f4f8' },
    centered:     { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: {
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    headerTitle:  { fontSize: 17, fontWeight: 'bold', color: '#2c3e50', textDecorationLine: 'underline' },
    logoutText:   { color: '#e74c3c', fontWeight: '600', fontSize: 13 },
    sectionTitle: { fontSize: 14, fontWeight: '700', marginLeft: 16, marginTop: 14, marginBottom: 8, color: '#2c3e50' },
    cardRow:      { flexDirection: 'row', marginHorizontal: 16, gap: 10, marginBottom: 8 },
    card: {
        flex: 1, borderRadius: 10, padding: 14,
        alignItems: 'center', elevation: 2,
    },
    cardNum:   { color: '#fff', fontSize: 15, fontWeight: 'bold', textAlign: 'center' },
    cardLabel: { color: '#fff', fontSize: 11, marginTop: 4, textAlign: 'center' },
    featureRow: { flexDirection: 'row', marginHorizontal: 16, gap: 10, marginBottom: 4 },
    featureBtn: {
        flex: 1, backgroundColor: '#fff', borderRadius: 8,
        padding: 12, alignItems: 'center', elevation: 2,
        borderWidth: 1, borderColor: '#e0e0e0',
    },
    featureIcon: {
        width: 36, height: 36, backgroundColor: '#d0d0d0',
        borderRadius: 4, marginBottom: 6,
    },
    featureBtnText: { fontSize: 11, fontWeight: '600', color: '#2c3e50' },
    addBtn: {
        marginHorizontal: 16,
        backgroundColor: '#5b9bd5',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
        elevation: 2,
        marginBottom: 4,
    },
    addBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
    paletteRow: { flexDirection: 'row', marginHorizontal: 16, gap: 10, marginBottom: 4 },
    paletteBox: {
        flex: 1, borderRadius: 8, paddingVertical: 12,
        alignItems: 'center', elevation: 2,
    },
    paletteText: { color: '#fff', fontSize: 11, fontWeight: '700' },
    welcome: { textAlign: 'center', color: '#7f8c8d', marginVertical: 16, fontSize: 13 },
});