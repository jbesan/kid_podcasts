# Kids Podcast Studio (PWA)

Application Web Progressive (PWA) 100% client-side pour générer et écouter des podcasts éducatifs bilingues (français + 5 mots d'anglais) avec **Sophie & Marc**, propulsée par l'API Google Gemini.

Déployée automatiquement sur GitHub Pages via [.github/workflows/deploy-pwa.yml](.github/workflows/deploy-pwa.yml) depuis le dossier [`pwa/`](pwa/).

## Modèles utilisés
- **Script** : `gemini-4-hydrogen` (défaut, `high`) ou `gemini-4-neon`, avec niveau de raisonnement configurable (`low`, `medium`, `high`, `xhigh`).
- **Audio (TTS multi-locuteurs)** : `gemini-3.8-flash-tts` (mode Direct ou mode Batch différé à -50%).

## Développement local
Servir le dossier `pwa/` avec n'importe quel serveur HTTP statique :

```bash
python3 -m http.server 8080 --directory pwa
```
