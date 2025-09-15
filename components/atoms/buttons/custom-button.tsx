import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

interface ButtonProps {
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const CustomButton: React.FC<ButtonProps> = ({
  label,
  icon,
  onPress,
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <ThemedView style={styles.circleWrapper}>
        <LinearGradient
          colors={["#85d0ff44", "#c692ff45"]}
          style={styles.outerCircle}
        >
          <ThemedView style={styles.whitePadding}>
            <LinearGradient
              colors={["#85d0ff", "#c692ff"]}
              style={styles.innerCircle}
            />
          </ThemedView>
        </LinearGradient>
      </ThemedView>

      <ThemedText type="subtitle" style={[styles.text, textStyle]}>
        {label}
      </ThemedText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    paddingVertical: 13,
    borderRadius: 8,
    width: "100%",
  },
  icon: {
    marginRight: 8,
  },
  text: {
    color: "black",
  },
  circleWrapper: {
    marginRight: 10,
    backgroundColor: "transparent",
  },
  outerCircle: {
    width: 36,
    height: 36,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  whitePadding: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  innerCircle: {
    width: 22,
    height: 22,
    borderRadius: 18,
  },
  shadowCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0,0,0,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
});

export default CustomButton;
