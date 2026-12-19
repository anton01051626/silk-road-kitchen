# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Lab 13 prototype
Use Node.js LTS with npm. Run `npm ci`, then `npx expo start`. Press **w** for the browser or use a compatible Expo Go client. Type check with `npx tsc --noEmit`.

Use fictional contact details. The sample menu, prices and tables are illustrative. Data stays on this device. No real reservation or kitchen message is sent.

### Try the assignment scenario
1. Choose **Book a table**, select the next Friday at least two hours away, 19:00 and four guests. Enter a test name and 000000000.
2. Check availability and choose **Pre-order**. Add one plov and two garden salads. Check the 81 000 UZS total.
3. Confirm and check the number and 18:00 kitchen start. Open **My Bookings** and refresh.
4. Reserve the same slot for four again. A third attempt should suggest other times. Cancel one booking and retry.

[Home](docs/home.png) · [Pre-order](docs/order.png) · [Confirmation](docs/confirmation.png)

The diagrams in docs are digital design references. Hand-drawn work belongs in docs/wireframes and docs/uml.

### Photos
- [Plov Tashkent](https://commons.wikimedia.org/wiki/File:Plov_Tashkent.jpg) by Ekrem Canli, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), original file.
- Unsplash sample photos of a [restaurant](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4) and a [salad](https://images.unsplash.com/photo-1540420773420-3366772f4999).
