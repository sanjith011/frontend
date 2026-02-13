# 🎨 Component Showcase - SafeGuard UI Library

## 📦 Core Components Reference

This document provides code examples and visual descriptions for all reusable components in the SafeGuard emergency services application.

---

## 🔘 Buttons

### 1. Primary Button
**Use Case:** Main actions, CTAs, confirmations

```tsx
<Pressable 
  className="bg-primary-600 px-6 py-4 rounded-2xl items-center"
  style={shadows.md}
  onPress={handleAction}
>
  <Text className="text-white text-base font-bold">
    Continue
  </Text>
</Pressable>
```

**Visual:** 
- Background: #0284C7 (Primary-600)
- Height: 56px
- Corner: 16px rounded
- Shadow: Medium depth
- Text: White, 16px, Bold

---

### 2. Emergency Button (Hero SOS)
**Use Case:** Primary emergency trigger

```tsx
<View className="w-56 h-56 rounded-full items-center justify-center bg-emergency-500">
  <AlertOctagon size={64} color="white" strokeWidth={2.5} />
  <Text className="text-white text-2xl font-bold mt-4">SOS</Text>
  <Text className="text-emergency-100 text-sm font-semibold">HOLD FOR 3 SEC</Text>
</View>
```

**Animation:** Breathing effect (scale 1.0 → 1.05, 2s loop)

---

### 3. Secondary Button
**Use Case:** Cancel, back, alternative actions

```tsx
<Pressable 
  className="bg-white border-2 border-neutral-200 px-6 py-3 rounded-xl"
  onPress={handleCancel}
>
  <Text className="text-neutral-700 font-semibold">Cancel</Text>
</Pressable>
```

---

### 4. Icon Button Grid
**Use Case:** Quick action cards

```tsx
<Pressable 
  className="w-[48%] bg-emergency-50 p-5 rounded-2xl items-center border border-emergency-100"
  onPress={handleCall911}
>
  <View className="bg-white p-3 rounded-xl mb-3">
    <Phone size={22} color={colors.emergency[600]} />
  </View>
  <Text className="text-emergency-700 font-bold text-sm">Call 911</Text>
</Pressable>
```

**Grid Layout:** 2 columns, 12px gap

---

## 🎴 Cards

### 1. Status Card (Dynamic)
**Use Case:** Current system status display

```tsx
// Safe State
<View className="bg-white p-6 rounded-3xl border-2 border-primary-200" style={shadows.md}>
  <View className="flex-row items-center">
    <View className="bg-primary-100 p-4 rounded-2xl">
      <ShieldCheck size={32} color={colors.primary[600]} />
    </View>
    <View className="flex-1 ml-5">
      <Text className="text-lg font-bold text-neutral-900">You're Protected</Text>
      <Text className="text-sm font-medium text-neutral-500">
        Real-time monitoring • Ready to respond
      </Text>
    </View>
  </View>
</View>

// Emergency State
<View className="bg-emergency-500 p-6 rounded-3xl" style={shadows.lg}>
  <View className="flex-row items-center">
    <View className="bg-white/20 p-4 rounded-2xl">
      <ShieldAlert size={32} color="white" />
    </View>
    <View className="flex-1 ml-5">
      <Text className="text-lg font-bold text-white">Contacting Services...</Text>
      <Text className="text-sm font-medium text-emergency-100">
        Emergency protocols active
      </Text>
    </View>
  </View>
</View>

// Confirmed State
<View className="bg-success-500 p-6 rounded-3xl" style={shadows.lg}>
  <View className="flex-row items-center">
    <View className="bg-white/20 p-4 rounded-2xl">
      <CheckCircle size={32} color="white" />
    </View>
    <View className="flex-1 ml-5">
      <Text className="text-lg font-bold text-white">Help is Coming</Text>
      <Text className="text-sm font-medium text-success-100">
        Emergency services notified • Stay calm
      </Text>
    </View>
  </View>
</View>
```

**States:**
- ✅ Safe: White background, blue icon
- 🚨 Emergency: Red background, white text
- ✔️ Confirmed: Green background, white text

---

### 2. Info Card (Ambulance Tracker)
**Use Case:** Active emergency response tracking

```tsx
<View className="bg-primary-50 p-5 rounded-2xl border-2 border-primary-200 mt-6" style={shadows.md}>
  {/* Header */}
  <View className="flex-row items-center justify-between mb-5">
    <View className="flex-row items-center">
      <View className="bg-primary-100 p-3 rounded-xl mr-3">
        <Ambulance size={24} color={colors.primary[600]} />
      </View>
      <View>
        <Text className="text-primary-900 text-base font-bold">Unit Dispatched</Text>
        <Text className="text-primary-600 text-xs font-semibold">Emergency Response</Text>
      </View>
    </View>
    <View className="bg-primary-600 px-3 py-1.5 rounded-full">
      <Text className="text-white font-bold text-xs uppercase">En Route</Text>
    </View>
  </View>

  {/* Metrics Grid */}
  <View className="flex-row space-x-3">
    <View className="flex-1 bg-white p-4 rounded-xl border border-primary-100">
      <View className="flex-row items-center mb-2">
        <Clock size={14} color={colors.primary[600]} />
        <Text className="text-primary-600 text-xs font-bold uppercase ml-2">ETA</Text>
      </View>
      <Text className="text-2xl font-bold text-primary-900">
        5<Text className="text-sm font-medium text-neutral-500"> min</Text>
      </Text>
    </View>
    
    <View className="flex-1 bg-white p-4 rounded-xl border border-primary-100">
      <View className="flex-row items-center mb-2">
        <Navigation size={14} color={colors.primary[600]} />
        <Text className="text-primary-600 text-xs font-bold uppercase ml-2">Unit ID</Text>
      </View>
      <Text className="text-xl font-bold text-primary-900">A-204</Text>
    </View>
  </View>
  
  {/* Progress Bar */}
  <View className="mt-5">
    <View className="h-2 bg-primary-100 rounded-full overflow-hidden">
      <View className="h-full bg-primary-600 w-[60%] rounded-full" />
    </View>
    <Text className="text-primary-600 text-xs mt-2 text-right font-semibold">
      ● Live tracking active
    </Text>
  </View>
</View>
```

---

### 3. List Card (History Item)
**Use Case:** Past emergency records

```tsx
<Pressable className="bg-white p-5 rounded-2xl border border-neutral-100" style={shadows.sm}>
  {/* Header Row */}
  <View className="flex-row items-center justify-between mb-4">
    <View className="flex-row items-center space-x-3">
      <View className="bg-success-50 p-2 rounded-xl">
        <CheckCircle size={18} color={colors.success[500]} />
      </View>
      <View>
        <Text className="font-bold text-neutral-900 text-base">Medical Emergency</Text>
        <Text className="text-neutral-500 text-xs font-medium uppercase mt-0.5">
          Resolved
        </Text>
      </View>
    </View>
    <ChevronRight size={20} color={colors.neutral[300]} />
  </View>

  {/* Details Section */}
  <View className="pl-2 border-l-2 border-neutral-100 ml-11 space-y-2">
    <View className="flex-row items-center">
      <Calendar size={14} color={colors.neutral[400]} />
      <Text className="text-neutral-600 text-sm ml-2 font-medium">
        Jan 15, 2024 • 14:30
      </Text>
    </View>
    <View className="flex-row items-center">
      <MapPin size={14} color={colors.neutral[400]} />
      <Text className="text-neutral-600 text-sm ml-2">123 Main St, Downtown</Text>
    </View>
  </View>
</Pressable>
```

**Status Colors:**
- ✅ Resolved: Green (Success-50/500)
- ❌ Cancelled: Red (Emergency-50/500)
- ⚠️ Ongoing: Orange (Secondary-50/500)

---

## 📝 Input Fields

### Text Input
```tsx
<View>
  <Text className="text-neutral-700 font-semibold mb-2">Email Address</Text>
  <TextInput
    className="bg-white border-2 border-neutral-200 rounded-xl px-4 py-3.5 text-base"
    placeholder="Enter your email"
    placeholderTextColor={colors.neutral[400]}
    style={[focused && { borderColor: colors.primary[500] }]}
  />
  {error && (
    <Text className="text-emergency-600 text-sm mt-1 font-medium">{error}</Text>
  )}
</View>
```

**States:**
- Default: Neutral-200 border
- Focus: Primary-500 border + subtle shadow
- Error: Emergency-500 border + error text below
- Disabled: Neutral-100 background, Neutral-400 text

---

## 🏷️ Status Indicators

### GPS Status Pill
```tsx
<View className={`px-3 py-1.5 rounded-full ${isActive ? 'bg-success-50' : 'bg-neutral-100'}`}>
  <Text className={`text-xs font-bold ${isActive ? 'text-success-700' : 'text-neutral-500'}`}>
    {isActive ? '📍 GPS' : '⚠️ GPS'}
  </Text>
</View>
```

### Activity Dot
```tsx
<View className={`w-2 h-2 rounded-full ${
  status === 'active' ? 'bg-success-500' : 
  status === 'error' ? 'bg-emergency-500' : 
  'bg-yellow-500'
}`} />
```

### Badge (Notification Count)
```tsx
<View className="bg-emergency-500 px-2 py-0.5 rounded-full min-w-[20px] items-center">
  <Text className="text-white text-xs font-bold">3</Text>
</View>
```

---

## 🗺️ Map Component

### Location Map
```tsx
<View className="h-70 w-full rounded-3xl overflow-hidden border border-neutral-200" style={shadows.md}>
  <MapView
    style={{ width: '100%', height: '100%' }}
    initialRegion={{
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }}
  >
    <Marker
      coordinate={{
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      }}
      title="Your Location"
    />
  </MapView>
</View>
```

**Fallback (Web):**
```tsx
<View className="h-70 bg-neutral-50 rounded-3xl items-center justify-center border border-neutral-200">
  <Text className="text-neutral-600 font-semibold text-base">🗺 Map Preview</Text>
  <Text className="text-neutral-500 text-sm mt-2">
    {lat.toFixed(6)}, {lng.toFixed(6)}
  </Text>
</View>
```

---

## 📱 Navigation Components

### Bottom Tab Bar
```tsx
<View className="flex-row bg-white border-t border-neutral-100 h-16 items-center" style={shadows.lg}>
  {tabs.map((tab) => (
    <Pressable
      key={tab.name}
      className="flex-1 items-center justify-center py-2"
      onPress={() => navigate(tab.route)}
    >
      <tab.icon 
        size={24} 
        color={isActive ? colors.primary[600] : colors.neutral[400]} 
      />
      <Text className={`text-xs font-semibold mt-1 ${
        isActive ? 'text-primary-600' : 'text-neutral-400'
      }`}>
        {tab.name}
      </Text>
    </Pressable>
  ))}
</View>
```

**Tab Options:**
- Home (Home icon)
- History (Calendar icon)
- Profile (User icon)

---

## 🎭 Loading States

### Skeleton Card
```tsx
<View className="bg-white p-6 rounded-3xl border border-neutral-100">
  <View className="flex-row items-center">
    <View className="w-14 h-14 bg-neutral-200 rounded-2xl animate-pulse" />
    <View className="flex-1 ml-4">
      <View className="h-5 bg-neutral-200 rounded w-3/4 mb-2 animate-pulse" />
      <View className="h-4 bg-neutral-100 rounded w-1/2 animate-pulse" />
    </View>
  </View>
</View>
```

### Spinner
```tsx
<ActivityIndicator size="large" color={colors.primary[500]} />
```

### Progress Bar
```tsx
<View className="h-1 bg-neutral-100 rounded-full overflow-hidden">
  <Animated.View 
    className="h-full bg-primary-600 rounded-full"
    style={{ width: `${progress}%` }}
  />
</View>
```

---

## 🎨 Empty States

### No History Records
```tsx
<View className="items-center justify-center py-20 px-8">
  <View className="bg-neutral-100 p-8 rounded-full mb-4">
    <Calendar color={colors.neutral[400]} size={40} />
  </View>
  <Text className="text-lg font-bold text-neutral-800 mb-2">
    No History Records
  </Text>
  <Text className="text-neutral-500 text-center text-sm leading-5">
    Past emergency requests will appear here
  </Text>
</View>
```

### No GPS Signal
```tsx
<View className="bg-yellow-50 p-5 rounded-2xl border border-yellow-200">
  <View className="flex-row items-center">
    <AlertTriangle size={24} color={colors.secondary[600]} />
    <View className="flex-1 ml-3">
      <Text className="text-yellow-900 font-bold text-sm">GPS Unavailable</Text>
      <Text className="text-yellow-700 text-xs mt-0.5">
        Please enable location services
      </Text>
    </View>
  </View>
</View>
```

---

## 🔔 Alerts & Toasts

### Toast Notification
```tsx
<Animated.View 
  className="absolute bottom-20 left-6 right-6 bg-neutral-900 p-4 rounded-2xl flex-row items-center"
  style={[shadows.lg, { opacity: fadeAnim }]}
>
  <CheckCircle size={20} color={colors.success[500]} />
  <Text className="text-white font-semibold ml-3 flex-1">
    Location updated successfully
  </Text>
</Animated.View>
```

**Variants:**
- Success: Green check icon
- Error: Red alert icon
- Info: Blue info icon
- Warning: Orange warning icon

---

## 📊 Data Display

### Metric Card (Profile Stats)
```tsx
<View className="flex-1 bg-emergency-600 p-5 rounded-2xl" style={shadows.md}>
  <Heart size={20} color="white" />
  <Text className="text-emergency-100 text-xs font-bold uppercase mt-2">
    Blood Type
  </Text>
  <Text className="text-white text-2xl font-bold mt-1">O+</Text>
</View>
```

### Contact Info Row
```tsx
<View className="flex-row items-center py-4 border-b border-neutral-50">
  <View className="bg-primary-50 p-2.5 rounded-xl mr-3">
    <Mail size={18} color={colors.primary[600]} />
  </View>
  <View className="flex-1">
    <Text className="text-neutral-400 text-xs font-bold uppercase">Email</Text>
    <Text className="text-neutral-900 font-semibold">john.doe@email.com</Text>
  </View>
</View>
```

---

## 🎯 Usage Guidelines

### Do's ✅
- Use consistent spacing (8px grid)
- Apply shadows to elevated surfaces
- Maintain color semantics (red = danger, green = success)
- Use bold weights for emphasis
- Keep touch targets ≥ 44px

### Don'ts ❌
- Don't mix shadow depths on same level
- Don't use emergency colors for non-critical actions
- Don't reduce font sizes below 12px
- Don't nest cards more than 2 levels deep
- Don't use pure black (#000000)

---

## 📏 Responsive Breakpoints

```typescript
const breakpoints = {
  mobile: 0,      // < 640px
  tablet: 640,    // 640px - 1024px
  desktop: 1024,  // > 1024px
}
```

**Adaptations:**
- Mobile: Single column, full-width cards
- Tablet: 2-column grid for actions
- Desktop: 3-column grid with max-width container

---

## 🎨 Color Usage Examples

```tsx
// Backgrounds
className="bg-white"           // Cards, inputs
className="bg-neutral-50"      // Page background
className="bg-primary-50"      // Subtle highlights
className="bg-emergency-500"   // Alert states

// Text
className="text-neutral-900"   // Headlines
className="text-neutral-600"   // Body text
className="text-neutral-500"   // Captions
className="text-primary-600"   // Links

// Borders
className="border-neutral-200" // Default
className="border-primary-500" // Focus
className="border-emergency-500" // Error
```

---

**Component Library Version:** 1.0.0  
**Compatible with:** React Native 0.72+  
**Design System:** SafeGuard Emergency Services  
**Last Updated:** February 2026
