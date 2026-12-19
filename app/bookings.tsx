import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { router } from "expo-router";
import { Page, s, Button } from "../src/ui";
import { Booking, read, save } from "../src/booking";
import { Summary } from "../src/Summary";

export default function Bookings() {
  const [list, setList] = useState<Booking[]>();
  const [pending, setPending] = useState<number>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    read()
      .then(setList)
      .catch(() => setError("Could not load bookings."));
  }, []);
  async function cancel(number: number) {
    setBusy(true);
    try {
      const updated = await read();
      const b = updated.find((x) => x.number === number);
      if (b) b.status = "cancelled";
      await save(updated);
      setList(updated);
      setPending(undefined);
      setError("");
    } catch {
      setError("Cancellation failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Page title="My Bookings">
      {!!error && <Text style={s.body}>{error}</Text>}
      {list?.length === 0 && (
        <Text style={s.body}>No bookings on this device yet.</Text>
      )}
      {list?.map((b) => (
        <View key={b.number} style={{ gap: 8 }}>
          <Summary b={b} />
          {b.status === "confirmed" &&
            (pending === b.number ? (
              <>
                <Button
                  disabled={busy}
                  label="Yes, cancel"
                  press={() => cancel(b.number)}
                />
                <Button
                  disabled={busy}
                  light
                  label="Keep booking"
                  press={() => setPending(undefined)}
                />
              </>
            ) : (
              <Button
                disabled={busy}
                light
                label="Cancel booking"
                press={() => setPending(b.number)}
              />
            ))}
        </View>
      ))}
      <Button label="Book a table" press={() => router.push("/book")} />
    </Page>
  );
}
