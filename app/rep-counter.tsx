import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

export default function RepCounterScreen() {
    const router = useRouter();
    const [reps, setReps] = useState(0);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isActive) {
            interval = setInterval(() => {
                // Mock rep counting
                if (Math.random() > 0.7) setReps(r => r + 1);
            }, 2000);
        }
        return () => clearInterval(interval);
    }, [isActive]);

    return (
        <View style={styles.container}>
            {/* Mock Camera View */}
            <View style={styles.cameraView}>
                <ThemedText style={styles.cameraPlaceholder}>Camera Feed Active</ThemedText>
                <ThemedText style={styles.aiStatus}>AI Analyzing Form...</ThemedText>

                {/* Overlay Stats */}
                <View style={styles.overlay}>
                    <View style={styles.counterCircle}>
                        <ThemedText style={styles.repsCount}>{reps}</ThemedText>
                        <ThemedText style={styles.repsLabel}>REPS</ThemedText>
                    </View>
                </View>
            </View>

            {/* Controls */}
            <ThemedView style={styles.controls}>
                <View style={styles.statRow}>
                    <StatBox label="Set" value="1" />
                    <StatBox label="Weight" value="135 lbs" />
                    <StatBox label="RPE" value="-" />
                </View>

                {!isActive ? (
                    <TouchableOpacity style={[styles.button, styles.startButton]} onPress={() => setIsActive(true)}>
                        <IconSymbol name="play.fill" size={32} color="white" />
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity style={[styles.button, styles.stopButton]} onPress={() => setIsActive(false)}>
                        <IconSymbol name="stop.fill" size={32} color="white" />
                    </TouchableOpacity>
                )}

                <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
                    <ThemedText style={styles.closeText}>End Session</ThemedText>
                </TouchableOpacity>
            </ThemedView>
        </View>
    );
}

function StatBox({ label, value }: { label: string, value: string }) {
    return (
        <View style={styles.statBox}>
            <ThemedText style={styles.statLabel}>{label}</ThemedText>
            <ThemedText type="defaultSemiBold" style={styles.statValue}>{value}</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    cameraView: {
        flex: 1,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    cameraPlaceholder: {
        color: 'rgba(255,255,255,0.3)',
    },
    aiStatus: {
        position: 'absolute',
        top: 60,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        color: '#4CAF50',
        fontWeight: 'bold',
    },
    overlay: {
        position: 'absolute',
        bottom: 40,
        alignItems: 'center',
    },
    counterCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: '#FF4500',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    repsCount: {
        fontSize: 48,
        fontWeight: 'bold',
        color: 'white',
    },
    repsLabel: {
        fontSize: 14,
        color: '#FF4500',
        fontWeight: 'bold',
    },
    controls: {
        height: 250,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    statRow: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    statBox: {
        alignItems: 'center',
    },
    statLabel: {
        fontSize: 12,
        opacity: 0.7,
    },
    statValue: {
        fontSize: 20,
    },
    button: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    startButton: {
        backgroundColor: '#4CAF50',
    },
    stopButton: {
        backgroundColor: '#f44336',
    },
    closeButton: {
        padding: 10,
    },
    closeText: {
        opacity: 0.7,
    }
});
