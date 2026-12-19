import {
  ScrollView,
  Pressable,
  Text,
  StyleSheet,
  Platform,
} from "react-native";
import type { ReactNode } from "react";
export const green = "#124d40";
export const s = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    justifyContent: "space-between",
  },
  card: {
    padding: 17,
    borderRadius: 20,
    backgroundColor: "white",
    gap: 12,
    borderWidth: 1,
    borderColor: "#e8e5da",
  },
  tag: {
    color: "#975021",
    letterSpacing: 2,
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  title: {
    fontFamily: Platform.select({
      web: "Georgia",
      ios: "Georgia",
      default: "serif",
    }),
    fontSize: 36,
    fontWeight: "bold",
    color: green,
  },
  h: { fontSize: 21, fontWeight: "700", color: green },
  body: { fontSize: 17, lineHeight: 25, color: "#424d48" },
  photo: { width: "100%", height: 235, borderRadius: 20 },
  field: {
    padding: 14,
    borderRadius: 13,
    fontSize: 18,
    color: green,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#b8c4b8",
    minHeight: 56,
  },
});
export function Page({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={{ padding: 21, paddingTop: 32, gap: 16 }}
    >
      <Text style={s.tag}>
        ✦ Tashkent /{" "}
        {title === "Silk Road Kitchen" ? "Uzbekistan" : "Silk Road Kitchen"}
      </Text>
      <Text style={s.title}>{title}</Text>
      {children}
    </ScrollView>
  );
}
export function Button({
  label,
  press,
  light = false,
  disabled = false,
}: {
  label: string;
  press: () => void;
  light?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={press}
      style={({ pressed }) => ({
        minHeight: 56,
        paddingHorizontal: 12,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 15,
        backgroundColor: light ? "#e4eee6" : green,
        opacity: disabled ? 0.4 : pressed ? 0.7 : 1,
      })}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: light ? green : "white",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
