# Hyperloop

Hyperloop is an Angular web application (generated with Angular CLI v20.1.1) that provides an interface to view public transit data (schedules, lines, classes, news) and navigate between different views of the app.

Important: the `node_modules/` folder is not included in this repository. Before running the app, install dependencies:

```sh
npm install
```

## Project overview

Hyperloop displays public data (JSON files in the public folder) through an Angular frontend. It follows a typical Angular architecture with components, services, and the Angular Router to separate UI, state and business logic.

Key features
- Read and display public data: schedules, lines, classes, news.
- Client-side routing with Angular Router for multiple views/pages.
- Component-based UI and services for data fetching and business logic.
- Unit tests configured with Karma + Jasmine (via Angular CLI).
- Build optimization for production with `ng build`.

## Development

Start local dev server:

```bash
ng serve
```

Open http://localhost:4200/ — the app reloads automatically on source changes.

Useful commands
- Install dependencies:
  ```bash
  npm install
  ```
- Serve in development:
  ```bash
  ng serve
  ```
- Build for production:
  ```bash
  ng build
  ```
- Run unit tests:
  ```bash
  ng test
  ```
- Run end-to-end tests (if configured):
  ```bash
  ng e2e
  ```

## Project structure (high level)
- public/ — public assets and JSON data (e.g. actualites.json, horaires.json)
- src/ — Angular source code
  - src/main.ts — application entry point
  - src/app/ — components, services, and routing
- angular.json — Angular CLI configuration
- package.json — scripts and dependencies

## Contributing
- Install dependencies (`npm install`).
- Follow TypeScript and Angular style conventions used in the project.
- Run tests before submitting a PR: `npm test`.

## References
- Angular CLI documentation: https://angular.dev/tools/cli
