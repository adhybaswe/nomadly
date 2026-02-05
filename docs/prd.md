# Product Requirements Document: Nomadly
**Project Name:** Nomadly – Premium Travel & Hidden Gems Discovery  
**Author:** Antigravity AI & Adhy  
**Platform:** iOS & Android (Cross-platform via Expo)  
**Version:** 1.1 (MVP Complete)

---

## 1. Executive Summary
**Nomadly** is a lifestyle travel application designed for modern explorers who seek unique, off-the-beaten-path destinations ("Hidden Gems"). Unlike mainstream travel apps, Nomadly focuses on a premium, editorial-magazine aesthetic, providing users with high-fidelity visual inspiration and curated travel experiences.

## 2. Goals & Objectives
*   **Showcase Technical Proficiency:** Demonstrate expertise in **NativeWind v4**, **Expo Router**, and **React Native Reanimated**.
*   **Premium UX/UI:** Implement a "Wow Factor" interface with smooth transitions and a clean, minimalist design.
*   **Performance:** Achieve high frames-per-second (FPS) during scrolling and navigation, even with high-resolution images.
*   **Robust Navigation:** Ensure seamless context management across generic and modal flows.

## 3. Target Audience
*   Digital nomads and solo travelers.
*   Photography enthusiasts looking for scenic spots.
*   Young professionals seeking weekend getaways beyond typical tourist traps.

## 4. Feature Requirements (MVP)

### 4.1. Core Features
| Feature | Description | Status |
| :--- | :--- | :--- |
| **Immersive Discovery Feed** | A scrollable feed of "Hidden Gems" using large, high-quality cards with subtle gradient overlays. | ✅ Completed |
| **Category Browsing** | Filter destinations by categories such as "Mountains," "Coastal," "Forest," or "Heritage." | ✅ Completed |
| **Destination Detail Page** | A full-screen view for a destination featuring a large hero image, description, and key attributes. | ✅ Completed |
| **Wishlist / Vault** | Allow users to save locations to a personal "Vault" for future trips. | ✅ Completed |
| **My Trips Management** | Tabulated view for "Upcoming" and "Past" trips with status indicators (Confirmed, Pending, Completed). | ✅ Completed |
| **Booking Flow** | Users can select dates, number of guests, and confirm bookings with a payment summary. | ✅ Completed |
| **Notifications System** | A dedicated center for booking updates, new discoveries, and system alerts. | ✅ Completed |
| **Profile & Settings** | User profile with stats (miles, visited) and app settings (Dark Mode, Privacy). | ✅ Completed |
| **Adaptive Theme (Dark/Light)** | Full support for light and dark modes with curated color palettes. | ✅ Completed |

### 4.2. UI/UX Elements (The "Wow" Factor)
*   **Glassmorphism Effects:** Use semi-transparent, blurred backgrounds for navigation bars and floating buttons.
*   **Haptic Navigation:** Custom bottom tabs with haptic feedback.
*   **Micro-interactions:** Subtle effects when tapping cards, switching tabs, and interacting with forms.

## 5. Design Language
*   **Elegance & Space:** High usage of whitespace (breathing room).
*   **Typography:**
    *   *Headers:* Rounded, modern Sans-Serif for a welcoming feel.
    *   *Body:* Clean, readable Sans-Serif.
*   **Color Palette:**
    *   ☀️ **Light Mode:** Slate-50 background, Indigo-600 accents, vibrant earth tones for images.
    *   🌙 **Dark Mode:** Slate-950 background, Sky-400 accents, high-contrast text.

## 6. Technical Stack
*   **Framework:** Expo (SDK 52+)
*   **Styling:** NativeWind v4 (Tailwind CSS for React Native)
*   **Navigation:** Expo Router (File-based routing) with `useNavigation` for stability.
*   **Icons:** Ionicons (@expo/vector-icons)
*   **Animations:** React Native Reanimated
*   **Top-Level Components:** `react-native-safe-area-context` for layout handling.
*   **Components:** `@react-native-community/datetimepicker` for date input.

## 7. User Flows
1.  **Launch:** User opens the app → Splash screen → Discovery Feed.
2.  **Explore:** User swipes through categories → Feed updates dynamically → User taps a card.
3.  **Booking:** Detail Page → "Book Now" → Select Date/Guests → Confirm Payment → Success.
4.  **Trips:** User switches to "My Trips" tab → Views upcoming adventures → Taps for details.
5.  **Vault:** User navigates to Saved Items → Quickly accesses favorites.
6.  **Switch Theme:** User toggles dark mode via Profile or Header → UI adapts instantly.
