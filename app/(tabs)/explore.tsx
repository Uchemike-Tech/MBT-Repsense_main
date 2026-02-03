import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { StyleSheet, View } from 'react-native';

export default function RecordsScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="trophy.fill"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Personal Records</ThemedText>
      </ThemedView>
      <ThemedText>Your all-time best lifts.</ThemedText>

      <View style={styles.listContainer}>
        <RecordItem exercise="Bench Press" weight="225 lbs" date="Oct 12, 2025" />
        <RecordItem exercise="Squat" weight="315 lbs" date="Nov 05, 2025" />
        <RecordItem exercise="Deadlift" weight="405 lbs" date="Dec 20, 2025" />
        <RecordItem exercise="Overhead Press" weight="135 lbs" date="Jan 15, 2026" />
      </View>
    </ParallaxScrollView>
  );
}

function RecordItem({ exercise, weight, date }: { exercise: string, weight: string, date: string }) {
  return (
    <ThemedView style={styles.item}>
      <View>
        <ThemedText type="defaultSemiBold" style={styles.exerciseName}>{exercise}</ThemedText>
        <ThemedText style={styles.date}>{date}</ThemedText>
      </View>
      <ThemedText type="title" style={styles.weight}>{weight}</ThemedText>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  listContainer: {
    gap: 16,
    marginTop: 16,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(150,150,150,0.1)'
  },
  exerciseName: {
    fontSize: 18,
  },
  date: {
    fontSize: 12,
    opacity: 0.6,
  },
  weight: {
    color: '#FF4500',
  }
});
