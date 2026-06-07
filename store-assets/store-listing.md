# Chrome Web Store — Listing Copy

Material para pegar en el formulario de publicación del Chrome Web Store. Cada bloque tiene su propio campo del wizard.

---

## Nombre (Name)

```
Claude Tweaks
```

> Ya viene del `manifest.json → name`. El Store lo toma de ahí, no lo edites en el form.

---

## Descripción corta (Summary) — máx. 132 caracteres

```
Personaliza el ancho del chat y el tamaño de letra en claude.ai. Configurable en tiempo real, sin tracking, todo local.
```

(118 caracteres — entra justo con margen)

---

## Descripción larga (Description) — hasta 16,000 caracteres

```
Claude Tweaks le da control total sobre la presentación visual de claude.ai.

¿POR QUÉ?

claude.ai por default usa un ancho de chat fijo que no aprovecha pantallas grandes y un tamaño de letra que puede resultar incómodo para sesiones largas. Esta extensión soluciona ambas cosas con dos sliders simples.

QUÉ HACE

• Ajuste de ancho: de 50% a 100% del viewport, en pasos de 1%
• Ajuste de tamaño de letra: de 1.0rem a 3.0rem, en pasos finos de 0.05rem
• Los cambios se aplican en tiempo real mientras movés los sliders
• Tus preferencias se guardan automáticamente y persisten entre sesiones

CARACTERÍSTICAS

• Panel flotante con UI moderna (glassmorphism, animaciones suaves)
• Atajo de teclado Esc para cerrar el panel
• Botón "Restablecer" para volver a los valores por default
• Footer con la versión instalada (útil para reportar bugs)

PRIVACIDAD

Claude Tweaks NO recolecta datos. No hay servidores externos, no hay telemetría, no hay tracking.

• Tus preferencias se guardan únicamente en el localStorage de claude.ai
• La extensión no lee ni inspecciona tus conversaciones
• El código fuente completo es público en GitHub y auditable

PERMISOS

Solo solicita el permiso "storage", exclusivamente para persistir tus dos configuraciones (ancho y tamaño de letra) entre sesiones de claude.ai.

CÓDIGO ABIERTO

Repo público en https://github.com/Feriksson/claude-tweaks
Reportar bugs o pedir features ahí.
```

---

## Categoría

**Productivity** (Productividad)

---

## Idioma

**Spanish** (idioma principal). Opcional: agregar English como secundario si querés traducir descripciones.

---

## Justificación de permisos

### Permiso: `storage`

```
Se usa exclusivamente para guardar las dos preferencias del usuario (ancho del chat y tamaño de letra) en chrome.storage.local, para que persistan entre sesiones del navegador. No se transmite a ningún servidor externo.
```

### Justificación de host permission (`https://claude.ai/*`)

```
La extensión inyecta un panel de configuración y aplica reglas CSS sobre claude.ai para personalizar la presentación visual. No se accede ni se procesa el contenido de las conversaciones del usuario — únicamente se aplican estilos al DOM de la página.
```

### Justificación de "remote code" (declarar NO)

```
La extensión NO ejecuta código remoto. Todos los scripts están empaquetados en el ZIP que se sube al Store.
```

---

## URL de política de privacidad

```
https://github.com/Feriksson/claude-tweaks#política-de-privacidad
```

> El anchor apunta a la sección "Política de privacidad" del README. GitHub genera el slug automáticamente desde el heading.

---

## Single purpose declaration

```
La extensión tiene un único propósito: permitir al usuario personalizar el ancho del chat y el tamaño de letra en claude.ai, mediante un panel de configuración flotante.
```

---

## Screenshots

| Archivo | Descripción para el caption |
|---|---|
| `screenshot-1-landing-closed.png` | Acceso discreto desde el botón flotante |
| `screenshot-2-landing-open.png` | Dos sliders simples: ancho del chat y tamaño de letra |
| `screenshot-3-chat-open.png` | El cambio se aplica en tiempo real sobre tu conversación |

Subir las 3 en ese orden. Web Store muestra hasta 5 — si después querés sumar más, hay espacio.

---

## Promo tile (opcional, recomendado)

Tamaño: **440×280**

Por ahora no lo armé. Si querés, lo hacemos: tomo el icono + un fondo de gradiente violeta + el texto "Claude Tweaks" y lo monto a tamaño exacto.
