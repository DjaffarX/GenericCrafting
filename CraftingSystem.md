# Crafting System

## Overview

Crafting is driven by experimentation. The player combines materials and performs operations — success creates items, failure consumes materials but grants knowledge. Some operations can be performed anywhere; others require a station.

---

## Core Loop

1. Gather materials from the world
2. Choose an operation (some require a station, others can be done anywhere)
3. Slot in one or more materials as input
4. Perform the operation
   - **Success** → item or new material is created, recipe is permanently unlocked
   - **Failure** → materials are consumed, knowledge about the materials increases
5. Repeat with new combinations, materials, or operations

---

## Initiation & Experimentation

- The player selects an operation and places materials into the inputs
- Some operations can be performed anywhere (e.g., combine, inspect, basic assembly)
- Other operations require a specific station (e.g., smelting needs a furnace, alloying needs an anvil)
- There are no preset recipes to follow — the player must discover what works through trial and error
- Any combination of materials can be attempted
- The same materials processed with different operations may yield completely different results

---

## Recipe Discovery

- Once a combination succeeds, the exact result is recorded as a permanent recipe
- Recipes can be looked up by the player and repeated instantly with the same ingredients
- This removes the need to memorize — discovery is the puzzle, not recall
- Recipes persist across the entire playthrough

---

## Material Consumption

- Materials are consumed on both success and failure
- Failure is not wasted — it contributes directly to material knowledge (see [MaterialSystem.md](MaterialSystem.md))
- This incentivizes gathering surplus materials and exploring for more deposits
- The player must manage their inventory and decide when to experiment vs. when to craft known recipes

---

## Crafting Stations

Stations are not always required — basic operations can be performed anywhere. Stations expand the player's capabilities by unlocking more advanced operations.

- **Craftable** — the player can build stations once they have the right materials and tools
- **Found** — some stations exist in the world and can be used immediately, potentially unlocking operations before the player could build them

**Examples of stations:**
| Station | Available operations |
|---|---|
| Workbench | Basic assembly, combine parts |
| Furnace | Smelting, heat testing, refinement |
| Anvil | Shaping, hardening, weapon forging |
| Lab Table | Separation, analysis, conductivity testing |
| Infusion Altar | Magical affinity crafting |

---

## Crafted Item Types

Every crafted output falls into one of three categories:

- **Tools** — enable new interactions (drills, elevators, batteries, wiring, testing equipment)
- **Weapons** — deal damage and exploit enemy weaknesses (swords, spears, clubs, wands)
- **Parts** — components used in larger machines or structures (gears, cables, frames, circuits)

Items are defined by desired properties instead of fixed recipes.

**Example — Weapon:**

**Sword**  
+5 Hardness  
+4 Sharpness  
+3 Length  
+2 Density

The game scores available ingredients and creates the best matching item.

This allows emergent items:
- Bone Sword
- Crystal Dagger
- Obsidian Spear
- Electrified Club

No hardcoded recipes are required.

---

## Material Crafting

Crafting can also produce new materials, not just finished items:

- **Separation** — break a mixed material into its constituent base materials (e.g., refine ore into separate metal and crystal components)
- **Refinement** — transform one material into another with improved or altered properties (1-to-1 conversion, e.g., smelting, alloying, infusing)
- **Alloying** — combine two or more materials into a new compound with averaged or hybrid properties

These processes let the player create materials with property combinations that do not exist in nature, enabling more advanced tools, weapons, and parts.

---

## Machines and Engineering

Crafting extends to machinery. Machines are multi-part items built from several crafted components.

**Examples:**

**Drill**  
Needs:
- Hardness
- Heat resistance

**Elevator**  
Needs:
- Strong cable
- Durable gears

**Battery**  
Needs:
- Conductive material
- Energy storage material

Many material combinations can satisfy these requirements. The player must learn which materials in their world possess the needed properties.
