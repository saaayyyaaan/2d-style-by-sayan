# Validation for 1.0.0

- Plugin metadata and five SKILL.md headers parsed.
- All bundled JavaScript files passed node --check.
- Bundled SHA-256 integrity manifest verified (31 source/demo files).
- Project validator accepted the 8-second showcase.
- Five negative/positive timeline tests passed: gaps, SFX after shot end, captions after video end, incomplete music coverage, and a valid project.
- New-project CLI verified 9:16, 1080p, 30 fps, style sayan, captions on, bars none.
- Dependency doctor passed using system Chromium and installed Node/Python dependencies.
- Contact-sheet visual inspection completed for five new original scene types.

Audio design is original procedural synthesis, not isolated reference stems. The demo uses silent placeholder narration and illustrative caption text. A real narration project still needs transcription or supplied timing; network-dependent model download was not revalidated for this release. Plugin host installation/publication was not performed.

- End-to-end showcase exported: 720×1280, 30fps, 8.00 seconds, H.264 video + AAC stereo audio.
- Exported MP4 decoded completely with ffmpeg without reported errors.
- Final sequence contact frames inspected across cuts, zoom, whip and overhead reveal.
