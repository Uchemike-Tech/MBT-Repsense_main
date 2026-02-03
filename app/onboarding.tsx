import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useRouter } from 'expo-router';
import { StyleSheet, TouchableOpacity } from 'react-native';

export default function OnboardingScreen() {
    const router = useRouter();

    return (
        <ThemedView style={styles.container}>
            <View style={styles.content}>
                <IconSymbol name="flame.fill" size={80} color="#FF4500" />
                <ThemedText type="title" style={styles.title}>Welcome to RepSense</ThemedText>
                <ThemedText style={styles.subtitle}>
                    Your smart fitness companion. Track reps, analyze form, and crush your goals with AI.
                </ThemedText>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push('/equipment-setup')}
                >
                    <ThemedText style={styles.buttonText}>Get Started</ThemedText>
                </TouchableOpacity>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
    },
    content: {
        alignItems: 'center',
        gap: 24,
    },
    title: {
        fontSize: 32,
        textAlign: 'center',
    },
    subtitle: {
        textAlign: 'center',
        opacity: 0.7,
        fontSize: 16,
        lineHeight: 24,
    },
    button: {
        backgroundColor: '#FF4500',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 24,
        marginTop: 24,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
