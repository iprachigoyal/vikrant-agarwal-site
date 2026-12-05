# Google Flow prompts

The site uses generated footage in three places. The scroll opening is already set up with the candlestick clip. The other two are optional.

## Rules for every clip

- Silent, one continuous shot, slow and steady camera. No cuts.
- No people's faces. A generated "trader" would read as Vikrant, and it isn't him.
- No readable text, numbers, ticker symbols, brand logos or price axis. Generated text comes out garbled, and readable prices look like real market data.
- Generate a few takes and keep the steadiest one.

## 1. Scroll opening (landscape, 16:9)

This clip is scrubbed by scroll, so a slow, constant camera move matters more than anything else.

```
Macro shot of a monitor showing a candlestick chart: green filled candles and hollow white candles forming an upward trend on a dark navy chart grid. The camera drifts slowly along the chart from left to right at a shallow angle, at a constant speed, so the nearest candles are sharp and the rest fall away into soft bokeh. Faint horizontal grid lines, subtle screen pixel texture, a soft green glow. No numbers, labels, text, logos, price axis or ticker symbols. No people. One continuous shot, no cuts. Silent.
```

To swap in a new clip, cut it into frames and replace the folder:

```bash
rm public/media/chart-frames/*.jpg
ffmpeg -i input.mp4 -vf "fps=12,scale=1280:-2" -q:v 6 public/media/chart-frames/f-%03d.jpg
ls public/media/chart-frames | wc -l
```

Put the number from the last command in `src/data/site.ts` under `story.frames.count`.

## 2. About: `journal.mp4` (landscape, 16:9)

```
Close-up from behind and above a desk: a hand writing with a pen in a paper trading journal, handwriting soft and not legible. In the background, out of focus, a laptop screen glows with a blurred chart. Warm desk lamp mixed with cool daylight from a window, shallow depth of field, slow sideways camera slide from left to right. Only the hand and forearm are visible, no face. No readable text, numbers or logos. Calm, focused mood, natural colours, light wood desk. One continuous shot, no cuts. Silent.
```

## 3. Call-to-action background: `city.mp4` (landscape, 16:9)

```
Aerial shot gliding slowly forward over a modern Indian financial district at blue hour. Glass office towers with warm window lights, soft traffic light trails on the roads below, deep navy sky with a thin band of orange on the horizon. Smooth, slow and cinematic, slightly dark overall so white text stays readable on top. No readable signage, text or logos. One continuous shot, no cuts. Silent.
```

For clips 2 and 3, shrink the export and save a poster frame with the same name:

```bash
ffmpeg -i input.mp4 -an -vf "scale=1280:-2" -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart public/media/journal.mp4
ffmpeg -i input.mp4 -frames:v 1 -q:v 4 public/media/journal.jpg
```

Then switch them on in `src/data/site.ts`:

```ts
media: {
  aboutVideo: '/media/journal.mp4',
  ctaVideo: '/media/city.mp4',
},
```

Leave either as `''` to keep that spot as it is.
