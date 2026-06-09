# Hidden Colors — Walkthrough (Spoiler)

Challenge: Hidden Colors
Category: Steganography
Difficulty: Easy
Points: 100

## Steps

1. Download `evidence.png` from the challenge page.
2. Open the image with `StegSolve.jar` (https://github.com/zardus/ctf-tools/tree/master/stegsolve).
   - Run: `java -jar stegsolve.jar`
   - File → Open → evidence.png
3. Optional: Analyze → Data Extract to inspect raw bit data.
4. Use the arrow buttons to cycle through bit planes.
5. Browse to **Red Plane 0** — the hidden flag becomes visible as white text on a black background.
6. Browse to **Green Plane 0** — the same hidden flag is also encoded here.
7. Browse to **Blue Plane 1** — the flag is also embedded in this plane.
8. Read the recovered flag:

```
flag{color_planes_reveal_secrets}
```

## How it works

The image's RGB channels each store 8 bits per pixel. By overwriting the
least significant bit (LSB) of the Red and Green channels — and bit 1 of the
Blue channel — with a binary mask of the flag text, the visible image is
practically unchanged (a difference of at most 1–2 levels per channel), but
the hidden text becomes obvious when you isolate the targeted bit plane.

## Defensive takeaway

Any image leaving a controlled environment should be flattened / re-encoded
(e.g. converted to JPEG with quality < 95) to destroy LSB steganography.
