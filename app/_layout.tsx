import { Slot, router, usePathname } from "expo-router";
import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { s, green } from "../src/ui";

export default function Layout() {
  const path = usePathname();
  const tabs = [
    ["/", "Home"],
    ["/menu", "Menu"],
    ["/bookings", "My Bookings"],
  ] as const;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#e8ebe5" }}>
      <View
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 530,
          alignSelf: "center",
          backgroundColor: "#fcf9f1",
        }}
      >
        <View style={{ flex: 1 }}>
          <Slot />
        </View>
        <View style={[s.row, { gap: 0, backgroundColor: "white" }]}>
          {tabs.map(([url, label]) => (
            <Pressable
              key={url}
              accessibilityRole="tab"
              onPress={() => router.replace(url)}
              style={{
                flex: 1,
                paddingVertical: 21,
                borderTopWidth: 3,
                borderColor: path === url ? green : "white",
              }}
            >
              <Text
                style={{
                  color: path === url ? green : "#686b64",
                  textAlign: "center",
                  fontWeight: "700",
                  fontSize: 15,
                }}
              >
                {label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}
