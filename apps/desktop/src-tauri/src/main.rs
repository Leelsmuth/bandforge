#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

#[derive(serde::Serialize)]
#[serde(rename_all = "camelCase")]
struct EngineInfo {
    app_version: &'static str,
    engine_version: &'static str,
}

#[tauri::command]
fn engine_info() -> EngineInfo {
    EngineInfo {
        app_version: env!("CARGO_PKG_VERSION"),
        engine_version: bandforge_engine::VERSION,
    }
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![engine_info])
        .run(tauri::generate_context!())
        .expect("failed to start BandForge");
}
