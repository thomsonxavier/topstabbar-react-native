
import { ScrollView, StyleSheet, Text } from 'react-native';


function WorkoutsTabScreen() {
  return (
    <ScrollView style={styles.tabScreen} contentContainerStyle={styles.tabContent}>
      <Text style={styles.tabText}>Workouts Content</Text>
      <Text style={styles.descText}>Browse and start workouts</Text>
    </ScrollView>
  );
}

export default WorkoutsTabScreen;


const styles = StyleSheet.create({
    tabScreen: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  tabContent: {
    padding: 20,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 20,
    color: '#F1F5F9',
    fontWeight: '700',
    marginBottom: 8,
  },
  descText: {
    fontSize: 16,
    color: '#F1F5F9',
    fontWeight: '500',
  },
});