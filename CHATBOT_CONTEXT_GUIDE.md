# Context-Aware Chatbot Implementation Guide

## Overview
The chatbot has been enhanced to understand what's happening in the application in real-time. It can now answer questions about:
- **Planted items** (trees, solar panels, wind turbines)
- **Revenue** and earnings
- **Carbon credits** generated
- **Investment costs**
- **Current location** in the app
- **Statistics** and metrics

## What Changed

### 1. **Created App Context** (`src/context/AppContext.jsx`)
- Centralized state management using React Context
- Shares `plantedItems` and `activeSection` across all components
- Enables the chatbot to access real-time app data

### 2. **Updated App.jsx**
- Wrapped the entire app with `AppProvider`
- Enables state sharing between Home component and Chatbot

### 3. **Updated Home.jsx**
- Migrated from local state to AppContext
- Now uses `useAppContext()` hook for state management
- State is now accessible to the chatbot

### 4. **Enhanced Chatbot.jsx**
The chatbot now:
- **Imports app context** to access planted items and active section
- **Calculates real-time stats** using `calculateTotalStats()`
- **Generates personalized context** for each user query
- **Provides accurate answers** based on actual app state

## How It Works

### Context Generation
When a user asks a question, the chatbot:

1. **Retrieves current app state**:
   ```javascript
   const { plantedItems, activeSection } = useAppContext();
   ```

2. **Calculates statistics**:
   ```javascript
   const stats = calculateTotalStats(plantedItems);
   ```

3. **Builds detailed context** including:
   - Current section (landing, methods, map, vendors)
   - Breakdown of planted items with individual stats
   - Total CO₂ offset, revenue, and investment
   - Item pricing and generation rates

4. **Sends context to Gemini AI** along with the user's question

### Example Interactions

**User**: "How much revenue am I making?"
**Bot**: "Based on your current setup, you're generating $X/year from Y trees, Z solar panels, and W wind turbines."

**User**: "What's my carbon impact?"
**Bot**: "You're offsetting X kg of CO₂ per year! That's equivalent to..."

**User**: "Should I plant more trees or solar panels?"
**Bot**: "Solar panels generate more revenue ($45/year vs $5/year) and offset more CO₂ (180 kg vs 22 kg), but cost $500 vs $50. It depends on your budget..."

## Technical Details

### State Flow
```
User plants item on map
    ↓
State updates in AppContext
    ↓
Chatbot receives updated context
    ↓
User asks question
    ↓
Chatbot generates response with current data
```

### Data Structure
```javascript
plantedItems = [
  {
    id: "item-1234567890-abc123",
    type: "tree" | "solar" | "wind",
    position: [lat, lng],
    isNew: boolean,
    timestamp: number
  },
  // ... more items
]
```

### Statistics Calculation
```javascript
stats = {
  totalCost: number,           // Total investment
  totalCarbonCredits: number,  // kg CO₂/year
  totalCurrency: number,       // $/year revenue
  itemCounts: {
    tree: number,
    solar: number,
    wind: number
  }
}
```

## Item Configuration Reference

| Item | Cost | CO₂/Year | Revenue/Year |
|------|------|----------|--------------|
| Tree 🌳 | $50 | 22 kg | $5 |
| Solar Panel 🪟 | $500 | 180 kg | $45 |
| Wind Turbine 🌀 | $1000 | 400 kg | $100 |

## Testing the Chatbot

1. **Start the app**: `npm run dev`
2. **Navigate through sections** and observe how the bot knows where you are
3. **Plant some items** on the map
4. **Ask the chatbot**:
   - "What have I planted?"
   - "How much money am I making?"
   - "What's my carbon impact?"
   - "Should I invest in more items?"
   - "What's the ROI on solar panels?"

## Future Enhancements

Potential improvements:
- Add historical tracking (items planted over time)
- Provide investment recommendations based on budget
- Calculate ROI and payback periods
- Compare user's impact to benchmarks
- Suggest optimal item combinations
- Track progress toward goals

## Troubleshooting

### Chatbot not showing current data
- Check that AppProvider is wrapping the entire app
- Verify useAppContext() is being called in Chatbot component
- Ensure plantedItems state is being updated correctly

### Context not updating
- Check React DevTools to verify state changes
- Ensure the context is re-rendering when state updates
- Verify the chatbot is using the latest plantedItems array

## Code Locations

- **Context**: `src/context/AppContext.jsx`
- **Chatbot**: `src/components/Chatbot.jsx`
- **Home**: `src/components/Home.jsx`
- **App**: `src/App.jsx`
- **Game Logic**: `src/utils/GameLogic.js`
