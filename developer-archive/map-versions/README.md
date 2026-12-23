# Devtopia map-version archive

This is the visual-review and rollback archive for the village map. The [development index](https://github.com/gcavalcanti00/devtopia-prototype/blob/main/developer-archive/README.md) explains how these assets and the runtime history fit into the continuing Devtopia project. No public version selector links to this archive; the active page remains at the repository root.

## Artwork lineage

| Stage | File(s) | Role |
| --- | --- | --- |
| Original village art | `assets/casa-exata.jpg` | Original scene reference. |
| Alternate scene base | `assets/village-alternate.jpg` | Earlier alternate village scene. |
| Expanded-map reviews | `assets/village-expanded-review.png`, `assets/village-expanded-review-v2.png` | Early expanded-map explorations. |
| Integrated-scene reviews | `assets/village-integrated-scene-review.png`, `assets/village-integrated-scene-review-v2.png`, `assets/village-integrated-scene-review-v3.png` | Earlier combined village-scene reviews. |
| Integrated scene v4 | `assets/village-integrated-scene-review-v4-final.png` | Previous public integrated scene, kept for rollback. |
| Integrated scene v11 | `assets/village-integrated-scene-review-v11-cleanroute.png` | Clean-route scene with the agreed landmark placements, kept for rollback. |
| Current integrated scene v12 | `../../assets/village-integrated-scene-review-v12-blockmeeting-video-reference.png` | Active scene; BlockMeeting uses the modular glass-and-metal architecture from the supplied video reference while keeping the agreed composition and route. |

The filenames are intentionally preserved. Keep the current asset where it is because the active root page references it; do not rename or move archive files without first updating and checking every use.

## Runtime snapshot

- `v04-before-ui-cleanup/index.html.txt` is the exact v04 page source as published before the public version selectors were removed.
- Later runtime changes are preserved in the repository's Git history, including commit [`0da4d08`](https://github.com/gcavalcanti00/devtopia-prototype/commit/0da4d08), which removed the public version selector and archived review assets.

Use Git commits for earlier runtime code and this folder for selected visual snapshots. This avoids turning each snapshot into a disconnected site implementation.
