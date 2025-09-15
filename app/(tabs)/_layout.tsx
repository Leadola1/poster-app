import { Tabs, withLayoutContext } from "expo-router";
import React from "react";

import GradientTabIndicator from "@/components/atoms/icons/gradientTabIndicator";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useHeaderHeight } from "@react-navigation/elements";
import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationEventMap,
  MaterialTopTabNavigationOptions,
} from "@react-navigation/material-top-tabs";
import { ParamListBase, TabNavigationState } from "@react-navigation/native";

const { Navigator } = createMaterialTopTabNavigator();

const TopTabs = withLayoutContext<
  MaterialTopTabNavigationOptions,
  typeof Navigator,
  TabNavigationState<ParamListBase>,
  MaterialTopTabNavigationEventMap
>(Navigator);

export default function TabLayout() {
  // const colorScheme = useColorScheme();
  const colorScheme = "dark";
  const headerHeight = useHeaderHeight();
  const activeTintColor = Colors[colorScheme ?? "light"].tint;
  const paddingTop = headerHeight + 10;

  return (
    <ThemedView style={{ flex: 1, paddingTop }}>
      <TopTabs
        screenOptions={{
          tabBarIndicator: (props) => (
            <GradientTabIndicator
              {...props}
              activeTintColor={activeTintColor}
            />
          ),
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          tabBarStyle: { backgroundColor: "transparent" },
          tabBarIndicatorStyle: { backgroundColor: "transparent" },
          tabBarLabelStyle: { fontSize: 16, fontWeight: "600" },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Smart script",
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: "Advanced script",
          }}
        />
      </TopTabs>
    </ThemedView>
  );
}
