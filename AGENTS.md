# BandForge repository conventions

- Inspect the current code and tests before changing behavior.
- Keep musical computation in Rust and independent of Tauri, React, filesystem access, and audio devices. Tauri should translate commands and responses. React owns presentation state.
- Keep the product offline-first. Use DSP, music theory, and deterministic algorithms for musical generation. Avoid AI and machine learning dependencies or services.
- Preserve original recordings and make generated musical events editable. Use explicit seeds and stable ordering for reproducible generation. Keep event reproducibility independent of rendering.
- Keep blocking I/O, logging, unbounded allocation, and contended locks outside future real-time audio callbacks.
- Test foundational behavior and document significant architecture changes as they are made. Start with focused crates and introduce new boundaries when a concrete dependency warrants them.
