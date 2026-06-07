# Claude Tweaks — Project Instructions

Extensión Chrome MV3 que personaliza ancho y tipografía en claude.ai.

## Stack

- Chrome Extension Manifest V3 (sin build step, sin bundler)
- Vanilla JS + CSS, sin dependencias
- Archivos productivos: `manifest.json`, `content.js`, `panel.css`, `icons/`

## Versionado — REGLA DURA

La versión vive en **`manifest.json` → `version`** (single source of truth) y DEBE estar sincronizada con un **tag de git** del mismo nombre prefijado con `v`.

```text
manifest.json "1.2.3"   ⇄   git tag v1.2.3
```

### Workflow obligatorio para bumpear versión

NUNCA editar `manifest.json` version a mano sin completar TODO el ciclo. Si parás a mitad de camino, el repo queda inconsistente.

1. **Decidir bump** según semver:
   - `PATCH` (1.0.0 → 1.0.1): bug fix sin cambio de comportamiento visible
   - `MINOR` (1.0.0 → 1.1.0): feature nueva, retrocompatible
   - `MAJOR` (1.0.0 → 2.0.0): breaking change (rompe storage keys viejas, cambia API del panel)
2. **Editar `manifest.json`** → campo `version`
3. **Commit**: `chore: bump version to X.Y.Z`
4. **Tag anotado**: `git tag -a vX.Y.Z -m "Release X.Y.Z"`
5. **Push con tags**: `git push && git push --tags`
6. **Regenerar ZIP**: `powershell -ExecutionPolicy Bypass -File scripts/package.ps1`
   - El nombre del ZIP se deriva de `manifest.json`, así que el archivo queda `claude-tweaks-vX.Y.Z.zip` automáticamente
7. **Subir el ZIP al Chrome Web Store** (developer dashboard)

### Reglas de Chrome Web Store sobre versión

- No podés subir un ZIP con una versión ya publicada → siempre subir
- No podés bajar de versión → solo monotónica creciente
- Formato: 1 a 4 enteros separados por puntos. Usamos **semver 3 partes** (`X.Y.Z`)

### Cómo verificar que está sincronizado

```powershell
# Versión declarada en manifest
(Get-Content manifest.json -Raw | ConvertFrom-Json).version

# Último tag en git
git describe --tags --abbrev=0
```

Los dos valores DEBEN coincidir (salvo el prefijo `v` del tag). Si difieren, algo se saltó del workflow — investigá antes de seguir.

## Iconos

- **Source of truth**: `media/logo.png` (cuadrado, mínimo 512x512)
- **Derivados versionados**: `icons/icon{16,32,48,128}.png`
- Si actualizás el logo, regenerá los 4 tamaños: `powershell -ExecutionPolicy Bypass -File scripts/generate-icons.ps1`
- Nunca editar manualmente los `icon*.png` — son artefactos, se reconstruyen

## Empaquetado

`scripts/package.ps1` arma el ZIP que sube al Store. Incluye SOLO: `manifest.json`, `content.js`, `panel.css`, `icons/`. Excluye `.git`, `media/`, `scripts/`, `*.md`, ZIPs viejos. Si agregás un asset productivo nuevo (ej: `popup.html`), actualizá la lista `$include` del script.

## Permisos del manifest

- `storage`: guardar preferencias del usuario (ancho, tamaño de letra) en `chrome.storage.local`. No se transmite a ningún servidor.

Si en el futuro agregás un permiso nuevo, justificá ACÁ por qué se necesita — Chrome Web Store pide justificación de cada permiso en el formulario de publicación, y este archivo es la referencia.

## NO hacer

- No agregar bundler (webpack/vite/rollup) — la extensión es 3 archivos planos, no necesita build
- No introducir frameworks (React/Vue) — overkill para un panel de settings
- No agregar permisos sin justificación documentada en este archivo
- No editar `icons/icon*.png` a mano (son derivados de `media/logo.png`)
- No empezar a bumpear versión sin completar TODO el ciclo (manifest + commit + tag + push + ZIP)
