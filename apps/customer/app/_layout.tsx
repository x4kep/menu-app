import { Text } from "react-native";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";

function TabIcon({ label }: { label: string }) {
  return <Text style={{ fontSize: 22 }}>{label}</Text>;
}

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#D4A574",
          tabBarInactiveTintColor: "#a3a3a3",
          tabBarStyle: {
            backgroundColor: "#ffffff",
            borderTopColor: "#f0f0f0",
            height: 85,
            paddingBottom: 20,
            paddingTop: 8,
          },
          headerStyle: {
            backgroundColor: "#ffffff",
          },
          headerTintColor: "#1a1a1a",
          headerTitleStyle: {
            fontWeight: "700",
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "CVET",
            tabBarLabel: "Home",
            tabBarIcon: () => <TabIcon label="☕" />,
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="menu"
          options={{
            title: "Menu",
            tabBarLabel: "Menu",
            tabBarIcon: () => <TabIcon label="📋" />,
          }}
        />
        <Tabs.Screen
          name="order"
          options={{
            title: "Order",
            tabBarLabel: "Order",
            tabBarIcon: () => <TabIcon label="🛒" />,
          }}
        />
        <Tabs.Screen
          name="rewards"
          options={{
            title: "Rewards",
            tabBarLabel: "Rewards",
            tabBarIcon: () => <TabIcon label="🎁" />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarLabel: "Profile",
            tabBarIcon: () => <TabIcon label="👤" />,
          }}
        />
      </Tabs>
    </>
  );
}
