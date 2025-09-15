import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { ThemedText } from "../themed-text";

interface ListItem {
  id: string;
  label: string;
  value: string;
}

interface Props {
  data: ListItem[];
  onPress: (id: string) => void;
}

const SettingsList: React.FC<Props> = ({ data, onPress }) => {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.row} onPress={() => onPress(item.id)}>
          <ThemedText style={styles.label}>{item.label}</ThemedText>
          <View style={styles.right}>
            <ThemedText style={styles.value}>{item.value}</ThemedText>
            <MaterialCommunityIcons
              name="chevron-right"
              size={22}
              color="#888"
            />
          </View>
        </TouchableOpacity>
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: "space-between",
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "white",
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  value: {
    fontSize: 14,
    color: "#666",
  },
  separator: {
    height: 2,
    backgroundColor: "#1c1e1f",
    marginHorizontal: 16,
  },
});

export default SettingsList;
