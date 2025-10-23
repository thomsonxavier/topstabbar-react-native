import React from "react";
import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";
import GlobalHeader from "../_components/GlobalHeader";
import GlobalSearchBar from "../_components/GlobalSearchBar";
import TopTabNavigator from "./(tabs)/_layout";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  tabContainer: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
});

export default function index() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A1628" />

      <GlobalHeader userName="Katty" location="Coimbatore, India" />

      <GlobalSearchBar />

      <View style={styles.tabContainer}>
        <TopTabNavigator />
      </View>
    </SafeAreaView>
  );
}
