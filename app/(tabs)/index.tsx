import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useRouter } from 'expo-router';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      {/* Header Section */}
      <ThemedView style={styles.titleContainer}>
        <View>
          <ThemedText type="title">RepSense</ThemedText>
          <ThemedText type="subtitle">Hello, Alex!</ThemedText>
        </View>
        <View style={styles.streakContainer}>
          <IconSymbol name="flame.fill" size={24} color="#FF4500" />
          <ThemedText style={styles.streakText}>12 Day Streak</ThemedText>
        </View>
      </ThemedView>

      {/* Quick Actions (Linking to new screens) */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/rep-counter')}>
          <IconSymbol name="play.circle.fill" size={48} color="#4CAF50" />
          <ThemedText style={styles.actionText}>Start Workout</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/equipment-setup')}>
          <IconSymbol name="dumbbell.fill" size={48} color="#2196F3" />
          <ThemedText style={styles.actionText}>Setup Gear</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/onboarding')}>
          <IconSymbol name="person.crop.circle.fill" size={48} color="#FF9800" />
          <ThemedText style={styles.actionText}>Info</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Daily Goal Card */}
      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Daily Goal</ThemedText>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBarFill, { width: '75%' }]} />
        </View>
        <View style={styles.goalStats}>
          <ThemedText>750 / 1000 reps</ThemedText>
          <ThemedText style={styles.goalSubtext}>250 reps to go!</ThemedText>
        </View>
      </ThemedView>

      {/* Weekly Progress Section */}
      <ThemedText type="subtitle" style={styles.sectionTitle}>Weekly Progress</ThemedText>
      <View style={styles.statsGrid}>
        <StatItem value="5" label="Workouts" trend="+20%" />
        <StatItem value="4.2k" label="Reps" trend="+12%" />
        <StatItem value="12.5t" label="Volume" trend="+8%" />
        <StatItem value="340m" label="Time" />
      </View>

      {/* Active Routine / Focus */}
      <ThemedView style={styles.card}>
        <View style={styles.focusHeader}>
          <ThemedText type="subtitle">Chest Day Focus</ThemedText>
          <ThemedText style={styles.highlightText}>80% Done</ThemedText>
        </View>
        <ThemedText style={styles.routineContext}>Personal routine: Hypertrophy Phase 1</ThemedText>
      </ThemedView>

    </ParallaxScrollView>
  );
}

function StatItem({ value, label, trend }: { value: string; label: string; trend?: string }) {
  return (
    <ThemedView style={styles.statItem}>
      <ThemedText type="defaultSemiBold" style={styles.statValue}>{value}</ThemedText>
      <ThemedText style={styles.statLabel}>{label}</ThemedText>
      {trend && <ThemedText style={styles.trendText}>{trend}</ThemedText>}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 69, 0, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  streakText: {
    color: '#FF4500',
    fontWeight: '600',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  actionButton: {
    alignItems: 'center',
    gap: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(150, 150, 150, 0.1)', // Subtle card background
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(150, 150, 150, 0.2)',
  },
  progressBarContainer: {
    height: 12,
    backgroundColor: 'rgba(150, 150, 150, 0.3)',
    borderRadius: 6,
    marginVertical: 12,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#4CAF50', // Goal Green
    borderRadius: 6,
  },
  goalStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  goalSubtext: {
    opacity: 0.7,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statItem: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 24,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    textTransform: 'uppercase',
  },
  trendText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  focusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  highlightText: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  routineContext: {
    opacity: 0.7,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
