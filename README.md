# Generic Crafting

Browser prototype of the design in [DesignDocument.md](DesignDocument.md). No build step and no dependencies.

- Run locally: `python3 -m http.server -d web`, then open http://localhost:8000
- Test: `npm test`
- Deploy: pushing to `main` publishes `web/` to GitHub Pages (Settings → Pages → Source: "GitHub Actions")

## Prototype rules

These choices are not all reflected in the design documents yet:

- The player picks a form and fills its slots; new forms are discovered by crafting.
- A craft fails only when a minimum value is missing. Materials are lost and the failing property is revealed.
- Only tests and crafting reveal properties: rough ranges by hand, exact values with a device.
- All properties use a 0–10 scale. Alloying happens at the furnace.
- Finds are anonymous until they are examined, tested or used in a craft; only then is the name learned.
- Each gathering trip takes a day. Strong materials have small deposits that regrow slowly, plain ones large deposits that regrow fast.
