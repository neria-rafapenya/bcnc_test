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

## Arquitectura

He buscado la estructura más simple que separe responsabilidades, sin capas de más para una app de tres vistas:

```
src/
├── types/       Modelo de la app (Podcast, Episode, PodcastDetail)
├── services/    Acceso a datos: llamadas a iTunes, mappers DTO → modelo y caché
├── context/     LoadingContext (estado global: ¿hay una carga en curso?)
├── hooks/       Custom hooks que conectan la UI con los servicios
├── components/  Componentes reutilizables y sin lógica de datos
├── pages/       Una página por ruta: compone componentes y usa hooks
└── utils/       Funciones puras (filtrado y formato de fechas y duraciones)
```

Las dependencias van en una sola dirección: `pages → hooks → services → types`.

- **services** es lo único que conoce la API de iTunes. Los `dtos.ts` describen su formato y los `mappers.ts` lo traducen a nuestro modelo, así que si la API cambia solo se toca esta carpeta.
- **hooks** esconden cómo se obtienen los datos. Una página solo hace `usePodcastDetail(id)` y recibe el detalle o `null`.
- **components** reciben datos por props y pintan, nada más, lo que los hace fáciles de testear y reutilizar.

### Componentes

| Componente          | Por qué existe                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------- |
| `Layout` + `Header` | Estructura común: título enlazado a `/` e indicador de carga                             |
| `PodcastCard`       | Tarjeta de la vista principal                                                            |
| `PodcastSidebar`    | Barra lateral que comparten el detalle del podcast y el del episodio (por eso va aparte) |
| `EpisodeList`       | Contador y tabla de episodios                                                            |

### Custom hooks

- `useAsyncData(loader)`: hook genérico que ejecuta una carga, guarda el resultado y avisa al `LoadingContext` al empezar y al terminar. Ignora respuestas de cargas antiguas (por ejemplo, si el usuario cambia de podcast antes de que llegue la respuesta).
- `useTopPodcasts()` / `usePodcastDetail(id)`: hooks de una línea sobre `useAsyncData`.
- `useLoading()`: acceso tipado al contexto.

### Indicador de navegación

Cada carga de datos pone `isLoading = true` en el contexto y el `Header` muestra un spinner arriba a la derecha. Desaparece cuando la nueva vista ya tiene sus datos.

## Caché

Lo pide el enunciado: el listado y el detalle de cada podcast se guardan en **localStorage** con su fecha, y solo se vuelven a pedir si ha pasado más de un día.

- `withCache(key, fetcher)` (`services/cache.ts`) devuelve el dato cacheado si es reciente y, si no, llama al servicio y lo guarda.
- Claves: `podcasts` y `podcast-{id}`.
- **Qué se gana:** tras la primera visita, la navegación es prácticamente instantánea y no se repiten peticiones a iTunes.
- **Peticiones en curso compartidas:** si dos componentes piden el mismo dato a la vez (por ejemplo, con el doble render de `StrictMode` en desarrollo), solo sale una petición.
- **El detalle de episodio no hace ninguna petición:** reutiliza el detalle del podcast ya cacheado.
- **La descripción del podcast no viene en la API de lookup:** se toma del listado, que ya está en caché.

## Decisiones y limitaciones

- **Proxy CORS:** la API de iTunes no envía cabeceras CORS. El enunciado propone `allorigins.win`, pero en mis pruebas tampoco devolvía la cabecera CORS y la app no cargaba. Por eso las llamadas van a `/itunes/...` y el servidor de Vite las redirige a `itunes.apple.com` (`server.proxy` y `preview.proxy` en `vite.config.ts`), en desarrollo y en producción con `npm run preview`. Así no dependo de un servicio externo. En un despliegue estático haría lo mismo con una regla de rewrite del hosting (por ejemplo, `rewrites` en Vercel).
- **HTML en descripciones:** se pinta con `dangerouslySetInnerHTML` porque el enunciado pide mostrarlo interpretado. En un producto real lo sanearía antes (por ejemplo con DOMPurify).
- **Responsive:** el enunciado solo exige Chrome de escritorio, pero la rejilla es fluida y el detalle pasa a una columna en pantallas estrechas.
- **Sin SSR:** el enunciado pide una SPA con caché en el cliente, así que React y Vite encajan mejor que Next.js.

## Tests

```bash
npm test
```

- `services/cache.test.ts`: caducidad a las 24 h, que el servicio solo se llama una vez y que no se duplican peticiones simultáneas.
- `services/mappers.test.ts`: traducción de las respuestas de iTunes al modelo.
- `utils/*.test.ts`: filtrado por título y autor, y formato de duración.
- `components/PodcastCard.test.tsx`: renderizado y enlace al detalle.
