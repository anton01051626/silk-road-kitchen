# Tech stack
Use TypeScript with Expo and React Native for Android, iPhone and web. Expo Router provides file routes and a shared tab bar. Use StyleSheet, forest green on cream, 18 pt action text and 56 pt primary buttons.
TypeScript fixtures supply dishes and tables. AsyncStorage keeps JSON bookings after restart on one device. Use fictional contact details for testing. No backend, external kitchen service or cross-device availability.

## Model
See docs/uml/class-diagram.png and sequence-diagram.png. Represent classes as typed records with functions.
- Customer has name and phone. Table has number and seats.
- Booking has number, customer, table, date, time, guests and status (requested, confirmed, cancelled). A request becomes confirmed when accepted.
- Optional PreOrder owns one or more OrderItems with a quantity and MenuItem (name, category, priceUZS, prepMinutes, photo and description).
- Sum quantity × price. Subtract the longest preparation time from arrival, assuming parallel cooking.
- Use device local time in Tashkent. Each table has one booking per hourly slot from 11:00 to 22:00. Offer the next seven dates.

## Run
npm ci, then npx expo start. Press w for web or scan with a compatible Expo Go client. Check with npx tsc --noEmit.
