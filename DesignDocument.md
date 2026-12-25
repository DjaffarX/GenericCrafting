# Generic Procedural Crafting System

## Vision

Create a crafting game where every world is a new scientific puzzle. Materials, recipes, and item properties are procedurally generated so that players cannot rely on wikis or prior knowledge. Progression is driven by experimentation and discovery.

---

## World Setting

The player arrives on an uncharted fantasy world — a strange, ancient place with no explanation of how they came to be there. They carry nothing and know nothing of the land, its materials, its creatures, or its natural laws.

This is not a sci-fi planet. The world is mystical and organic: crystalline mountains, glowing forests, deep ruins, and fantastical substances like Duskwood, Lumen Crystal, Black Resin, and Sky Stone. Materials and creatures follow an unknown logic that the player must uncover through experimentation.

The world does not explain itself. The mystery of the arrival — portal, summoning, rebirth, or something else — is never resolved. The focus is on the present: learning the world as it is.

---

## Core Principles

1. Materials are abstract and procedurally generated.
2. Recipes are property-based, not ingredient-based.
3. Crafted items unlock new capabilities instead of providing only stat upgrades.
4. Player knowledge is the primary form of progression.
5. Every world should feel like learning a new set of natural laws.
6. The world is a sandbox — the player sets their own goals, with late-game boss encounters as the ultimate challenges.
7. **The rules of the world are constant.** Capability thresholds (e.g., Insulation ≥ 6 stops cold, Sharpness + Hardness makes a cutting weapon) are fixed game rules that never change. Only the mapping from materials to properties is procedurally generated. This gives the player a stable framework for experimentation.

---

## Material System

Materials are the foundation of the system — procedurally generated with hidden properties that the player discovers through experimentation. Each material has a Knowledge level (0–100%) that tracks what the player has learned about it.

See [MaterialSystem.md](MaterialSystem.md) for full details on material generation, properties, and the knowledge discovery system.

---

## Crafting System

Crafting is driven by experimentation. The player picks a known item form and fills its slots with materials. Success creates the item and records the recipe; failure consumes the materials but reveals what was missing. New forms are discovered by crafting. Stations can be crafted or found in the world.

See [CraftingSystem.md](CraftingSystem.md) for full details on stations, operations, recipe discovery, and material crafting.

---

## Discovery Loop

```
Explore
↓
Find materials
↓
Experiment
↓
Learn properties
↓
Craft tools, weapons, and parts
↓
Unlock new environments / defeat bosses
↓
Find new materials
↓
Repeat
```

---

## Progression Philosophy

Crafting should unlock capabilities, not just stronger equipment.

**Avoid:** Copper → Iron → Steel → Mythril

**Prefer:**
```
Fire
↓
Electricity
↓
Chemistry
↓
Pressure
↓
Flight
↓
Advanced Technologies
```

---

## Environmental Challenges

The world creates demand for material properties.

**Examples:**

**Frozen Region**  
Requires:
- Insulation
- Heat generation

**Acid Swamp**  
Requires:
- Corrosion resistance

**Deep Ocean**  
Requires:
- Pressure resistance

**Volcanic Zone**  
Requires:
- Heat resistance

The player asks: *"Which materials solve this problem?"*  
instead of: *"Which tier of armor do I need?"*

---

## Machines and Engineering

Crafting extends to machinery — multi-part items built from several crafted components. Many material combinations can satisfy the same machine's requirements, so the player must learn which materials in their world possess the needed properties.

See [CraftingSystem.md](CraftingSystem.md) for examples and details.

---

## Combat

Standard enemies have procedural weaknesses that encourage experimentation.

**Examples:**
- Vulnerable to heat
- Vulnerable to electricity
- Vulnerable to poison

The player crafts weapons specifically for encountered threats.

### Boss Enemies

Bosses are the primary late-game challenges — major encounters that require the player to master the world's material system.

**Characteristics:**
- Each boss has multiple distinct weaknesses that must all be covered (e.g., heat and electrical damage), either by one weapon or by separate ones
- Bosses are gated behind environmental challenges, so the player must craft appropriate tools just to reach them
- A single weapon is rarely enough — the player must craft different equipment for each phase or aspect of the fight

Bosses serve as the sandbox's ultimate goal: the player experiments with materials, refines them, and builds specialized gear to overcome each unique encounter.

---

## Knowledge as Progression

The player's most valuable resource is knowledge. Every material and item has a Knowledge level (0–100%) that persists throughout the playthrough and forms the basis of progression.

At first, a material is a blank slate. Through testing and crafting, the player uncovers its properties, unlocks its uses, and eventually masters it.

**Example progression for a single material:**

```
I found something.                    Unknown Find 1
↓
[Look] → It's a metal called Vorite.
↓
[Hand tests] → Rough ranges for its properties.
↓
[Device tests] → Exact values.
↓
[Craft] → Success or failure confirms single properties.
↓
Vorite is mastered. (100%)
↓
Vorite counts +1 on each property in later crafts.
```

The percentage follows only from what is known about the material.

For the full list of discovery operations and knowledge thresholds, see [MaterialSystem.md](MaterialSystem.md).

---

## Current Prototype

A browser prototype lives in `web/` and is published to GitHub Pages: https://djaffarx.github.io/GenericCrafting/ (German UI).

**Playable:** seven regions gated by crafted gear, 21 materials per world, 15 item forms, rough tests by hand and exact tests with devices, alloying, limited deposits, one boss.

**Not built yet:**

- Machines and parts (only the testing devices and the Furnace exist)
- Workbench and Anvil, separation and refinement other than alloying
- Standard enemies, boss phases
- Effects for damage types other than Shock and Burn
- Any use for Energy Storage
- Heat generation as a requirement (the Frost Field only needs insulation)
- Item knowledge (only materials have a Knowledge level)
- Blueprints found in the world

**Regions and what opens them:**

| Region | Requires |
|---|---|
| Glade | start |
| Vine Thicket | Knife |
| Crystal Peaks | Pickaxe |
| Frost Field | Winter Coat |
| Acid Swamp | Swamp Boots |
| Sunken Ruins (holds the Infusion Altar) | Diving Harness and Rope |
| Ember Cauldron (boss) | Heat Shield |

The boss, the Cauldron Warden, needs weapons that deal both Shock and Burn damage.

**Open balance questions** (from simulated play):

- The start is very safe: hand tests reveal enough for the first items.
- Waiting for deposits to regrow costs only days, and days have no consequence yet.
- One good material often solves several problems.
- Full mastery (100%) is rarely reached, and alloying is never required.

---

## Ultimate Goal

The game is a sandbox — there is no single scripted path. The player's arc is:

1. **Survive and explore** — learn the world's basic materials and properties.
2. **Experiment and build** — craft tools, weapons, and parts to reach new areas.
3. **Refine and master** — separate and transform materials to create property combinations unavailable in nature.
4. **Challenge the bosses** — use everything learned to craft specialized gear and defeat each late-game encounter.

The game should feel less like memorizing recipes and more like:
- discovering chemistry,
- learning engineering,
- conducting experiments,
- and uncovering the physical laws of a new world.

Every new world should require the player to become a scientist again.
