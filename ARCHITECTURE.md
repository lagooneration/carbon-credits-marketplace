# Component Architecture Overview

## Application Flow

```
┌─────────────────────────────────────────────────────────────┐
│                        App.jsx                              │
│              🌳 Carbon Credits Adventure 🌳                │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│              MapExplorerWithMap.jsx                         │
│  (State Management & Layout)                               │
│  - grid: 5x5 boolean array                                 │
│  - treeCount: number                                       │
│  - plantedTrees: array of tree objects                     │
│  - show3DView: boolean toggle                              │
└──────────┬──────────────────────────────────────────────────┘
           │
    ┌──────┴──────────────────────────────────────┐
    │                                             │
    ▼                                             ▼
┌────────────────────────┐          ┌────────────────────────────┐
│ MapDisplay.jsx         │          │ TreeVisualization3D.jsx    │
│ (OSM Map)              │          │ (3D Canvas - Modal)        │
├────────────────────────┤          ├────────────────────────────┤
│ - MapContainer         │          │ - Canvas (R3F)             │
│ - TileLayer (OSM)      │          │ - Lighting setup           │
│ - Marker (user loc)    │          │ - Tree3D components        │
│ - Geolocation API      │          │ - Ground plane             │
│ - useMap hook          │          └────────────────────────────┘
└────────┬───────────────┘                       │
         │                                       ▼
         │                          ┌────────────────────────────┐
         │                          │ Tree3D.jsx                 │
         │                          │ (Individual Tree)          │
         │                          ├────────────────────────────┤
         │                          │ - GLTFLoader for model     │
         │                          │ - useFrame hook for render │
         │                          │ - Scale animation          │
         │                          │ - useRef for direct DOM    │
         │                          │ - Click handler            │
         │                          └────────────────────────────┘
         │
         └───────────────────────────┐
                                     │
        ┌────────────────────────────┴────────┐
        │                                     │
        ▼                                     ▼
┌──────────────────────┐          ┌──────────────────────┐
│ MapGrid.jsx          │          │ Stats.jsx            │
│ (Grid Overlay)       │          │ (Stats Display)      │
├──────────────────────┤          ├──────────────────────┤
│ - 5x5 tile grid      │          │ - Trees Planted: #   │
│ - onClick handler    │          │ - Carbon Value: $    │
│ - Tile components    │          │ - View 3D Button     │
│ - Tree emoji display │          │ - Modal trigger      │
└──────────────────────┘          └──────────────────────┘
        │
        ▼
┌──────────────────────┐
│ Tile.jsx             │
│ (Individual Tile)    │
├──────────────────────┤
│ - hasTree prop       │
│ - onClick handler    │
│ - CSS classes        │
│ - Hover effects      │
└──────────────────────┘
```

## Component Props & State Flow

### MapExplorerWithMap
**State:**
```javascript
{
  grid: Array(25).fill(false),           // 5x5 grid
  treeCount: number,                     // Total trees
  plantedTrees: [                        // 3D visualization data
    { id: string, isNew: boolean, timestamp: string }
  ],
  show3DView: boolean                    // Modal toggle
}
```

**Methods:**
```javascript
handleTileClick(index)                   // Plant tree on tile
// - Updates grid[index] = true
// - Increments treeCount
// - Adds to plantedTrees array
// - Starts animation (isNew = true)
// - Auto marks as not new after 700ms
```

### MapDisplay
**Props:**
```javascript
{
  children: ReactNode                    // Leaflet components
}
```

**State:**
```javascript
{
  userPosition: [lat, lon] | null,
  loading: boolean,
  error: string | null
}
```

### TreeVisualization3D
**Props:**
```javascript
{
  plantedTrees: Array,                   // Tree data
  onTreeClick: Function                  // Click handler
}
```

**Child Components:**
- `<Tree3D>` - Rendered for each tree in array

### Tree3D
**Props:**
```javascript
{
  position: [x, y, z],                   // 3D position
  isNewTree: boolean,                    // Trigger animation
  onClick: Function                      // Click handler
}
```

**Animation:**
```javascript
useEffect(() => {
  if (isNewTree) {
    // 600ms ease-out cubic animation
    // scale: 0 → 1
    // cubic-out easing: 1 - (1-t)³
  }
}, [isNewTree])
```

## Data Flow Diagram

```
User clicks tile
    ↓
MapExplorerWithMap.handleTileClick()
    ├── Updates grid state
    ├── Increments treeCount
    └── Adds tree to plantedTrees array
            ├── id: unique identifier
            ├── isNew: true (triggers animation)
            └── timestamp: for key prop
                    ↓
        setTimeout(() => {
            marks tree as isNew: false
        }, 700ms)
            ↓
        TreeVisualization3D re-renders
            ├── Tree3D components render
            └── Each tree animates with scale
                from 0 to 1 over 600ms
                    ↓
                useFrame updates group.scale
                continuously at 60fps
```

## 3D Animation Pipeline

```
Component Mount
    ↓
GLTFLoader loads tree.glb
    ↓
scaleRef initialized to 0 (if isNewTree)
    ↓
useEffect starts animation frame loop
    ├── Calculates elapsed time
    ├── Maps to 0-1 progress
    ├── Applies ease-out cubic: 1 - (1-progress)³
    ├── Sets scaleRef.current
    └── Requests next frame (until progress = 1)
            ↓
useFrame hook (runs every frame)
    ├── Reads scaleRef.current
    └── Sets groupRef.current.scale = [val, val, val]
            ↓
Three.js renders updated scale
    ↓
Browser paints frame (60fps target)
```

## Styling & Layout

```css
.app-container
├── .app-header (sticky top)
└── main (flex: 1)
    └── .map-container (fullscreen)
        └── .map-wrapper (grid: 1fr 300px)
            ├── MapDisplay (70%)
            │   └── OSM Leaflet map
            └── Right panel (30%)
                ├── .map-grid (5x5)
                │   └── .tile × 25
                └── .stats-display
```

## Event Handlers

### Map Events
- `geolocation.getCurrentPosition()` - Get user location
- `map.setView()` - Center map on location

### Grid Events
- `tile.onClick` → `handleTileClick(index)`

### 3D Events
- `button.onClick` → `setShow3DView(true/false)`
- `Tree3D.onClick` → `onTreeClick(idx)` (expandable)

### Animation Events
- `useEffect` - Triggers on `isNewTree` change
- `requestAnimationFrame` - Smooth animation loop
- `useFrame` - R3F render loop

## Module Dependencies

```
App.jsx
├── MapExplorerWithMap.jsx
│   ├── MapDisplay.jsx
│   │   ├── react-leaflet (MapContainer, TileLayer, Marker, Popup)
│   │   ├── leaflet (L.Icon)
│   │   └── leaflet.css
│   ├── MapGrid.jsx
│   │   └── Tile.jsx
│   ├── Stats.jsx
│   └── TreeVisualization3D.jsx
│       ├── @react-three/fiber (Canvas, useLoader, useFrame)
│       ├── three (GLTFLoader, useFrame hook)
│       ├── Tree3D.jsx
│       │   └── useRef, useEffect, useFrame hooks
│       └── /models/tree.glb
└── styles/App.css
```

## Browser APIs Used

1. **Geolocation API** - Get user location
2. **Canvas API** - Three.js rendering
3. **requestAnimationFrame** - Smooth animations
4. **Fetch API** - Model loading (via GLTFLoader)

## Performance Optimizations

| Optimization | Implementation |
|--------------|-----------------|
| Model Caching | GLB file cached by browser |
| GPU Rendering | Three.js uses WebGL |
| Efficient Cloning | gltf.scene.clone() instead of reload |
| Ref-based State | scaleRef for animation (no re-renders) |
| Conditional Rendering | show3DView toggle prevents both views rendering |
| Lazy Animation | Only animates when isNewTree = true |
