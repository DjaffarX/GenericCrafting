# Material System

## Overview

Materials are the foundation of the crafting system. Every material has a set of hidden properties that the player must discover through experimentation.

Materials have:
- Procedural names
- Hidden properties
- Multiple uses

**Example:**

**Vorite**
- Hardness: 7
- Conductivity: 9
- Heat Resistance: 3
- Density: 5

The player initially sees:

**Vorite**  
*Properties: Unknown*

Properties are discovered through experimentation.

---

## Material Knowledge

Each material has a Knowledge level (0–100%) that tracks how much the player has learned about it. Knowledge is increased by performing specific tests and operations, each revealing a piece of data about the material.

### Discovery Operations

| Operation | What it reveals | Knowledge gain |
|---|---|---|
| Visual inspection | Category (metal/plant/stone) | +5% |
| Hardness test (hammer tool) | Hardness value range | +10% |
| Heat test (furnace) | Heat Resistance, Flammability | +15% |
| Conductivity test (wiring rig) | Conductivity, Energy Storage | +15% |
| Combine in a recipe | How it interacts with other materials | +10% |
| Successful craft using it | Confirms properties used in that recipe | +10% |

### Knowledge Thresholds

| Level | Unlocks |
|---|---|
| 0% | Name only (or `???` before first discovery) |
| 25% | Basic category and one property |
| 50% | Half of properties (approximate values) |
| 75% | All properties (with small uncertainty) |
| 100% | Exact values + material is "mastered" — permanent bonus to future crafts using it |

---

## Material Generation

Material names are randomly generated.

**Examples:**
- Vorite
- Duskwood
- Lumen Crystal
- Black Resin
- Sky Stone

Names do not imply function. A material that sounds like a crystal may actually behave like a metal.

---

## Material Properties

Possible properties:

### Mechanical
- Hardness
- Toughness
- Flexibility
- Sharpness
- Density

### Thermal
- Heat Resistance
- Flammability
- Insulation

### Electrical
- Conductivity
- Energy Storage

### Chemical
- Corrosion Resistance
- Reactivity

### Magical (optional)
- Fire Affinity
- Ice Affinity
- Arcane Conductivity
