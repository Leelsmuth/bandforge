# BandForge

BandForge is an offline-first desktop music production project. Its intended workflow is to sing or import a melody and create editable multitrack accompaniment using signal processing, music theory, and procedural composition.

The starter contains the desktop shell, an engine crate and a version command. Recording, analysis, generation, editing, and persistence are future work.

## Local development

Use Node.js 22.12+ or 24+, pnpm 11, and stable Rust with Cargo. On macOS, install the Xcode Command Line Tools with `xcode-select --install` if they are missing. Windows and Linux have their own [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/).

Run these commands from the repository root.

| Command | Result |
| --- | --- |
| `pnpm install` | Installs frontend and Tauri CLI dependencies |
| `pnpm dev` | Runs the desktop app with a Vite development server |
| `pnpm dev:web` | Serves the UI at http://127.0.0.1:1420 in a browser preview |
| `pnpm typecheck` | Checks the frontend types |
| `pnpm test` | Runs the engine crate tests |
| `pnpm build` | Builds the production frontend |
| `pnpm build:desktop` | Compiles the desktop executable without packaging an installer |

The first install and desktop build fetch dependencies. After `pnpm build:desktop`, run `./target/release/bandforge` on macOS or Linux, or `target\release\bandforge.exe` on Windows. In the desktop app, the status bar should display both the app and engine versions, returned by the Rust command.

## Structure

- `apps/desktop/src/` owns UI and presentation state.
- `apps/desktop/src-tauri/` owns the native window and React-to-Rust command boundary.
- `crates/engine/` owns platform-independent musical computation.

See [AGENTS.md](AGENTS.md) for repository conventions. The first engine milestone is to define and test pitch, musical position, and duration types before adding analysis or generation.
