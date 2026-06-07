# Claude Tweaks

Extensión de Chrome / Brave que te permite personalizar el **ancho del chat** y el **tamaño de letra** en [claude.ai](https://claude.ai).

Pensada para gente que quiere aprovechar pantallas grandes (claude.ai por default usa un ancho fijo angosto) o que necesita texto más legible.

![Panel abierto sobre una conversación de Claude](store-assets/screenshot-3-chat-open.png)

## Características

- 🎚️ Control de ancho del chat: de 50% a 100% del viewport
- 🔤 Control del tamaño de letra: de 1.0rem a 3.0rem, con paso fino de 0.05rem
- 💾 Tus preferencias se guardan localmente — sin servidores, sin tracking
- ⌨️ Atajo `Esc` para cerrar el panel
- 🎨 UI con glassmorphism y animaciones suaves
- 🪶 Cero dependencias, ~37 KB total

## Instalación

### Desde el Chrome Web Store
*(próximamente)*

### Instalación manual (modo desarrollador)

1. Cloná o descargá este repositorio
2. Abrí `chrome://extensions/` (o `brave://extensions/`)
3. Activá **Modo desarrollador** (esquina superior derecha)
4. Click en **"Cargar descomprimida"** → seleccioná la carpeta del repo
5. Andá a [claude.ai](https://claude.ai) — vas a ver el botón violeta abajo a la derecha

## Capturas

| Landing limpia | Panel abierto | Chat con la fuente agrandada |
|---|---|---|
| ![](store-assets/screenshot-1-landing-closed.png) | ![](store-assets/screenshot-2-landing-open.png) | ![](store-assets/screenshot-3-chat-open.png) |

## Política de privacidad

**Claude Tweaks no recolecta, transmite ni almacena información personal de ningún tipo.**

Específicamente:
- ✅ Tus preferencias (ancho elegido, tamaño de letra) se guardan **únicamente** en el `localStorage` de tu navegador, en la propia página `claude.ai`
- ✅ Esos datos **nunca salen de tu máquina**
- ✅ La extensión **no contacta a ningún servidor externo**
- ✅ No hay analytics, no hay telemetría, no hay tracking
- ✅ No leemos ni inspeccionamos tus conversaciones de Claude — la extensión solo aplica CSS sobre la página

El único permiso solicitado en el `manifest.json` es `"storage"`, y se usa exclusivamente para persistir tus dos configuraciones (ancho y tamaño de letra) entre sesiones.

El código fuente completo está disponible en este repo. Auditable, ~100 líneas de JS.

## Desarrollo

Stack: Chrome Extension Manifest V3 + Vanilla JS + CSS. Sin bundler, sin build step.

```text
manifest.json    → declaración del MV3
content.js       → lógica del panel + inyección de estilos
panel.css        → estilos de la UI flotante
icons/           → iconos derivados de media/logo.png
scripts/         → utilidades (empaquetado, generación de iconos)
```

### Comandos

```powershell
# Generar los 4 tamaños de icono desde media/logo.png
powershell -ExecutionPolicy Bypass -File scripts/generate-icons.ps1

# Empaquetar para Chrome Web Store
powershell -ExecutionPolicy Bypass -File scripts/package.ps1
```

Ver [CLAUDE.md](CLAUDE.md) para la convención de versionado y workflow de release.

## Licencia

MIT

## Autor

Hecho por [@Feriksson](https://github.com/Feriksson).
