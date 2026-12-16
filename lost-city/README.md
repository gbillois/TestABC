# The Lost City

A walkable, photoreal-leaning Three.js scene: an avenue abandoned for three centuries, overgrown at golden hour. Find the seven relics, or sit back in the cinematic camera.

![screenshot](screenshot.jpg)

## Run

ES modules need a web server (opening the file directly will not work):

```
cd lost-city
python3 -m http.server 8000
# open http://localhost:8000
```

Everything is vendored, no build step and no network access needed.

## Controls

Desktop: WASD walk, Shift run, Space jump, mouse look. Tab settings, C cinematic camera, E explore, H hide interface.

Phone and tablet: drag on the left side for a thumbstick, drag on the right side to look, Run and Jump buttons bottom right, Cinematic/Walk and Settings top right. Phones start on the lighter `mobile` preset with smaller textures.

Add `?q=mobile|low|medium|high|ultra` to the URL to pick a quality preset up front.

Play online: https://gbillois.github.io/TestABC/lost-city/

## Rendering

- three.js r187 (WebGL2), pmndrs postprocessing, N8AO
- HDRI image-based lighting, sun direction extracted from the HDRI, soft PCF shadows that follow the camera
- Analytic height fog with sun in-scattering, shared by the sky dome so the horizon matches
- HDR pipeline: god rays, mip-chain bloom, ACES/AgX tone mapping, vibrance/contrast grade, vignette, grain, SMAA + MSAA
- Scanned PBR textures mixed with procedural shaders: world-space moss, rain streaks, puddles, lane paint
- Procedural city: facades cut around scanned window and door kits, ruined towers, ivy, grass, wind

## Credits

Models, textures and HDRI from [Poly Haven](https://polyhaven.com) (CC0). Ambience and effects generated with ElevenLabs.
