import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { ThemedText } from "../themed-text";

interface Item {
  id: string;
  title: string;
  colour: string;

  image: string;
}

const data: Item[] = [
  {
    id: "1",
    title: "Forest",
    colour: "grey",

    image: "https://picsum.photos/200/300?random=1",
  },
  {
    id: "2",
    title: "Mountain",
    colour: "grey",
    image: "https://picsum.photos/200/300?random=2",
  },
  {
    id: "3",
    title: "River",
    colour: "grey",
    image: "https://picsum.photos/200/300?random=3",
  },
  {
    id: "4",
    title: "Desert",
    colour: "grey",
    image: "https://picsum.photos/200/300?random=4",
  },
];

const HorizontalList = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isSelected = selectedId === item.id;

          return (
            <TouchableOpacity onPress={() => setSelectedId(item.id)}>
              <View
                style={[
                  styles.card,
                  { backgroundColor: item.colour },
                  isSelected && styles.selectedCard,
                ]}
              >
                <Image source={{ uri: item.image }} style={styles.image} />
                <ThemedText type="tiny" style={{ marginBottom: 8 }}>
                  {item.title}
                </ThemedText>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  card: {
    alignItems: "center",
    marginHorizontal: 10,
    borderRadius: 10,
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 8,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: "white",
  },
});

export default HorizontalList;
