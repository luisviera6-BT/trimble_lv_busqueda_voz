# Trimble LV · Voice File Search Prototype

![License MIT · Web Speech API · Static site · No build](./assets/badges.svg)

**[Open the live demo](https://luisviera6-bt.github.io/trimble_lv_busqueda_voz/)** · [Quick start](#quick-start) · [En español](#en-español)

Search BIM/CAD project files by voice in Spanish and filter matches by file type (`.ifc`, `.dwg` or `.pdf`). This lightweight browser prototype uses the Web Speech API (`es-ES`) with plain HTML, CSS and JavaScript. It has no external dependencies or build step.

This proof of concept explores document search in Trimble Connect workflows. It currently searches four sample records in [script.js](./script.js). Connecting to a live Trimble Connect project is a future step.

## Quick start

[Open the HTTPS demo](https://luisviera6-bt.github.io/trimble_lv_busqueda_voz/) or run a static server from the project directory and open [localhost on port 8000](http://localhost:8000/).

```sh
python3 -m http.server 8000
```

1. Leave **Filtrar por tipo** set to **Todos** or select **IFC**.
2. Click **🎤 Hablar**, allow microphone access and say “Busca archivo puente.ifc”.
3. Check the transcript next to **Dijiste**. If the browser transcribes the filename as `puente.ifc`, the table shows `puente.ifc`, `.ifc` and `v2.3`.

If the browser spells out the extension, try saying just “puente”. After changing the filter, click **🎤 Hablar** and repeat the search.

## Features

- Shows **Escuchando...** when listening starts and displays the recognized words.
- Matches partial filenames regardless of case and strips the optional phrase `busca archivo `.
- Applies the selected file type to each new voice search.
- Lists the name, type and version of each match.

## Browser support

Use Chrome or Edge with `SpeechRecognition` or `webkitSpeechRecognition` available. Microphone access requires HTTPS or `localhost` and your permission. Speech recognition is set to Spanish (Spain).

## Architecture

```mermaid
flowchart LR
  Mic[Microphone] --> Speech["Web Speech API (es-ES)"]
  Speech --> Query[Query normalizer]
  Filter[Type filter] --> Query
  Query --> Catalog["Sample BIM/CAD catalog"]
  Catalog --> Results[Results table]
```

## Project structure

| Path | Purpose |
| --- | --- |
| [index.html](./index.html) | Spanish voice controls, transcript, type selector and results table |
| [script.js](./script.js) | Speech recognition, sample catalog, filename matching and table rendering |
| [styles.css](./styles.css) | Page, button and table styles |
| [assets/badges.svg](./assets/badges.svg) | Local README badge strip |
| [README.md](./README.md) | English and Spanish setup and usage guide |
| [LICENSE](./LICENSE) | MIT license |
| [.gitignore](./.gitignore) | Local files and directories excluded from Git |

## Contributing

Test changes with **Todos** and a specific file type. For example, “puente” should match `puente.ifc` with **IFC** selected and leave the table empty with **PDF** selected. Include your browser, the transcript and the selected filter in bug reports.

## En español

Busca archivos de proyectos BIM/CAD por voz y filtra los resultados por tipo (`.ifc`, `.dwg` o `.pdf`). El prototipo usa la Web Speech API en español de España (`es-ES`) y funciona con HTML, CSS y JavaScript, sin dependencias externas ni pasos de compilación.

Esta prueba de concepto explora cómo buscar documentos por voz en Trimble Connect. Por ahora, la búsqueda se limita a cuatro registros de ejemplo en [script.js](./script.js). La conexión a un proyecto real de Trimble Connect queda para una etapa futura.

### Primeros pasos

[Abre la demo por HTTPS](https://luisviera6-bt.github.io/trimble_lv_busqueda_voz/) o ejecuta este comando desde la carpeta del proyecto y abre [localhost en el puerto 8000](http://localhost:8000/).

```sh
python3 -m http.server 8000
```

1. En **Filtrar por tipo**, deja **Todos** o elige **IFC**.
2. Pulsa **🎤 Hablar**, permite el acceso al micrófono y di «Busca archivo puente.ifc».
3. Revisa la transcripción junto a **Dijiste**. Si el navegador reconoce `puente.ifc`, verás el nombre del archivo, el tipo `.ifc` y la versión `v2.3` en la tabla.

Si el navegador escribe la extensión con palabras, prueba a decir solo «puente». Cuando cambies el filtro, vuelve a pulsar **🎤 Hablar** y repite la búsqueda.

### Cómo funciona la búsqueda

El buscador muestra **Escuchando...** al iniciar el reconocimiento y luego presenta la transcripción. Omite la frase opcional «busca archivo» y busca coincidencias parciales en los nombres sin distinguir entre mayúsculas y minúsculas. La tabla muestra el nombre, el tipo y la versión de cada archivo que coincide con la búsqueda y el filtro.

### Navegadores compatibles

Usa Chrome o Edge con `SpeechRecognition` o `webkitSpeechRecognition` disponible. Para usar el micrófono, abre la página por HTTPS o en `localhost` y concede el permiso de acceso.

### Cómo contribuir

Prueba los cambios con **Todos** y con un tipo de archivo específico. Al decir «puente», debería aparecer `puente.ifc` con **IFC** y la tabla debería quedar vacía con **PDF**. Si detectas un problema, indica qué navegador usaste, qué texto se reconoció y qué filtro elegiste.

## License

[MIT](./LICENSE) © 2026 [Luis Viera](https://github.com/luisviera6-BT)
