import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

const AddImageCard: React.FC = () => {
  return (
    <ThemedView style={styles.square}>
      <ThemedText style={styles.text}>
        stunning promotional image of a deliciously decorated cake, emphasizing
        its layers, frosting, and toppings in an enticing setting{" "}
      </ThemedText>

      <TouchableOpacity style={styles.iconButton}>
        <MaterialCommunityIcons name="image-plus" size={24} color="white" />
      </TouchableOpacity>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  square: {
    width: "100%",
    padding: 20,
    paddingRight: 100,
    height: 200,
    backgroundColor: "#161819",
    borderRadius: 12,
    position: "relative",
  },
  text: {
    fontSize: 16,
    fontWeight: "400",
  },
  iconButton: {
    position: "absolute",
    bottom: 8,
    right: 8,
    borderRadius: 20,
    padding: 6,
    elevation: 3,
  },
});

export default AddImageCard;
