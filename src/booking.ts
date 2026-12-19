import Storage from "@react-native-async-storage/async-storage";
export type Customer = { name: string; phone: string };
export type Table = { number: number; seats: number };
export type Request = {
  date: string;
  time: string;
  guests: number;
  customer: Customer;
};
import type { MenuItem } from "./menu";
export type OrderItem = { item: MenuItem; quantity: number };
type PreOrder = { items: OrderItem[]; total: number; start: string };
export type Booking = Request & {
  number: number;
  table: Table;
  status: "requested" | "confirmed" | "cancelled";
  order?: PreOrder;
};
export function total(items: OrderItem[]) {
  return items.reduce(
    (sum, line) => sum + line.quantity * line.item.priceUZS,
    0,
  );
}
export function canOrder(r: Request) {
  return arrival(r) - Date.now() >= 120 * 60000;
}
function ticket(r: Request, items: OrderItem[]): PreOrder {
  const minutes = Math.max(...items.map((line) => line.item.prepMinutes));
  const start = new Date(arrival(r) - minutes * 60000)
    .toTimeString()
    .slice(0, 5);
  return { items, total: total(items), start };
}
const tables = [2, 4, 6].map((seats, i) => ({ number: i + 1, seats }));
export const times = Array.from({ length: 12 }, (_, i) => i + 11 + ":00");
export function day(i: number) {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function pretty(date: string) {
  return new Date(date + "T12:00").toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
export function arrival(r: Request) {
  return new Date(r.date + "T" + r.time + ":00").getTime();
}
export function findTable(r: Request, list: Booking[]) {
  if (arrival(r) <= Date.now()) return undefined;
  return tables.find(
    (t) =>
      t.seats >= r.guests &&
      !list.some(
        (b) =>
          b.status !== "cancelled" &&
          b.table.number === t.number &&
          b.date === r.date &&
          b.time === r.time,
      ),
  );
}
const key = "silk-road-v1";
export async function read(): Promise<Booking[]> {
  return JSON.parse((await Storage.getItem(key)) ?? "[]");
}
export async function save(list: Booking[]) {
  await Storage.setItem(key, JSON.stringify(list));
}
export async function confirm(r: Request, items: OrderItem[] = []) {
  const list = await read();
  const table = findTable(r, list);
  if (!table) throw Error("Slot unavailable. Check another time.");
  const b: Booking = {
    ...r,
    number: 1001 + list.length,
    table,
    status: "requested",
  };
  if (items.length) {
    if (!canOrder(r)) throw Error("Too late to pre-order.");
    b.order = ticket(r, items);
  }
  b.status = "confirmed";
  await save([b, ...list]);
  return b;
}
