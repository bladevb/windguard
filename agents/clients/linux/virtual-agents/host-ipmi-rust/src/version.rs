//! Agent version, embedded at build time from the WINDGUARD_VERSION env var.
//! See build.rs for the resolution logic.

pub const VERSION: &str = env!("WINDGUARD_VERSION");
