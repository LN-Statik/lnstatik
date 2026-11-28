# Server appky (TECTUM NOVUM)

Cloudflare Worker + databáza D1. Nasadzuje sa automaticky (GitHub Actions → `server.yml`) po každej zmene v tomto priečinku.

- prihlásenie: administrátor celým heslom, ostatní iniciálami + vlastným 4-miestnym PIN
- práva pre každé konto zvlášť, kontrolované na serveri
- priestory `tectum` (firma) a `private` (len administrátor)
- hlásenia používateľov, audit, denná záloha do OneDrive

Tajné údaje sú len v GitHub Secrets / Cloudflare, nikdy v tomto repozitári.

