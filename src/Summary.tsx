import { View, Text } from "react-native";
import { Booking, pretty } from "./booking";
import { money } from "./menu";
import { s } from "./ui";
export function Summary({ b }: { b: Booking }) {
  return (
    <View style={s.card}>
      <Text style={s.tag}>
        Booking #{b.number} · {b.status}
      </Text>
      <Text style={s.h}>
        {pretty(b.date)} · {b.time}
      </Text>
      <Text style={s.body}>
        Table {b.table.number} · {b.guests}{" "}
        {b.guests === 1 ? "guest" : "guests"}
      </Text>
      {b.order && (
        <>
          {b.order.items.map(({ item, quantity }) => (
            <Text style={s.body} key={item.name}>
              {quantity} × {item.name} · {money(quantity * item.priceUZS)}
            </Text>
          ))}
          <Text style={s.h}>Total {money(b.order.total)}</Text>
          {b.status === "confirmed" && (
            <Text style={s.body}>Kitchen start · {b.order.start}</Text>
          )}
        </>
      )}
    </View>
  );
}
