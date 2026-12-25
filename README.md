# Generic Crafting

Browser prototype of the design in [DesignDocument.md](DesignDocument.md). No build step and no dependencies.

- Run locally: `python3 -m http.server -d web`, then open http://localhost:8000
- Test: `npm test`
- Deploy: pushing to `main` publishes `web/` to GitHub Pages (Settings → Pages → Source: "GitHub Actions")

## Design

[CraftingSystem.md](CraftingSystem.md) and [MaterialSystem.md](MaterialSystem.md) describe the rules and mark what is only planned. [DesignDocument.md](DesignDocument.md) holds the overall vision and lists what is still missing.
