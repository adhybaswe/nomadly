# Nomadly 🌍✈️

**Nomadly** is a premium lifestyle travel application designed for modern explorers. It helps users discover "Hidden Gems" — unique, off-the-beaten-path destinations — with an editorial-grade user interface.

## ✨ Features

- **🏝️ Immersive Discovery Feed**: Explore curated destinations with high-fidelity imagery and smooth transitions.
- **🔍 Category Browsing**: Filter spots by "Mountains", "Coastal", "Forest", and "Heritage".
- **📅 Booking System**: Seamless booking flow with date selection, guest management, and payment summary.
- **🎒 My Trips**: Manage your upcoming and past adventures in a dedicated tab.
- **💎 The Vault**: Save your favorite spots to a personal wishlist.
- **🔔 Notification Center**: Stay updated on trip status and new discoveries.
- **🌓 Adaptive Theme**: Beautifully crafted Light and Dark modes.

## 🛠️ Tech Stack

- **Framework**: [Expo SDK 52](https://expo.dev)
- **Language**: TypeScript
- **Styling**: [NativeWind v4](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Icons**: Ionicons (@expo/vector-icons)

## 🚀 Getting Started

### Prerequisites

- Node.js & npm/pnpm/yarn installed.
- Expo Go app on your mobile device (iOS/Android) or an Emulator.

### Installation

1. **Clone the repository** (if applicable)

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start -c
   ```
   *Note: The `-c` flag clears the metro bundler cache, recommended for NativeWind.*

4. **Run on Device**
   - Scan the QR code with **Expo Go** (Android) or the **Camera** app (iOS).
   - Press `a` for Android Emulator or `i` for iOS Simulator.

## 📂 Project Structure

```
/app
  ├── (tabs)           # Main tab navigation (Home, Trips, Vault, Profile)
  ├── details/[id].tsx # Dynamic destination detail screen
  ├── booking.tsx      # Booking flow screen
  ├── notifications.tsx# Notification center
  ├── _layout.tsx      # Root layout and theme provider
  └── global.css       # Tailwind directives
/components            # Reusable UI components
/assets                # Images and fonts
```

## 🎨 Design Philosophy

Nomadly emphasizes **"Elegance & Space"**. We use glassmorphism, subtle gradients, and generous whitespace to create a premium feel that puts the content first.

---

*Built with ❤️ by Antigravity AI & Adhy*
