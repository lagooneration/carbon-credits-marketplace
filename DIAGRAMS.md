# Visual Architecture Diagrams

## 1. User Interface Layout

```
┌─────────────────────────────────────────────────────────┐
│  🌳 Carbon Credits Adventure 🌳 (Header)               │
├──────────────────────────────────┬──────────────────────┤
│                                  │                      │
│     OpenStreetMap with           │  Right Panel (300px) │
│     Tree Grid Overlay            │  ┌──────────────────┐│
│                                  │  │  [Tree Grid]     ││
│     [Interactive Map]            │  │  ┌─┬─┬─┬─┬─┐    ││
│     - Can zoom/pan               │  │  ├─┼─┼─┼─┼─┤    ││
│     - Shows user location        │  │  ├─┼─┼─┼─┼─┤    ││
│     - Leaflet controls           │  │  ├─┼─┼─┼─┼─┤    ││
│                                  │  │  ├─┼─┼─┼─┼─┤    ││
│     📍 Your location marker      │  │  └─┴─┴─┴─┴─┘    ││
│                                  │  │  (5x5 tiles)     ││
│     Zoom controls (+ -)          │  │  [Plant trees]   ││
│                                  │  ├──────────────────┤│
│                                  │  │   STATS          ││
│                                  │  │ Trees: 5         ││
│                                  │  │ Value: $7.50     ││
│                                  │  ├──────────────────┤│
│     70% of viewport              │  │ [View 3D Forest] ││
│                                  │  │    (shows when   ││
│                                  │  │   trees planted) ││
│                                  │  └──────────────────┘│
│                                  │                      │
├──────────────────────────────────┴──────────────────────┤
│ OSM Attribution                  Mobile responsive      │
└─────────────────────────────────────────────────────────┘
```

## 2. 3D Forest View (Modal/Fullscreen)

```
┌──────────────────────────────────────────────────────────┐
│                 ← Back to Map (button)                   │
├──────────────────────────────────────────────────────────┤
│                                                          │
│                 [3D Canvas - R3F]                        │
│                                                          │
│              🌳  🌳  🌳                                  │
│             🌳        🌳  🌳                            │
│            🌳                                            │
│                                                          │
│        (animated trees with scale pop-out)              │
│                                                          │
│  ════════════════════════════════════════════════════   │
│             Green Ground Plane                           │
│                                                          │
│  [Professional 3D Lighting]                             │
│  - Ambient light from above                             │
│  - Directional light from side                          │
│  - Point light from opposite corner                     │
│                                                          │
│                   (Fullscreen)                           │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

## 3. Component Dependency Tree

```
                         App.jsx
                            │
                            ▼
                  MapExplorerWithMap
                    /            \
                   /              \
                  ▼                ▼
           MapDisplay          Right Panel
              │                  /    │    \
              │                 /     │     \
         React-Leaflet      MapGrid  Stats  Button
              │                │               │
         OSM Tiles         Tile × 25      {onClick}
         Marker                │             │
         Geolocation           │             ▼
                               │      TreeVisualization3D
                               │               │
                               │               ▼
                               │           Tree3D × N
                               │           (3D Models)
                               │
                    Component on click
```

## 4. State Flow Diagram

```
User Interaction
│
├─ Click tile on grid
│  │
│  └─► handleTileClick(index)
│      ├─► grid[index] = true
│      ├─► treeCount++
│      └─► plantedTrees.push({
│             id, isNew: true, timestamp
│          })
│          │
│          ├─► MapGrid re-renders
│          │   └─► Tile shows 🌳
│          │
│          ├─► Stats re-renders
│          │   └─► Updates numbers
│          │
│          └─► setTimeout(700ms)
│              └─► Mark tree isNew: false
│
└─ Click "View 3D Forest" button
   │
   └─► show3DView = true
       │
       ├─► Render TreeVisualization3D modal
       │   │
       │   └─► Canvas with R3F
       │       │
       │       └─► Tree3D components
       │           └─► useFrame + animation
       │
       └─ Click "Back to Map"
          │
          └─► show3DView = false
              └─► Remount map (state persists)
```

## 5. 3D Animation Timeline

```
Time (ms)  Progress  Scale Value  Visual
───────────────────────────────────────
    0         0%       0.0        [invisible]
   100        17%       0.36       [small]
   200        33%       0.63       [medium]
   300        50%       0.82       [larger]
   400        67%       0.93       [almost full]
   500        83%       0.99       [nearly full]
   600       100%       1.0        [full size ✓]
   700+      100%       1.0        [stable]

Formula: scale = 1 - (1 - progress)³
(Ease-out cubic easing = natural deceleration)
```

## 6. Data Structure Visualization

### Grid State
```
grid: [boolean × 25]
┌───────────────────────────┐
│ F T F F T      Index:     │
│ F F F T F      0 1 2 3 4  │
│ T F F F F      5 6 7 8 9  │
│ F F T F F     10 11..    │
│ F F F F F     20 21..    │
└───────────────────────────┘
F = false (empty)
T = true (tree planted)
```

### Planted Trees State
```
plantedTrees: Array of objects
[
  {
    id: "tree-0",
    isNew: false,        ← Animation completed
    timestamp: "tree-0"
  },
  {
    id: "tree-1",
    isNew: true,         ← Animating NOW
    timestamp: "tree-1"
  },
  {
    id: "tree-2",
    isNew: false,        ← Finished animating
    timestamp: "tree-2"
  }
]
```

## 7. Rendering Pipeline

```
React Render Cycle
│
├─ Component State Changes
│  └─ grid, treeCount, plantedTrees, show3DView
│
├─ Conditional Rendering
│  │
│  ├─ if show3DView
│  │  └─ Render TreeVisualization3D (fullscreen)
│  │
│  └─ else
│     └─ Render MapDisplay + Grid + Stats
│
├─ React Reconciliation
│  └─ Updates only changed DOM nodes
│
├─ MapDisplay Rendering
│  └─ Leaflet updates map view (expensive)
│
├─ Grid Rendering
│  └─ DOM updates for changed tiles
│
├─ Stats Rendering
│  └─ Text content updates
│
└─ 3D Rendering (if visible)
   │
   ├─ R3F Canvas.render()
   │  └─ useFrame hooks execute
   │
   ├─ useFrame for Tree3D
   │  └─ groupRef.current.scale = scaleRef.current
   │
   └─ Three.js WebGL render
      └─ GPU renders 3D scene to canvas
```

## 8. Browser Event Handling

```
User Action              Handler              State Change         Render
──────────────────────────────────────────────────────────────────────────
Click empty tile    →   handleTileClick()  →  grid[i]=true      →  Tile
                                           →  treeCount++         →  Stats
                                           →  plantedTrees.push   →  (none)

                        setTimeout           tree.isNew=false      (none)

Click "View 3D"     →   setShow3DView()    →  show3DView=true    →  Canvas

Canvas render       →   useFrame()         →  scaleRef.current   →  Tree3D
                        (animation loop)

Click tree (3D)     →   onClick()          →  onTreeClick()      →  (custom)

Click "Back"        →   setShow3DView()    →  show3DView=false   →  Map
                        (false)
```

## 9. Performance Characteristics

```
Initial Load
├─ HTML parse: ~100ms
├─ JS bundle: ~200ms
├─ React mount: ~150ms
├─ OSM tile load: ~1000ms
├─ Tree model load: ~400ms
└─ Total: ~2.5 seconds

Interaction
├─ Tile click → DOM update: <16ms (60fps frame)
├─ Stats re-render: ~5ms
├─ 3D view toggle: ~50ms
└─ Animation frame: 16.67ms per frame (60fps)

Memory
├─ React components: ~2MB
├─ Map tiles (cached): ~20MB
├─ 3D model + clones: ~15MB
├─ Animation state: <1MB
└─ Total: ~40MB
```

## 10. Coordinate System Mapping (Future)

```
Current (MVP - Local Grid)
┌─────────────────────────┐
│ 0  1  2  3  4           │
│ 5  6  7  8  9           │
│ 10 11 12 13 14          │
│ 15 16 17 18 19          │
│ 20 21 22 23 24          │
└─────────────────────────┘
         ↓
    Grid index
  (local only)

Future (Phase 3 - Real Coordinates)
┌────────────────────────────┐
│ Real-world latitude/        │
│ longitude mapped to         │
│ 3D world coordinates       │
│                            │
│ lat/lon → x, y, z         │
│ (Earth projection)         │
└────────────────────────────┘
         ↓
   Exact location
   (persistent)
```
