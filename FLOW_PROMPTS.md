# Google Flow prompts

Four short clips that replace or sit beside the stock photo so the site feels shot for Vikrant. Generate each one, export it, drop it in `public/media/` with the file name below, then switch it on in `src/data/site.ts` under `media`.

## Rules for every clip

- Silent, one continuous shot, slow and steady camera. No cuts.
- No people's faces. A generated "trader" would read as Vikrant, and it isn't him.
- No readable text, numbers, ticker symbols, brand logos or price axis. Generated text comes out garbled, and readable prices look like real market data.
- Generate a few takes and keep the steadiest one. If any text or a face appears, regenerate.

## 1. Hero: `hero.mp4` (portrait, 9:16)

```
A slow, steady push-in on a clean, minimal trading desk beside a window in soft morning light. A single large monitor shows an abstract candlestick chart trending gently upward, green and white candles on a dark background, with no readable text, numbers, logos or ticker symbols anywhere. A paper notebook, a pen and a cup of tea sit beside a keyboard on a light wooden desk, with a small green plant at the edge of frame. White wall, calm and uncluttered. Shallow depth of field, 35mm lens, natural colours with soft greens and deep navy tones, light shifting slightly as clouds pass. The monitor stays centred in frame. No people, no hands, no camera shake, no cuts. Silent.
```

## 2. About: `journal.mp4` (landscape, 16:9)

```
Close-up from behind and above a desk: a hand writing with a pen in a paper trading journal, handwriting soft and not legible. In the background, out of focus, a laptop screen glows with a blurred chart. Warm desk lamp mixed with cool daylight from a window, shallow depth of field, slow sideways camera slide from left to right. Only the hand and forearm are visible, no face. No readable text, numbers or logos. Calm, focused mood, natural colours, light wood desk. One continuous shot, no cuts. Silent.
```

## 3. Approach: `charts.mp4` (landscape, 16:9)

```
Macro shot of a monitor showing a candlestick chart: green filled candles and hollow white candles forming an upward trend on a dark navy chart grid. The camera drifts slowly along the chart from left to right at a shallow angle, so the nearest candles are sharp and the rest fall away into soft bokeh. Faint horizontal grid lines, subtle screen pixel texture, a soft green glow. No numbers, labels, text, logos, price axis or ticker symbols. No people. One continuous shot, no cuts. Silent.
```

## 4. Call-to-action background: `city.mp4` (landscape, 16:9)

```
Aerial shot gliding slowly forward over a modern Indian financial district at blue hour. Glass office towers with warm window lights, soft traffic light trails on the roads below, deep navy sky with a thin band of orange on the horizon. Smooth, slow and cinematic, slightly dark overall so white text stays readable on top. No readable signage, text or logos. One continuous shot, no cuts. Silent.
```

## After exporting

Shrink each clip before adding it (keeps the page fast):

```bash
ffmpeg -i input.mp4 -an -vf "scale=1280:-2" -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart public/media/hero.mp4
```

For the portrait hero clip use `scale=-2:1280` instead.

Also save the first frame next to it with the same name, so something shows while the video loads:

```bash
ffmpeg -i input.mp4 -frames:v 1 -q:v 4 public/media/hero.jpg
```

Then in `src/data/site.ts`:

```ts
media: {
  heroVideo: '/media/hero.mp4',
  aboutVideo: '/media/journal.mp4',
  approachVideo: '/media/charts.mp4',
  ctaVideo: '/media/city.mp4',
},
```

Leave any of them as `''` to keep that spot as it is now.
