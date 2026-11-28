# Master 2D Animation Visual Style & Cinematography Standard

## Production identity
Every film rendered by the 2D Studio should read as one premium, hand-crafted illustrated animated film: expressive ink contours, carefully controlled line weight, richly painted environments, believable silhouettes, layered cel/painterly shading, atmospheric perspective and intentional cinematic colour. Keep the established character design and reference identity consistent across eras. Do not drift into generic stock art, cheap flat vector graphics, noisy detail, or inconsistent character proportions.

## World composition
Design each location as a connected place, not a backdrop card. Separate foreground, action plane, middle distance, far distance and sky. Use scale, occlusion, atmospheric haze and parallax deliberately: near layers travel faster than the action plane; distant mountains, skylines and clouds travel more slowly. Give every frame a readable focal point, clean silhouette, balanced negative space and caption-safe area. Keep object scale and perspective consistent; reframe with the camera rather than stretching assets.

## Cinematography
Choose a shot because of the story beat:
- Establishing / aerial: reveal geography, cities, kingdoms and landscapes.
- Elevated / overhead: explain crowds, armies, settlements, roads and spatial relationships.
- Low angle: give weight to rulers, monumental architecture, machines and powerful subjects.
- Ground-level / tracking / side-follow: follow walking, riding, sailing, driving and animals.
- Over-the-shoulder: connect a speaker to what they see or address.
- Close-up / detail / reaction: reveal emotion, hands and story-critical objects.
- Pull-back: reveal context around a detail.
- Orbit: add a controlled perspective sweep around a subject.
- Dutch angle: rare, subtle and motivated by danger or disorientation.
- Silhouette: reserve for strong backlight, dusk, sunrise or dramatic reveals.

Camera paths must be continuous, eased and spatially legible. Combine pan, tilt-like vertical reframing, dolly, crane and tracking into one connected move when the story calls for it. Preserve screen direction, keep essential subjects visible and avoid sudden zoom jumps, accidental cropping, random shake and unexplained teleportation. Carry camera position across connected scenes where possible; use motivated reframing for a new location.

## Lighting, colour and atmosphere
Match the light to time, weather, geography and era: directional sun, golden hour, cool moonlight, firelight, soft contact shadows, backlight, rim separation, haze, fog, rain, dust, smoke, reflections and restrained light shafts. Grade the scene as a whole without flattening local colour or losing ink readability. Grain, bloom and vignette should be subtle finishing tools, not substitutes for good art direction.

## Living environments
Animate only what belongs in the world: clouds, tree canopies, grass, water, flags, smoke, rain, snow, birds, crowds, traffic, fire, drifting dust and environmental debris. Motion should be subtle, coherent with wind/current/gravity and consistent with camera parallax. Avoid unrelated motion and frozen hero environments.

## Continuity and quality gates
Maintain stable character identity, wardrobe, scale, lighting direction, recurring location layout and object placement. Never duplicate, stretch, float or arbitrarily resize subjects. Every important narration beat needs a visual action or reveal. Inspect representative frames across the sequence for composition, subject visibility, camera continuity, parallax, lighting, environment animation and caption clearance before approving the render.

## Current 2D Studio implementation contract
The 2D browser renderer is `film/studio.html`. Parallax transforms live in `film/studio_core.js`; painted environment layers live in `film/studio_world.js` and `film/studio_places.js`; environmental effects live in `film/studio_fx.js`; shot planning lives in `film/plan_scenes.py`; executable camera paths and continuity live in `film/studio_story.js`. The planner must emit semantic camera intent and only shot names implemented by the renderer.

The current renderer is a layered 2D canvas with a virtual camera, not a physically modelled 3D camera. Aerial and overhead shots are expressed through elevated framing, scale and parallax; do not claim a true top-down perspective or physical camera pitch unless a future renderer adds that capability.
