import { StyleSheet } from "react-native";

import CustomButton from "@/components/atoms/buttons/custom-button";
import AddImageCard from "@/components/molecules/AddImageCard";
import HorizontalList from "@/components/molecules/HorizontalList";
import SettingsList from "@/components/molecules/SettingCard";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

const data = [
  { id: "1", label: "Size", value: "1089 x 1920 px" },
  { id: "2", label: "Color", value: "Foods and beverage" },
];

export default function HomeScreen() {
  return (
    <ThemedView style={[styles.HeadPadding, { paddingTop: 17, gap: 0 }]}>
      <ThemedView style={styles.content}>
        <ThemedView>
          <ThemedText type="title">
            What type of poster do you want to create?
          </ThemedText>
        </ThemedView>
        <HorizontalList />
        <AddImageCard />
        <ThemedView style={styles.stepContainer}>
          <ThemedText style={styles.settingText}>Settings</ThemedText>
          <ThemedView
            style={{
              width: "100%",
              paddingHorizontal: 4,
              backgroundColor: "#161819",
              borderRadius: 8,
              marginBottom: 20,
            }}
          >
            <SettingsList
              data={data}
              onPress={(id) => console.log("Pressed:", id)}
            />
          </ThemedView>
        </ThemedView>
      </ThemedView>
      <ThemedView style={{ marginBottom: "15%" }}>
        <CustomButton
          label="Generate"
          icon="cloud-upload"
          onPress={() => console.log("Pressed Upload")}
        />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  HeadPadding: {
    flex: 1,
    paddingHorizontal: 16,
  },
  settingText: {
    color: "grey",
  },
  content: {
    flex: 1, // pushes bottomButton down
  },
  stepContainer: {
    marginTop: 24,
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
