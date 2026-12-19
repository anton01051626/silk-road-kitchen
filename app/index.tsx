import { Text, Image, View } from "react-native";
import { router } from "expo-router";
import { Page, Button, s } from "../src/ui";
export default function Home() {
  return (
    <Page title="Silk Road Kitchen">
      <Image
        source={require("../assets/restaurant.jpg")}
        style={[s.photo, { height: 280 }]}
        accessibilityLabel="Restaurant dining room"
      />
      <View style={s.row}>
        <Text style={s.h}>Open daily</Text>
        <Text style={s.body}>11:00 – 23:00</Text>
      </View>
      <Text style={s.body}>
        Reserve your table and order ahead. Give our kitchen at least two hours
        for pre-orders.
      </Text>
      <Button label="Book a table" press={() => router.push("/book")} />
      <Button label="View menu" light press={() => router.push("/menu")} />
    </Page>
  );
}
