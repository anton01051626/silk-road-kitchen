import { Image, Text } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Page, Button, s } from "../src/ui";
import { dishes, money } from "../src/menu";
export default function Dish() {
  const { name } = useLocalSearchParams();
  const dish = dishes.find((d) => d.name === name) ?? dishes[0];
  return (
    <Page title={dish.name}>
      <Image source={dish.photo} style={s.photo} />
      <Text style={s.h}>
        {money(dish.priceUZS)} · {dish.prepMinutes} min
      </Text>
      <Text style={s.body}>{dish.description}</Text>
      <Button label="Book a table" press={() => router.push("/book")} />
      <Button
        light
        label="Back to menu"
        press={() => router.replace("/menu")}
      />
    </Page>
  );
}
