# Crafting System

## Overview

Crafting is driven by experimentation. The player picks an item form and fills its slots with materials. Success creates the item, failure consumes the materials but grants knowledge. Some operations can be performed anywhere; others require a station.

---

## Core Loop

1. Gather materials from the world
2. Examine and test them
3. Pick a known form and put a material into each slot
4. Craft
   - **Success** → the item is created and the recipe recorded
   - **Failure** → a minimum value was missing; the materials are consumed and every property that was too low is revealed
   - **Weapon without damage type** → the materials are consumed and every value a damage type depends on is revealed roughly
5. Repeat with new materials and forms

There is no chance involved: the same materials in the same form always give the same result.

---

## Forms

The player starts with Knife, Rope and Testing Hammer. Crafting a form for the first time reveals further ones.

| Crafting | Reveals |
|---|---|
| Knife | Spear, Sword |
| Rope | Winter Coat, Swamp Boots |
| Testing Hammer | Pickaxe, Furnace |
| Pickaxe | Wiring Rig, Club |
| Furnace | Heat Shield, Lab Table |
| Wiring Rig | Wand |
| Winter Coat | Diving Harness |

Each slot may require minimum values:

| Form | Slots |
|---|---|
| Knife | Blade: Sharpness 4 · Grip |
| Rope | Fibre: Flexibility 5 · Fibre: Flexibility 5 |
| Testing Hammer | Head: Hardness 5 · Handle |
| Pickaxe | Head: Hardness 5 · Handle: Toughness 4 |
| Furnace | Wall: Heat Resistance 5 · Frame: Toughness 4 · Fuel: Flammability 5 |
| Wiring Rig | Wire: Conductivity 4 · Holder |
| Lab Table | Plate: Corrosion Resistance 4 · Frame: Toughness 4 |
| Winter Coat | Lining: Insulation 6 · Seam: Flexibility 4 |
| Heat Shield | Layer: Heat Resistance 6 · Strap: Flexibility 4 |
| Swamp Boots | Sole: Corrosion Resistance 5 · Shaft: Flexibility 4 |
| Diving Harness | Weight: Density 6 · Strap: Flexibility 4 |
| Sword | Blade: Hardness 4 · Grip |
| Spear | Tip: Sharpness 4 · Shaft: Toughness 4 |
| Club | Head · Handle: Toughness 4 |
| Wand | Focus · Shaft |

A weapon also fails if the material in its first slot deals no damage type. A successful weapon also reveals the values behind its damage types.

Crafted items are kept for good: they do not wear out and are not used up. An item is named after the material in its first slot.

---

## Recipe Discovery

- Once a combination succeeds, the exact result is recorded as a permanent recipe
- Recipes can be looked up by the player and repeated with the same ingredients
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

*The prototype has the Furnace (heat testing, alloying), the Testing Hammer, Wiring Rig and Lab Table (testing) and the found Infusion Altar (testing). Workbench, Anvil and the other operations below are planned.*

Stations are not always required — basic operations can be performed anywhere. Stations expand the player's capabilities by unlocking more advanced operations.

- **Craftable** — the player can build stations once they have the right materials and tools
- **Found** — some stations exist in the world and can be used immediately, potentially unlocking operations before the player could build them

**Examples of stations:**
| Station | Available operations |
|---|---|
| Workbench | Basic assembly, combine parts |
| Furnace | Smelting, heat testing, refinement, alloying |
| Anvil | Shaping, hardening, weapon forging |
| Lab Table | Separation, analysis, chemical testing |
| Infusion Altar | Magical affinity crafting |

---

## Crafted Item Types

Every crafted output falls into one of three categories. The prototype has tools (including protective gear and testing devices) and weapons; parts are planned.

- **Tools** — enable new interactions (drills, elevators, batteries, wiring, testing equipment)
- **Weapons** — deal damage and exploit enemy weaknesses (swords, spears, clubs, wands)
- **Parts** — components used in larger machines or structures (gears, cables, frames, circuits)

Items are defined by their form and the properties its slots require, not by fixed ingredients. The same form made from different materials gives different items, such as a bone sword or a crystal sword.

---

## Item Capabilities

The core of progression is unlocking new verbs — each item does something concrete in the world based on the material properties used to craft it.

**The tables below are fixed game rules.** They never change between worlds or playthroughs. The player can always rely on Insulation ≥ 6 stopping cold, Sharpness + Hardness making a cutting weapon, and so on. Only the material names and their hidden property values are procedurally generated — the rules of the world are stable.

### Tool Capabilities

Tools enable the player to interact with the environment. Capabilities unlock when material properties meet or exceed a threshold.

In the prototype, the crafted form opens a region (see the slot minimums above). Building structures, transferring energy and batteries are planned; Energy Storage can be tested but has no use yet.

| Property threshold | Unlocks |
|---|---|
| Sharpness ≥ 4 | Cut fibrous plants, harvest vines |
| Hardness ≥ 5 | Mine crystalline rock, break shells |
| Toughness ≥ 4 | Build durable structures, withstand impacts |
| Flexibility ≥ 5 | Craft ropes, bridges, grappling hooks (prototype: ropes) |
| Insulation ≥ 6 | Enter frozen regions without freezing |
| Heat Resistance ≥ 6 | Enter volcanic zones without burning |
| Corrosion Resistance ≥ 5 | Cross acid pools, handle reactive materials |
| Conductivity ≥ 4 | Build wires, transfer energy between machines |
| Energy Storage ≥ 5 | Build batteries, power machines |
| Density ≥ 6 | Build pressure-resistant gear, dive deep |

*Planned:* The same material property can unlock different capabilities depending on the tool shape. For example, Hardness used in a Pickaxe enables mining, while Hardness in a Hammer enables shaping metal at the anvil.

### Weapon Damage Types

Weapons apply damage based on the dominant properties of the materials used.

The damage types come from the material in the weapon's first slot.

| Required values | Damage type |
|---|---|
| Sharpness 5 + Hardness 5 | Cut / slash |
| Hardness 5 + Density 6 | Blunt / crush |
| Sharpness 5 + Toughness 5 | Pierce / stab |
| Sharpness 4 + Conductivity 5 | Shock / electrocute |
| Flammability 5 + Fire Affinity 5 | Burn / ignite |
| Ice Affinity 6 | Freeze / slow |
| Arcane Conductivity 6 | Magic / raw arcane |
| Reactivity 6 | Poison / corrosion |

A weapon made from materials with multiple high properties can combine damage types (e.g., a sword that both slashes and electrocutes).

In the prototype only Shock and Burn have an effect: the boss needs both. One weapon with both types or two separate weapons will do.

### Machines and Engineering

*Planned, not in the prototype yet.*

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
- **Alloying** — combine two materials at the furnace into a new compound with averaged properties, rounded up

Only alloying is in the prototype so far. It needs a Furnace and two different materials, uses one sample of each and yields one sample of the alloy. It takes no day. Alloys can be tested, used and alloyed again like other materials, but they have no deposit: every sample has to be made.

These processes let the player create materials with property combinations that do not exist in nature, enabling more advanced tools, weapons, and parts.
