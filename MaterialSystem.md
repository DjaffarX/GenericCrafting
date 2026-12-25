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

All values are on a scale from 0 to 10.

The player initially sees:

**Unknown Find 1**  
*Properties: Unknown*

The name is learned with the first examination, test or craft that reveals something about the material. Properties are discovered through experimentation.

---

## Material Knowledge

Each material has a Knowledge level (0–100%) that shows how much the player has learned about it. Only tests and crafting reveal properties; the percentage is derived from what is known and unlocks nothing by itself. A property known roughly counts half, an exact one counts fully. Having looked at the material (which shows its category) counts like one more property.

### Hand Tests

Always available and free. They reveal only a range: low (0–3), medium (4–6) or high (7–10).

| Test | Properties |
|---|---|
| Look | Category |
| Strike | Hardness, Density |
| Bend | Flexibility, Toughness |
| Rub and feel | Sharpness, Insulation, Conductivity, Energy Storage |
| Ignite | Flammability, Heat Resistance |
| Drip | Corrosion Resistance, Reactivity |
| Sense | Fire Affinity, Ice Affinity, Arcane Conductivity |

### Device Tests

Reveal exact values and consume one sample.

| Device | Properties |
|---|---|
| Testing Hammer | Hardness, Density, Sharpness, Toughness, Flexibility |
| Furnace | Heat Resistance, Flammability, Insulation |
| Wiring Rig | Conductivity, Energy Storage |
| Lab Table | Corrosion Resistance, Reactivity |
| Infusion Altar (found on the first trip to the Sunken Ruins) | Fire Affinity, Ice Affinity, Arcane Conductivity |

### Crafting

A successful craft confirms the properties the form required, and for a weapon those behind its damage types. A failed one reveals every property that was too low. A weapon that fails only for lack of a damage type reveals roughly all values a damage type depends on.

### Mastery

At 100% a material is mastered and counts +1 on each property in later crafts. Alloying uses the unboosted values.

---

## Deposits

Every gathering trip takes one day and yields up to three finds, one each of different materials. A region's materials take turns, so all of them show up. Each material has a limited deposit that regrows over time:

| Material | Deposit | Regrows 1 |
|---|---|---|
| Plain (no value of 7 or more) | 9 | every day |
| Strong (1–2 such values) | 6 | every 3 days |
| Very strong (3 or more) | 3 | every 6 days |

---

## Material Generation

Every world generates its materials from a seed. Properties are random, with a few guarantees so that every world can be finished.

Names fit the category, or are pure inventions that are easy to pronounce:

| Category | Examples |
|---|---|
| Metal | Aelerz, Fenstahl |
| Plant | Vorholz, Kaelfarn |
| Stone | Kaelbasalt, Ysaschiefer |
| Crystal | Grimquarz, Nyxopal |
| Resin | Torlack, Grimpech |
| Invented | Zefira, Tirazan |

Names and categories do not imply properties. A material that looks like a plant may conduct like a metal.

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

### Magical
Every material has these values, but most are 0.

- Fire Affinity
- Ice Affinity
- Arcane Conductivity
