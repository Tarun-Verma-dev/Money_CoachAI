# Rupee — Voice Money Coach

Rupee is an Expo mobile expense tracker with an Express API. The mobile app
stores expenses, payments and budgets on-device with AsyncStorage. Sarvam
handles Hindi/English voice transcription and Gemini powers the AI Coach;
provider credentials stay on the API server.

## Run the Expo app

1. Install Node.js 20 or newer, then install both sets of dependencies:

   ```powershell
   npm install
   npm --prefix mobile install
   ```

2. Create the backend environment file:

   ```powershell
   Copy-Item .env.example .env
   ```

   Add `SARVAM_API_KEY` and `GEMINI_API_KEY` to `.env`. Never put provider keys
   in the mobile app or commit `.env`. `GEMINI_MODEL` defaults to
   `gemini-3.5-flash-lite`; Gemini responses are brief and capped at 120 output
   tokens. Provider quotas and free-tier terms can change. MongoDB routes are
   optional and require `MONGODB_URI`.

3. Start the API and Expo together:

   ```powershell
   npm run dev
   ```

   This starts the Express API on port 3001 and Expo. Follow the Expo terminal
   instructions to open the app in Expo Go or a development build. Android
   emulators use `10.0.2.2` to reach the computer's API; iOS simulators use
   `127.0.0.1`.

4. To use a physical phone, connect it and the computer to the same Wi-Fi.
   Copy `mobile/.env.example` to `mobile/.env` and set
   `EXPO_PUBLIC_API_URL` to the computer's LAN address, for example
   `http://192.168.1.20:3001`. Keep this address local to your network. Local
   HTTP is enabled for development; use HTTPS and tighten cleartext transport
   settings before publishing a production build.

The API listens on `0.0.0.0` by default so a phone can reach it over the LAN.
Set `API_HOST=127.0.0.1` in the root `.env` if you only need simulator/local
access. Do not expose the development server to public networks.

## Deploy the API to Render

The root [render.yaml](./render.yaml) defines a Node web service that runs
`npm run server` and checks `/api/health`. To deploy it:

1. Push the project, including `render.yaml` and `package-lock.json`, to a
   GitHub repository connected to your Render account. Do not commit `.env`.
2. In Render, create a **Blueprint** from that repository and apply the
   `voice-money-coach-api` service.
3. Enter `SARVAM_API_KEY` and `GEMINI_API_KEY` in Render's secret prompts.
   `MONGODB_URI` is optional; the mobile app currently stores its data locally.
4. After the service is live, test `https://<your-service>.onrender.com/api/health`.
   Set `EXPO_PUBLIC_API_URL` in `mobile/.env` to
   `https://<your-service>.onrender.com`, then restart Expo and rebuild the
   mobile app for production.

The free Render plan may spin down when idle. Also, the API currently has no
authentication or rate limiting, so treat this as a demo deployment only:
public endpoints can consume provider quota, and MongoDB must not be connected
until access controls are in place.

## App features

- Bottom navigation for Dashboard, Expenses, Payments and AI Coach.
- Voice or text expense/payment entry, review before saving, and edit drafts.
- Expense history by day, week or month; monthly/category budgets; category
  breakdown, recent daily chart and repeated-small-spend finder.
- Recurring payment reminders scheduled locally for 9 AM, three days before,
  one day before and on the due date. OS notifications can appear while the
  app is closed; full speech playback is available while it is open.
- Hindi/English UI and spoken answers, and CSV sharing.

The app records up to 30 seconds of audio and sends it through the Express API
to Sarvam Saaras v4. The AI Coach sends the user's question and a compact
spending summary through the API to Gemini. Review provider terms and data
policies before sending personal financial information.

The Expo app can also run in a browser with `npm --prefix mobile run web`.
The previous Vite web app remains available separately with `npm run dev:web`;
start `npm run server` in another terminal for its API. It continues using
browser `localStorage`. The native Expo app's on-device data is separate from
the web app, and MongoDB routes are not yet the mobile app's storage backend.

## Checks and exports

```powershell
npm test
npm run build:web
npm run build:mobile
```

For an iOS JavaScript bundle, run `npm --prefix mobile run export:ios`.
