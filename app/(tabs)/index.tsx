import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Circle, Svg } from 'react-native-svg';

// Constants from HTML
const COLORS = {
  primary: '#256af4',
  backgroundDark: '#101622',
  cardBg: 'rgba(255, 255, 255, 0.05)',
  textGray: '#9ca3af',
  success: '#34d399', // emerald-400
  white: '#ffffff',
  orange: '#f97316',
};

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Top App Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.push('/onboarding')} style={styles.profileThumbContainer}>
            <Image
              source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBjK0dk332VAdlHE-olB8ZX9movpDVtIiZl7M5uGGVSFcsL3mx6T5okEkxab-DIMpjeFA1k53R2IaADa1gR6XNkEtGLzeE8nZ2MMPvzdetUtI0SYxBwHrkSasiLPzBJ4AMxkmVPiTkAWnLCiZNauBBQ0zi-k0jDyPqMiXQ66RhQsMLG6gx5D-SEfyJ5EdLRuA4OgmcNr3DQvWg2EpiDLP5kR7pCUsFRYO3ovrqI682LviFCs0j02rZG2wH2RbYLgpzpWrY-zyYoW4" }}
              style={styles.profileThumb}
            />
          </TouchableOpacity>
          <ThemedText style={styles.appTitle}>RepSense</ThemedText>
          <TouchableOpacity style={styles.iconButton}>
            <IconSymbol name="bell.fill" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image
            source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjKpFtO7CWd8P3lB8zKLsPdhOPgyasWYpByapVTKt6Qj_MNopZ64iuTFgVCTS7exALtXzWLYKidqjX5TH3LQlfRFHES03RdCd91hdL32rR6zTiVUF53jKPoZBQnxUOOlmocdE5edv2dZNOXtJTbQJ4oEM9KynKq95bagDfV1JRzXaS9RDKnf3X1OzC_Jg1pyiymkyxUCmgfHVqE9BRD-DXYGszy3QYm5VSPAoAEybxbQ8pXhLqW_ba85omvOLzbf6uTX4GmVAIiPY" }}
            style={styles.profileLarge}
          />
          <View style={styles.greetingContainer}>
            <ThemedText style={styles.greetingText}>Hello, Alex!</ThemedText>
            <View style={styles.streakRow}>
              <ThemedText style={styles.streakText}>12 Day Streak</ThemedText>
              <IconSymbol name="flame.fill" size={20} color={COLORS.orange} />
            </View>
          </View>
        </View>

        {/* Daily Progress Circular Card */}
        <View style={styles.card}>
          <View style={styles.dailyGoalContent}>
            <View style={styles.goalInfo}>
              <ThemedText style={styles.label}>DAILY GOAL</ThemedText>
              <View style={styles.goalStatsRow}>
                <ThemedText style={styles.goalValue}>750</ThemedText>
                <ThemedText style={styles.goalTotal}> / 1000 reps</ThemedText>
              </View>
              <ThemedText style={styles.goalSub}>250 reps to go!</ThemedText>
            </View>

            {/* Circular Progress */}
            <View style={styles.progressCircleContainer}>
              <Svg height="100" width="100" viewBox="0 0 100 100">
                <Circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                  fill="transparent"
                />
                <Circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke={COLORS.primary}
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.75)}`}
                  strokeLinecap="round"
                  rotation="-90"
                  origin="50, 50"
                />
              </Svg>
              <View style={styles.percentageContainer}>
                <ThemedText style={styles.percentageText}>75%</ThemedText>
              </View>
            </View>
          </View>
        </View>

        {/* Start Workout Button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => router.push('/rep-counter')}
          activeOpacity={0.8}
        >
          <IconSymbol name="play.circle.fill" size={32} color="white" />
          <ThemedText style={styles.startButtonText}>START NEW WORKOUT</ThemedText>
        </TouchableOpacity>

        {/* Weekly Progress Header */}
        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Weekly Progress</ThemedText>
          <TouchableOpacity onPress={() => router.push('/explore')}>
            <ThemedText style={styles.viewAll}>View All</ThemedText>
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.grid}>
          <StatCard
            icon="scalemass.fill"
            label="WORKOUTS"
            value="5"
            trend="+20%"
            isGood={true}
          />
          <StatCard
            icon="list.bullet"
            label="TOTAL REPS"
            value="4.2k"
            trend="+12%"
            isGood={true}
          />
          <StatCard
            icon="chart.bar.fill"
            label="VOLUME"
            value="12.5t"
            trend="+8%"
            isGood={true}
          />
          <StatCard
            icon="clock.fill"
            label="DURATION"
            value="340m"
            trend="Avg session"
            isGood={false}
            isNeutral={true}
          />
        </View>

        {/* Focus Card */}
        <View style={[styles.card, styles.focusCard]}>
          <View style={styles.focusHeader}>
            <ThemedText style={styles.focusTitle}>Chest Day Focus</ThemedText>
            <ThemedText style={styles.focusPercent}>80% Done</ThemedText>
          </View>
          <View style={styles.linearProgressBg}>
            <View style={[styles.linearProgressFill, { width: '80%' }]} />
          </View>
          <ThemedText style={styles.focusSub}>Personal routine: Hypertrophy Phase 1</ThemedText>
        </View>

        {/* Bottom Padding for Tab Bar */}
        <View style={{ height: 100 }} />

      </ScrollView>
    </View>
  );
}

function StatCard({ icon, label, value, trend, isGood, isNeutral }: any) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statHeader}>
        <IconSymbol name={icon} size={20} color={COLORS.primary} />
        <ThemedText style={styles.statLabel}>{label}</ThemedText>
      </View>
      <ThemedText style={styles.statValue}>{value}</ThemedText>
      <View style={styles.trendRow}>
        {!isNeutral && <IconSymbol name="arrow.up.right" size={12} color={COLORS.success} />}
        <ThemedText style={[styles.trendText, isNeutral && { color: COLORS.textGray }]}>
          {trend}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundDark,
    paddingTop: 50, // Safe Area approx
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  profileThumbContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: COLORS.primary,
    padding: 2,
  },
  profileThumb: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  appTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
  },
  profileLarge: {
    width: 80,
    height: 80,
    borderRadius: 16,
  },
  greetingContainer: {
    justifyContent: 'center',
  },
  greetingText: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  streakText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  dailyGoalContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalInfo: {
    gap: 4,
  },
  label: {
    color: COLORS.textGray,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  goalStatsRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  goalValue: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: 'bold',
  },
  goalTotal: {
    color: COLORS.textGray,
    fontSize: 16,
    fontWeight: '400',
  },
  goalSub: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  progressCircleContainer: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentageContainer: {
    position: 'absolute',
  },
  percentageText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  startButton: {
    backgroundColor: COLORS.primary,
    height: 64,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 24,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  startButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  viewAll: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    padding: 16,
    width: (SCREEN_WIDTH - 32 - 16) / 2, // Width minus padding minus gap divided by 2
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  statLabel: {
    color: COLORS.textGray,
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  statValue: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '600',
  },
  focusCard: {
    marginBottom: 80,
  },
  focusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  focusTitle: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 16,
  },
  focusPercent: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  linearProgressBg: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 4,
    width: '100%',
    marginBottom: 12,
    overflow: 'hidden',
  },
  linearProgressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  focusSub: {
    color: COLORS.textGray,
    fontSize: 12,
  },
});
