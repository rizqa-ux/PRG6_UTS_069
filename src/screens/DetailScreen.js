import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity,
    StyleSheet, ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { API } from '../config/api';

const JENIS_OPTIONS = ['Sapi', 'Domba', 'Kambing'];

export default function DetailScreen({ route, navigation }) {
    const { hewan, mode } = route.params || {};
    const isCreate = mode === 'create';

    const [pemilik,  setPemilik]  = useState(hewan?.pemilikHewan  ?? '');
    const [jenis,    setJenis]    = useState(hewan?.jenisHewan     ?? 'Sapi');
    const [kandang,  setKandang]  = useState(hewan?.kandangHewan   ?? '');
    const [berat,    setBerat]    = useState(hewan?.beratHewan     ? String(hewan.beratHewan) : '');
    const [loading,  setLoading]  = useState(false);

    const hitungHarga = () => {
        const b = parseInt(berat) || 0;
        if (jenis === 'Sapi')    return b * 10000;
        if (jenis === 'Domba')   return b * 7500;
        if (jenis === 'Kambing') return b * 6000;
        return 0;
    };

    const handleCreate = async () => {
        if (!pemilik || !jenis || !kandang || !berat) {
            Alert.alert('Validasi', 'Semua field harus diisi!');
            return;
        }
        setLoading(true);
        try {
            const res = await fetch(API.create, {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    pemilikHewan: pemilik,
                    jenisHewan:   jenis,
                    beratHewan:   parseInt(berat),
                    kandangHewan: kandang,
                }),
            });
            if (res.ok) {
                window.alert('Data berhasil ditambahkan!');
                navigation.navigate('Dashboard');
            } else {
                Alert.alert('Gagal', 'Terjadi kesalahan');
            }
        } catch (e) {
            Alert.alert('Error', 'Tidak dapat terhubung ke server');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
    const konfirmasi = window.confirm(`Yakin hapus data ${hewan.pemilikHewan}?`);
    if (!konfirmasi) return;

    setLoading(true);
    try {
        const res = await fetch(API.delete(hewan.idHewan), { method: 'DELETE' });
        if (res.ok) {
            window.alert('Data berhasil dihapus!');
            navigation.goBack();
        } else {
            window.alert('Gagal menghapus data');
        }
    } catch (e) {
        window.alert('Tidak dapat terhubung ke server');
    } finally {
        setLoading(false);
    }
};

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.back}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Farm Apps_069</Text>
            </View>

            <View style={styles.form}>

                {/* ID hanya tampil saat view */}
                {!isCreate && (
                    <View style={styles.field}>
                        <Text style={styles.label}>Id</Text>
                        <TextInput
                            style={[styles.input, styles.readOnly]}
                            value={String(hewan?.idHewan ?? '')}
                            editable={false}
                        />
                    </View>
                )}

                <View style={styles.field}>
                    <Text style={styles.label}>Jenis Hewan</Text>
                    {isCreate ? (
                        <View style={styles.jenisRow}>
                            {JENIS_OPTIONS.map((opt) => (
                                <TouchableOpacity
                                    key={opt}
                                    style={[styles.jenisBtn, jenis === opt && styles.jenisBtnActive]}
                                    onPress={() => setJenis(opt)}>
                                    <Text style={[styles.jenisBtnText, jenis === opt && styles.jenisBtnTextActive]}>
                                        {opt}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    ) : (
                        <TextInput
                            style={[styles.input, styles.readOnly]}
                            value={jenis}
                            editable={false}
                        />
                    )}
                </View>

                <View style={styles.field}>
                    <Text style={styles.label}>Pemilik</Text>
                    <TextInput
                        style={[styles.input, !isCreate && styles.readOnly]}
                        value={pemilik}
                        onChangeText={setPemilik}
                        editable={isCreate}
                        placeholder="Nama pemilik"
                    />
                </View>

                <View style={styles.field}>
                    <Text style={styles.label}>Kandang</Text>
                    <TextInput
                        style={[styles.input, !isCreate && styles.readOnly]}
                        value={kandang}
                        onChangeText={setKandang}
                        editable={isCreate}
                        placeholder="Solo / Jakarta"
                    />
                </View>

                <View style={styles.field}>
                    <Text style={styles.label}>Berat</Text>
                    <TextInput
                        style={[styles.input, !isCreate && styles.readOnly]}
                        value={berat}
                        onChangeText={setBerat}
                        editable={isCreate}
                        keyboardType="numeric"
                        placeholder="Berat dalam kg"
                    />
                </View>

                <View style={styles.field}>
                    <Text style={styles.label}>Harga Rp</Text>
                    <TextInput
                        style={[styles.input, styles.readOnly]}
                        value={
                            isCreate
                                ? hitungHarga().toLocaleString('id-ID')
                                : (hewan?.hargaHewan ?? 0).toLocaleString('id-ID')
                        }
                        editable={false}
                    />
                </View>

                {isCreate ? (
                    <TouchableOpacity
                        style={styles.addBtn}
                        onPress={handleCreate}
                        disabled={loading}>
                        {loading
                            ? <ActivityIndicator color="#fff" />
                            : <Text style={styles.addBtnText}>+ Add Data</Text>
                        }
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity
                        style={styles.deleteBtn}
                        onPress={handleDelete}
                        disabled={loading}>
                        {loading
                            ? <ActivityIndicator color="#fff" />
                            : <Text style={styles.deleteBtnText}>Delete</Text>
                        }
                    </TouchableOpacity>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container:      { flex: 1, backgroundColor: '#f0f4f8' },
    header: {
        backgroundColor: '#2c3e50', padding: 16,
        flexDirection: 'row', alignItems: 'center', gap: 12,
    },
    back:           { color: '#3498db', fontSize: 15 },
    headerTitle:    { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    form:           { margin: 16 },
    field:          { marginBottom: 14 },
    label:          { fontSize: 14, fontWeight: '600', color: '#2c3e50', marginBottom: 6 },
    input: {
        borderWidth: 1, borderColor: '#bdc3c7', borderRadius: 8,
        paddingHorizontal: 12, paddingVertical: 10,
        fontSize: 14, backgroundColor: '#fff',
    },
    readOnly:       { backgroundColor: '#ecf0f1', color: '#7f8c8d' },
    jenisRow:       { flexDirection: 'row', gap: 10 },
    jenisBtn: {
        flex: 1, borderWidth: 1, borderColor: '#bdc3c7',
        borderRadius: 8, paddingVertical: 10, alignItems: 'center',
        backgroundColor: '#fff',
    },
    jenisBtnActive:     { backgroundColor: '#3498db', borderColor: '#3498db' },
    jenisBtnText:       { color: '#7f8c8d', fontWeight: '600' },
    jenisBtnTextActive: { color: '#fff' },
    addBtn: {
        backgroundColor: '#3498db', borderRadius: 10,
        paddingVertical: 14, alignItems: 'center', marginTop: 12,
    },
    addBtnText:    { color: '#fff', fontSize: 16, fontWeight: '700' },
    deleteBtn: {
        backgroundColor: '#e74c3c', borderRadius: 10,
        paddingVertical: 14, alignItems: 'center', marginTop: 12,
    },
    deleteBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});