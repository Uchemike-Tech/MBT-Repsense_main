import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, TouchableOpacity } from 'react-native';

export default function EquipmentSetupScreen() {
    const router = useRouter();

    const [equipment, setEquipment] = useState({
        dumbbells: true,
        barbell: false,
        kettlebells: false,
        pullUpBar: false,
        bench: false,
        resistanceBands: true
    });

    const toggleSwitch = (key: keyof typeof equipment) => {
        setEquipment(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.header}>What equipment do you have?</ThemedText>
            <ThemedText style={styles.subHeader}>We'll customize your workouts based on your gear.</ThemedText>

            <ScrollView style={styles.list}>
                {Object.entries(equipment).map(([key, value]) => (
                    <ThemedView key={key} style={styles.item}>
                        <ThemedText style={styles.label}>
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </ThemedText>
                        <Switch
                            value={value}
                            onValueChange={() => toggleSwitch(key as keyof typeof equipment)}
                            trackColor={{ false: '#767577', true: '#FF4500' }}
                            thumbColor={value ? '#f4f3f4' : '#f4f3f4'}
                        />
                    </ThemedView>
                ))}
            </ScrollView>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.replace('/(tabs)')}
            >
                <ThemedText style={styles.buttonText}>Complete Setup</ThemedText>
            </TouchableOpacity>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        paddingTop: 60,
    },
    header: {
        marginBottom: 8,
    },
    subHeader: {
        opacity: 0.7,
        marginBottom: 32,
    },
    list: {
        flex: 1,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(150,150,150,0.1)',
    },
    label: {
        fontSize: 18,
    },
    button: {
        backgroundColor: '#FF4500',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 24,
        marginTop: 24,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
