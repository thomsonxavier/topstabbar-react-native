import { useRouter } from "expo-router";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeTabScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.tabScreen}
      contentContainerStyle={styles.tabContent}
    >
      <Text style={styles.tabText}>Home Content</Text>
      <View style={styles.buttonContainer}>
        <Button
          title="Go to Dashboard"
          onPress={() => router.push("/(routes)/(home)/dashboard")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tabScreen: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  tabContent: {
    padding: 20,
    alignItems: "center",
  },
  tabText: {
    fontSize: 20,
    color: "#F1F5F9",
    fontWeight: "700",
    marginBottom: 8,
  },
  buttonContainer: {
    marginTop: 20,
  },
});
