---
# 1. 🧠 What is Expo Router

Expo Router is a **file-based routing system** for React Native.

👉 You create files → routes automatically ban jaate hain

👉 No manual navigation setup like traditional React Navigation
---

## ✅ Why use it

- Less boilerplate
- Scalable structure
- Works like Next.js
- Built-in deep linking
- Type-safe routes

---

# 2. 📁 Core Rule (Most Important)

👉 Everything happens inside `app/` folder

```bash
app/
  index.tsx        → /
  about.tsx        → /about
  profile.tsx      → /profile
```

---

# 3. 🧭 Routing Basics

## 3.1 Static Routes

```bash
app/
  index.tsx        → /
  contact.tsx      → /contact
```

---

## 3.2 Dynamic Routes `[id]`

```bash
app/
  product/
    [id].tsx       → /product/123
```

```tsx
import { useLocalSearchParams } from "expo-router";

export default function Page() {
  const { id } = useLocalSearchParams();
}
```

---

## 3.3 Catch-All Routes `[...slug]`

```bash
app/
  docs/
    [...slug].tsx   → /docs/a/b/c
```

👉 Returns array

---

## 3.4 Route Groups `(folder)`

```bash
app/
  (auth)/
    login.tsx
```

👉 URL → `/login` (NOT `/auth/login`)

---

## 3.5 index.tsx

👉 Default route of folder

```bash
app/
  profile/
    index.tsx   → /profile
```

---

# 4. 🧩 Layout System (IMPORTANT)

👉 `_layout.tsx` controls navigation + wrapping

---

## Root Layout

```tsx
import { Stack } from "expo-router";

export default function Layout() {
  return <Stack />;
}
```

---

## Nested Layout

```bash
app/
  products/
    _layout.tsx
    index.tsx
    [id].tsx
```

👉 Applies only to `/products/*`

---

# 5. 🧭 Navigation Types

---

# 5.1 Stack Navigation (Default)

👉 Screens push hoti hain (like history)

```tsx
import { Stack } from "expo-router";

export default function Layout() {
  return <Stack />;
}
```

---

### Navigate

```tsx
import { useRouter } from "expo-router";

router.push("/details");
router.back();
```

---

# 5.2 Tab Navigation

👉 Bottom navigation

---

## Structure

```bash
app/
  (tabs)/
    _layout.tsx
    home.tsx
    profile.tsx
```

---

## Code

```tsx
import { Tabs } from "expo-router";

export default function Layout() {
  return <Tabs />;
}
```

---

# 5.3 Drawer Navigation

👉 Sidebar / hamburger menu

---

## Install

```bash
npx expo install @react-navigation/drawer react-native-gesture-handler react-native-reanimated
```

---

## Structure

```bash
app/
  (drawer)/
    _layout.tsx
    index.tsx
    profile.tsx
```

---

## Code

```tsx
import { Drawer } from "expo-router/drawer";

export default function Layout() {
  return <Drawer />;
}
```

---

## Use Cases

- Dashboard apps
- Admin panels
- Multi-section apps

---

# 6. 🧩 Slot (VERY IMPORTANT)

👉 Slot = where child routes render

---

## Example

```tsx
import { View, Text } from "react-native";
import { Slot } from "expo-router";

export default function Layout() {
  return (
    <View style={{ flex: 1 }}>
      <Text>Header</Text>

      <Slot />

      <Text>Footer</Text>
    </View>
  );
}
```

---

## 🧠 When to use Slot

- Custom layouts
- Shared UI (header/footer)
- No navigation needed

---

# 7. ⚡ Stack vs Tabs vs Drawer vs Slot

| Feature    | Stack       | Tabs          | Drawer       | Slot   |
| ---------- | ----------- | ------------- | ------------ | ------ |
| Navigation | ✅          | ✅            | ✅           | ❌     |
| UI Control | ❌          | ❌            | ❌           | ✅     |
| Use Case   | Screen flow | Main sections | Sidebar apps | Layout |

---

# 8. 🔗 Navigation Methods

---

## Link

```tsx
import { Link } from "expo-router";

<Link href="/profile">Go</Link>;
```

---

## useRouter

```tsx
const router = useRouter();

router.push("/profile");
router.replace("/home");
router.back();
```

---

## With Params

```tsx
router.push({
  pathname: "/product/[id]",
  params: { id: "123" },
});
```

---

# 9. 📦 Modals

👉 Special screen that opens like popup

---

## Example

```tsx
<Stack.Screen name="settings" options={{ presentation: "modal" }} />
```

---

# 10. ➕ Special Files

| File             | Purpose             |
| ---------------- | ------------------- |
| `_layout.tsx`    | layout + navigation |
| `index.tsx`      | default route       |
| `[id].tsx`       | dynamic route       |
| `(group)`        | route grouping      |
| `[...slug].tsx`  | catch-all           |
| `+not-found.tsx` | 404                 |

---

# 11. 🧱 Real World Structure (IMPORTANT)

```bash
app/
  _layout.tsx              → Root Stack

  (auth)/
    _layout.tsx            → Auth Stack
    login.tsx
    register.tsx

  (drawer)/
    _layout.tsx            → Drawer

    (tabs)/
      _layout.tsx          → Tabs
      home.tsx
      profile.tsx
```

---

# 12. 🧠 Final Mental Model

👉 Remember this:

```
Files → Routes
_layout → Navigation
Slot → Render position
```

---

# 13. ⚡ Best Practices

- Use route groups `(auth)` `(tabs)`
- Keep layouts small and scoped
- Use Slot for reusable UI
- Avoid deep nesting without need
- Separate auth + main app

---

---

# 🚀 Expo Router – Advanced Navigation & Options

---

# 1. 🧭 STACK NAVIGATION (Advanced)

## ✅ Full Example (Production Ready)

```tsx
// app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#0f172a",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        headerTitleAlign: "center",
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />

      <Stack.Screen
        name="details"
        options={{
          title: "Details Page",
          headerBackTitle: "Back",
          gestureEnabled: true,
        }}
      />

      <Stack.Screen
        name="hidden"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
```

---

## 🔧 Important Stack Options

| Option             | Use               |
| ------------------ | ----------------- |
| `title`            | screen title      |
| `headerShown`      | hide/show header  |
| `headerStyle`      | header design     |
| `headerTintColor`  | text + icon color |
| `headerTitleAlign` | center/left       |
| `animation`        | screen transition |
| `gestureEnabled`   | swipe back        |
| `presentation`     | modal style       |

---

# 2. 📱 TAB NAVIGATION (Advanced)

## ✅ Full Example

```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#94a3b8",
        tabBarStyle: {
          backgroundColor: "#020617",
          borderTopWidth: 0,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 5,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarBadge: 3,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
```

---

## 🔧 Important Tab Options

| Option                    | Use          |
| ------------------------- | ------------ |
| `tabBarIcon`              | add icon     |
| `tabBarBadge`             | show count   |
| `tabBarStyle`             | design       |
| `tabBarActiveTintColor`   | active color |
| `tabBarInactiveTintColor` | inactive     |
| `headerShown`             | hide header  |

---

# 3. 🧭 DRAWER NAVIGATION (Advanced)

## ✅ Install (must)

```bash
npx expo install @react-navigation/drawer react-native-gesture-handler react-native-reanimated
```

---

## ✅ Full Example

```tsx
// app/(drawer)/_layout.tsx
import { Drawer } from "expo-router/drawer";
import { Ionicons } from "@expo/vector-icons";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: "#020617",
        },
        headerTintColor: "#fff",
        drawerStyle: {
          backgroundColor: "#020617",
          width: 260,
        },
        drawerActiveTintColor: "#22c55e",
        drawerInactiveTintColor: "#94a3b8",
        drawerLabelStyle: {
          fontSize: 16,
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Dashboard",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="grid" color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="profile"
        options={{
          title: "Profile",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person" color={color} size={size} />
          ),
        }}
      />
    </Drawer>
  );
}
```

---

## 🔧 Important Drawer Options

| Option                    | Use           |
| ------------------------- | ------------- |
| `drawerStyle`             | drawer design |
| `drawerIcon`              | icon          |
| `drawerActiveTintColor`   | active item   |
| `drawerInactiveTintColor` | inactive      |
| `drawerLabelStyle`        | text style    |
| `headerShown`             | show header   |

---

# 4. 🧩 MODALS (VERY IMPORTANT)

---

## ✅ Modal using Stack (Best Practice)

```tsx
// app/_layout.tsx
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" />

      <Stack.Screen
        name="modal"
        options={{
          presentation: "modal",
          animation: "slide_from_bottom",
          headerTitle: "My Modal",
        }}
      />
    </Stack>
  );
}
```

---

## ✅ Modal Screen

```tsx
// app/modal.tsx
import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Modal() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>This is a modal</Text>

      <Pressable onPress={() => router.back()}>
        <Text>Close</Text>
      </Pressable>
    </View>
  );
}
```

---

## 🔧 Modal Options

| Option                  | Use          |
| ----------------------- | ------------ |
| `presentation: "modal"` | enable modal |
| `animation`             | slide/fade   |
| `headerShown`           | hide header  |
| `gestureEnabled`        | swipe down   |

---

# 5. 🎯 Combine Everything (REAL APP STRUCTURE)

```bash
app/
  _layout.tsx             → Root Stack

  (drawer)/
    _layout.tsx           → Drawer

    (tabs)/
      _layout.tsx         → Tabs

      home.tsx
      explore.tsx
      profile.tsx

  modal.tsx               → Modal screen
```

---

# 6. 🧠 Pro Tips (Important)

### 🔥 Hide tab inside stack

```tsx
<Tabs.Screen
  name="hidden"
  options={{
    href: null,
  }}
/>
```

---

### 🔥 Dynamic title

```tsx
<Stack.Screen
  name="[id]"
  options={({ route }) => ({
    title: route.params?.id,
  })}
/>
```

---

### 🔥 Custom header button

```tsx
headerRight: () => <Button title="Save" onPress={() => alert("Saved")} />;
```

---

### 🔥 Disable back

```tsx
gestureEnabled: false;
```

---

# 🧠 Final Mental Model

```
Stack → flow
Tabs → main sections
Drawer → global navigation
Modal → overlay screen
Slot → layout control
```
