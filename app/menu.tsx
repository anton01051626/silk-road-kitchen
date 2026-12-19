import { Text, View, Image, Pressable } from "react-native";
import { router } from "expo-router";
import { Page, Button, s } from "../src/ui";
import { dishes, money } from "../src/menu";
export default function Menu() {
  return (
    <Page title="Menu">
      {[...new Set(dishes.map((d) => d.category))].map((category) => (
        <View key={category} style={{ gap: 10 }}>
          <Text style={s.tag}>{category}</Text>
          {dishes
            .filter((d) => d.category === category)
            .map((d) => (
              <Pressable
                key={d.name}
                style={[s.row, s.card]}
                onPress={() =>
                  router.push({ pathname: "/dish", params: { name: d.name } })
                }
              >
                <Image
                  source={d.photo}
                  style={{ width: 90, height: 96, borderRadius: 14 }}
                />
                <View style={{ flex: 1, gap: 6 }}>
                  <Text style={s.h}>{d.name}</Text>
                  <Text style={s.body}>{money(d.priceUZS)}</Text>
                </View>
                <Text style={s.h}>›</Text>
              </Pressable>
            ))}
        </View>
      ))}
      <Button label="Book a table" press={() => router.push("/book")} />
    </Page>
  );
}
