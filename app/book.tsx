import { useState } from "react";
import { Text, View, TextInput, Pressable } from "react-native";
import { Page, s, Button } from "../src/ui";
import {
  day,
  pretty,
  findTable,
  times,
  confirm,
  read,
  canOrder,
  Booking,
  total,
} from "../src/booking";
import { dishes, money } from "../src/menu";
import { router } from "expo-router";
import { Summary } from "../src/Summary";

export default function Book() {
  const [index, setIndex] = useState(1);
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(4);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [available, setAvailable] = useState(false);
  const [done, setDone] = useState<Booking>();
  const [busy, setBusy] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [counts, setCounts] = useState(dishes.map(() => 0));
  const items = dishes
    .map((item, i) => ({ item, quantity: counts[i] }))
    .filter((line) => line.quantity > 0);
  function change(i: number, delta: number) {
    setCounts((old) =>
      old.map((n, j) => (j === i ? Math.max(0, n + delta) : n)),
    );
  }
  const r = {
    date: day(index),
    time,
    guests,
    customer: { name: name.trim(), phone: phone.trim() },
  };
  function reset() {
    setAvailable(false);
    setError("");
  }
  async function check() {
    reset();
    if (
      !name.trim() ||
      !/^\+?[\d ()-]+$/.test(phone.trim()) ||
      !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))
    ) {
      setError("Enter your name and a phone number with 7–15 digits.");
      return;
    }
    setBusy(true);
    try {
      const list = await read();
      if (findTable(r, list)) setAvailable(true);
      else {
        const other = times
          .filter((t) => findTable({ ...r, time: t }, list))
          .sort(
            (a, b) =>
              Math.abs(parseInt(a) - parseInt(time)) -
              Math.abs(parseInt(b) - parseInt(time)),
          );
        setError(
          "Unavailable. " +
            (other.length
              ? "Try " + other.slice(0, 2).join(" or ")
              : "Choose another date."),
        );
      }
    } catch {
      setError("Could not read bookings. Try again.");
    } finally {
      setBusy(false);
    }
  }
  async function finish() {
    setBusy(true);
    try {
      setDone(await confirm(r, ordering ? items : []));
    } catch {
      reset();
      setOrdering(false);
      setError("Could not reserve this slot. Check availability again.");
    } finally {
      setBusy(false);
    }
  }
  if (done)
    return (
      <Page key="done" title="Booking confirmed">
        <Summary b={done} />
        <Button label="My Bookings" press={() => router.replace("/bookings")} />
      </Page>
    );
  if (ordering)
    return (
      <Page key="order" title="Pre-order">
        <Text style={s.h}>
          {pretty(r.date)} · {time} · {guests} guests
        </Text>
        <Text style={s.body}>Order at least 2 hours before arrival.</Text>
        {dishes.map((d, i) => (
          <View style={s.card} key={d.name}>
            <View style={s.row}>
              <Text style={s.h}>{d.name}</Text>
              <Text style={s.body}>{money(d.priceUZS)}</Text>
            </View>
            <View style={s.row}>
              <Button
                light
                label="−"
                disabled={busy || !counts[i]}
                press={() => change(i, -1)}
              />
              <Text style={s.h}>{counts[i]}</Text>
              <Button
                light
                label="+"
                disabled={busy}
                press={() => change(i, 1)}
              />
            </View>
          </View>
        ))}
        <Text style={s.h}>Total {money(total(items))}</Text>
        <Button
          label="Confirm booking"
          disabled={!items.length || busy}
          press={finish}
        />
        <Button
          light
          label="Back to table"
          disabled={busy}
          press={() => setOrdering(false)}
        />
      </Page>
    );
  return (
    <Page key="table" title="Book a table">
      <View style={s.row}>
        <Button
          label="‹"
          light
          disabled={!index || busy}
          press={() => {
            reset();
            setIndex(index - 1);
          }}
        />
        <Text style={s.h}>{pretty(r.date)}</Text>
        <Button
          label="›"
          light
          disabled={index === 6 || busy}
          press={() => {
            reset();
            setIndex(index + 1);
          }}
        />
      </View>
      <View style={s.row}>
        <Button
          label="−"
          light
          disabled={guests === 1 || busy}
          press={() => {
            reset();
            setGuests(guests - 1);
          }}
        />
        <Text style={s.h}>
          {guests} {guests === 1 ? "guest" : "guests"}
        </Text>
        <Button
          label="+"
          light
          disabled={guests === 6 || busy}
          press={() => {
            reset();
            setGuests(guests + 1);
          }}
        />
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {times.map((t) => (
          <Pressable
            key={t}
            disabled={busy}
            onPress={() => {
              reset();
              setTime(t);
            }}
            style={{
              width: "23%",
              borderRadius: 12,
              paddingVertical: 14,
              backgroundColor: t === time ? "#124d40" : "#e4eee6",
            }}
          >
            <Text
              style={{
                textAlign: "center",
                fontSize: 17,
                color: t === time ? "white" : "#124d40",
              }}
            >
              {t}
            </Text>
          </Pressable>
        ))}
      </View>
      <TextInput
        style={s.field}
        editable={!busy}
        placeholder="Name"
        value={name}
        onChangeText={(v) => {
          reset();
          setName(v);
        }}
      />
      <TextInput
        style={s.field}
        editable={!busy}
        placeholder="Phone"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={(v) => {
          reset();
          setPhone(v);
        }}
      />
      {!!error && <Text style={[s.body, { color: "#992e1c" }]}>{error}</Text>}
      {!available ? (
        <Button label="Check availability" disabled={busy} press={check} />
      ) : (
        <>
          <Text style={s.h}>Table available · {time}</Text>
          {canOrder(r) ? (
            <Button
              label="Pre-order"
              disabled={busy}
              press={() => setOrdering(true)}
            />
          ) : (
            <Text style={s.body}>Pre-orders close 2 hours before arrival.</Text>
          )}
          <Button
            light
            label="Confirm table only"
            disabled={busy}
            press={finish}
          />
        </>
      )}
    </Page>
  );
}
