# Podcaster

Mini-aplicación (SPA) para escuchar podcasts musicales: listado de los 100 más populares de Apple, detalle de cada podcast y detalle de cada episodio con reproductor.

## Cómo ejecutarla

Requisitos: Node 20 o superior.

```bash
npm install
```

| Modo                | Comando                                 | Qué hace                                                           |
| ------------------- | --------------------------------------- | ------------------------------------------------------------------ |
| Desarrollo          | `npm run dev`                           | Servidor en http://localhost:5173 con los assets **sin minimizar** |
| Desarrollo (bundle) | `npm run build:dev` + `npm run preview` | Bundle **concatenado sin minimizar** (con sourcemaps)              |
| Producción          | `npm run build` + `npm run preview`     | Bundle **concatenado y minimizado** en `dist/`                     |

Otros scripts:

| Comando                                   | Para qué                                                    |
| ----------------------------------------- | ----------------------------------------------------------- |
| `npm test`                                | Tests unitarios y de componentes (Vitest + Testing Library) |
| `npm run lint`                            | Linter (oxlint); falla si hay cualquier warning             |
| `npm run format` / `npm run format:check` | Formatter (Prettier)                                        |

## Tecnologías

- **React 19 + TypeScript** en modo `strict`.
- **Vite** como bundler. El modo se elige con `--mode`, y en `vite.config.ts` solo se minifica en `production`.
- **React Router** con `BrowserRouter`, para tener URLs limpias, sin `#`.
- **Context API** para el estado global (el indicador de carga).
- **CSS propio** con variables CSS, sin librerías de componentes ni de estilos.
- **Vitest + Testing Library**, **oxlint** y **Prettier**.

## Arquitectura: hexagonal (puertos y adaptadores)

El dominio y los casos de uso no dependen de React ni de iTunes. Todo lo externo se conecta mediante un **puerto** (una interfaz) y un **adaptador** que lo implementa.

```
src/
├── domain/                  Núcleo: no depende de nada
│   ├── Podcast.ts           Modelo (Podcast, Episode, PodcastDetail)
│   └── PodcastRepository.ts Puerto: qué datos necesita la aplicación
├── application/             Casos de uso (solo dependen del dominio)
│   ├── getTopPodcasts.ts
│   ├── getPodcastDetail.ts  Completa la descripción con la del listado
│   └── filterPodcasts.ts    Regla de filtrado por título y autor
├── infrastructure/          Adaptadores (implementan el puerto)
│   ├── itunes/              API de iTunes: DTOs, mappers y repositorio
│   └── cache/               Caché en localStorage y decorador del repositorio
├── ui/                      Adaptador de entrada: React
│   ├── pages/ components/ hooks/ context/ utils/ styles/
├── dependencies.ts          Composition root: conecta adaptadores y casos de uso
└── main.tsx
```

Las dependencias siempre apuntan hacia dentro:

```
ui  ──►  application  ──►  domain  ◄──  infrastructure
 └──── dependencies.ts (lo monta todo) ────┘
```

- **domain:** el modelo y el puerto `PodcastRepository` (`getTopPodcasts`, `getPodcastDetail`). No sabe de dónde vienen los datos.
- **application:** casos de uso que reciben el repositorio por parámetro. Por eso se testean con un repositorio falso, sin red (ver `getPodcastDetail.test.ts`).
- **infrastructure:**
  - `createItunesPodcastRepository` implementa el puerto contra iTunes. Los `dtos.ts` describen el formato de la API y los `itunesMappers.ts` lo traducen al dominio. Si la API cambia, solo se toca esta carpeta.
  - `createCachedPodcastRepository` es un **decorador**: envuelve cualquier repositorio y le añade la caché, sin que el repositorio ni los casos de uso lo sepan.
- **dependencies.ts:** el único sitio que decide qué adaptadores se usan (`caché(iTunes)`). Cambiar de fuente de datos es cambiar una línea.
- **ui:** las páginas usan custom hooks, y los hooks llaman a los casos de uso de `dependencies.ts`. Los componentes solo reciben props.

Para una app de tres vistas he mantenido el hexágono mínimo: un puerto, funciones en lugar de clases y sin contenedor de inyección de dependencias.

### Componentes

| Componente          | Por qué existe                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------- |
| `Layout` + `Header` | Estructura común: título enlazado a `/` e indicador de carga                             |
| `PodcastCard`       | Tarjeta de la vista principal                                                            |
| `PodcastSidebar`    | Barra lateral que comparten el detalle del podcast y el del episodio (por eso va aparte) |
| `EpisodeList`       | Contador y tabla de episodios                                                            |

### Custom hooks

- `useAsyncData(loader)`: hook genérico que ejecuta una carga, guarda el resultado y avisa al `LoadingContext` al empezar y al terminar. Ignora respuestas de cargas antiguas (por ejemplo, si el usuario cambia de podcast antes de que llegue la respuesta).
- `useTopPodcasts()` / `usePodcastDetail(id)`: hooks de una línea que llaman a los casos de uso.
- `useLoading()`: acceso tipado al contexto.

### Indicador de navegación

Cada carga de datos pone `isLoading = true` en el contexto y el `Header` muestra un spinner arriba a la derecha. Desaparece cuando la nueva vista ya tiene sus datos.

## Caché

Lo pide el enunciado: el listado y el detalle de cada podcast se guardan en **localStorage** con su fecha, y solo se vuelven a pedir si ha pasado más de un día.

- `withCache(key, fetcher)` (`infrastructure/cache/localStorageCache.ts`), aplicado mediante el decorador `createCachedPodcastRepository`, devuelve el dato cacheado si es reciente y, si no, llama al servicio y lo guarda.
- Claves: `podcasts` y `podcast-{id}`.
- **Qué se gana:** tras la primera visita, la navegación es prácticamente instantánea y no se repiten peticiones a iTunes.
- **Peticiones en curso compartidas:** si dos componentes piden el mismo dato a la vez (por ejemplo, con el doble render de `StrictMode` en desarrollo), solo sale una petición.
- **El detalle de episodio no hace ninguna petición:** reutiliza el detalle del podcast ya cacheado.
- **La descripción del podcast no viene en la API de lookup:** el caso de uso `getPodcastDetail` la toma del listado, que ya está en caché.

## Decisiones y limitaciones

- **Proxy CORS:** la API de iTunes no envía cabeceras CORS. El enunciado propone `allorigins.win`, pero en mis pruebas tampoco devolvía la cabecera CORS y la app no cargaba. Por eso las llamadas van a `/itunes/...` y el servidor de Vite las redirige a `itunes.apple.com` (`server.proxy` y `preview.proxy` en `vite.config.ts`), en desarrollo y en producción con `npm run preview`. Así no dependo de un servicio externo. En un despliegue estático haría lo mismo con una regla de rewrite del hosting (por ejemplo, `rewrites` en Vercel).
- **HTML en descripciones:** se pinta con `dangerouslySetInnerHTML` porque el enunciado pide mostrarlo interpretado. En un producto real lo sanearía antes (por ejemplo con DOMPurify).
- **Responsive:** el enunciado solo exige Chrome de escritorio, pero la rejilla es fluida y el detalle pasa a una columna en pantallas estrechas.
- **Sin SSR (Next.js):** el enunciado pide una SPA (toda la navegación en el navegador) y guardar los datos en el navegador durante un día. Next.js está pensado para generar las páginas en el servidor, que no tiene acceso al localStorage del usuario, así que React + Vite resuelve lo pedido con menos piezas.

## Tests

```bash
npm test
```

- `application/getPodcastDetail.test.ts`: caso de uso probado con un repositorio falso (la ventaja del puerto).
- `application/filterPodcasts.test.ts`: filtrado por título y autor.
- `infrastructure/cache/localStorageCache.test.ts`: caducidad a las 24 h, que el servicio solo se llama una vez y que no se duplican peticiones simultáneas.
- `infrastructure/itunes/itunesMappers.test.ts`: traducción de las respuestas de iTunes al dominio.
- `ui/utils/format.test.ts` y `ui/components/PodcastCard.test.tsx`: formato de duración, renderizado y enlace al detalle.
