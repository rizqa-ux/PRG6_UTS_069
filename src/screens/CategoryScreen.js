// src/screens/CategoryScreen.js
// Digunakan untuk Sapi, Domba, dan Kambing
// Cara pakai di AppNavigator:
//   <Stack.Screen name="Sapi"    children={(props) => <CategoryScreen {...props} kategori="Sapi"    sortBy="pemilikHewan" sortOrder="asc" />} />
//   <Stack.Screen name="Domba"   children={(props) => <CategoryScreen {...props} kategori="Domba"   sortBy="kandangHewan" sortOrder="asc" />} />
//   <Stack.Screen name="Kambing" children={(props) => <CategoryScreen {...props} kategori="Kambing" sortBy="hargaHewan"   sortOrder="desc" />} />

import React, { useEffect, useState } from 'react';
import {
    View, Text, FlatList, TouchableOpacity,
    StyleSheet, ActivityIndicator, Alert,
} from 'react-native';
import { API } from '../config/api';

const SORT_INFO = {
    Sapi:    { label: 'Sapi sort by pemilikHewan asc',    sortBy: 'pemilikHewan', order: 'asc'  },
    Domba:   { label: 'Domba sort by kandangHewan asc',   sortBy: 'kandangHewan', order: 'asc'  },
    Kambing: { label: 'Kambing sort by hargaHewan desc',  sortBy: 'hargaHewan',   order: 'desc' },
};

export default function CategoryScreen({ navigation, kategori }) {
    const [data, setData]       = useState([]);
    const [loading, setLoading] = useState(true);

    const sortInfo = SORT_INFO[kategori] || SORT_INFO['Sapi'];

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', fetchData);
        return unsubscribe;
    }, [navigation]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res  = await fetch(API.getByKategori(kategori));
            const json = await res.json();

            // Sort sesuai ketentuan soal
            const sorted = [...json].sort((a, b) => {
                const valA = a[sortInfo.sortBy];
                const valB = b[sortInfo.sortBy];
                if (sortInfo.order === 'asc') {
                    return String(valA).localeCompare(String(valB));
                } else {
                    return Number(valB) - Number(valA);
                }
            });

            setData(sorted);
        } catch (e) {
            Alert.alert('Error', `Gagal memuat data ${kategori}`);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#3498db" />
            </View>
        );
    }

    return (
        <View style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.back}>◀</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Category</Text>
            </View>

            {/* List */}
            <FlatList
                data={data}
                keyExtractor={(item) => item.idHewan.toString()}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <Text style={styles.empty}>Belum ada data {kategori}.</Text>
                }
                renderItem={({ item, index }) => (
                    <TouchableOpacity
                        style={styles.row}
                        onPress={() => navigation.navigate('Detail', { hewan: item, mode: 'view' })}>
                        <Text style={styles.rowNumber}>{index + 1}</Text>
                        <View style={styles.rowContent}>
                            <Text style={styles.rowName}>{item.pemilikHewan}</Text>
                            <Text style={styles.rowSub}>{item.kandangHewan}</Text>
                            <Text style={styles.rowSub}>
                                $ {(item.hargaHewan ?? 0).toLocaleString('id-ID')}
                            </Text>
                        </View>
                    </TouchableOpacity>
                )}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container:   { flex: 1, backgroundColor: '#fff' },
    centered:    { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: {
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    back:        { fontSize: 20, color: '#2c3e50', fontWeight: 'bold' },
    headerTitle: { fontSize: 17, fontWeight: 'bold', color: '#2c3e50', fontStyle: 'italic' },
    list:        { paddingBottom: 8 },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    rowNumber: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2c3e50',
        width: 28,
        marginTop: 2,
    },
    rowContent: { flex: 1 },
    rowName:    { fontSize: 15, fontWeight: 'bold', color: '#c0392b', textDecorationLine: 'underline' },
    rowSub:     { fontSize: 13, color: '#7f8c8d', marginTop: 2 },
    empty:      { textAlign: 'center', color: '#7f8c8d', marginTop: 40 },
    infoBox: {
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
        padding: 16,
        backgroundColor: '#fff',
    },
    infoTitle: { fontWeight: 'bold', fontSize: 13, color: '#2c3e50', marginBottom: 4 },
    infoText:  { fontSize: 12, color: '#555', lineHeight: 20 },
    infoLink:  { textDecorationLine: 'underline', color: '#2c3e50' },
});