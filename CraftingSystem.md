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

## Item Capabilities

The core of progression is unlocking new verbs — each item does something concrete in the world based on the material properties used to craft it.

**The tables below are fixed game rules.** They never change between worlds or playthroughs. The player can always rely on Insulation ≥ 6 stopping cold, Sharpness + Hardness making a cutting weapon, and so on. Only the material names and their hidden property values are procedurally generated — the rules of the world are stable.

### Tool Capabilities

Tools enable the player to interact with the environment. Capabilities unlock when material properties meet or exceed a threshold.

| Property threshold | Unlocks |
|---|---|
| Sharpness ≥ 4 | Cut fibrous plants, harvest vines |
| Hardness ≥ 5 | Mine crystalline rock, break shells |
| Toughness ≥ 4 | Build durable structures, withstand impacts |
| Flexibility ≥ 5 | Craft ropes, bridges, grappling hooks |
| Insulation ≥ 6 | Enter frozen regions without freezing |
| Heat Resistance ≥ 6 | Enter volcanic zones without burning |
| Corrosion Resistance ≥ 5 | Cross acid pools, handle reactive materials |
| Conductivity ≥ 4 | Build wires, transfer energy between machines |
| Energy Storage ≥ 5 | Build batteries, power machines |
| Density ≥ 6 | Build pressure-resistant gear, dive deep |

The same material property can unlock different capabilities depending on the tool shape. For example, Hardness used in a Pickaxe enables mining, while Hardness in a Hammer enables shaping metal at the anvil.

### Weapon Damage Types

Weapons apply damage based on the dominant properties of the materials used.

| Primary properties | Damage type |
|---|---|
| Sharpness + Hardness | Cut / slash |
| Hardness + Density | Blunt / crush |
| Sharpness + Toughness | Pierce / stab |
| Sharpness + Conductivity | Shock / electrocute |
| Flammability + Fire Affinity | Burn / ignite |
| Ice Affinity | Freeze / slow |
| Arcane Conductivity | Magic / raw arcane |
| Reactivity | poison / corrosion |

A weapon made from materials with multiple high properties can combine damage types (e.g., a sword that both slashes and electrocutes).

### Machines and Engineering

Crafting extends to machinery — multi-part items built from several crafted Parts. Each machine provides a persistent world interaction.

| Machine | Parts needed | What it does |
|---|---|---|
| Drill | Blade/Bit + Gear + Frame | Bore through hard stone, open new passages |
| Elevator | Cable + Gear + Frame | Reach vertical heights, access cliffs |
| Battery | Conduit + Container × 2 | Store and distribute power to other machines |
| Bridge | Cable + Frame × 3 | Cross gaps and chasms |
| Pump | Piston + Container + Conduit | Move liquids, drain flooded areas |
| Furnace | Frame + Container + Heat source | Smelt ores, refine materials |
| Grinder | Blade/Bit + Gear + Frame | Grind materials into powder for separation |

Many material combinations can satisfy the same machine's requirements. The player must learn which materials in their world possess the needed properties. Once built, machines are placed in the world and can be reused.

Crafting can also produce new materials, not just finished items:

- **Separation** — break a mixed material into its constituent base materials (e.g., refine ore into separate metal and crystal components)
- **Refinement** — transform one material into another with improved or altered properties (1-to-1 conversion, e.g., smelting, alloying, infusing)
- **Alloying** — combine two or more materials into a new compound with averaged or hybrid properties

These processes let the player create materials with property combinations that do not exist in nature, enabling more advanced tools, weapons, and parts.
