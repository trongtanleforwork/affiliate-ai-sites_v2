import { readFile } from "node:fs/promises";
import path from "node:path";
import { fontData, experimental_getFontFileURL } from "astro:assets";
import satori from "satori";
import sharp from "sharp";
import { getArt } from "@/art";
import { brand } from "@/brand";
import { splitVersus } from "./splitVersus";
import { getFontPathByWeight } from "./getFontPathByWeight";

const W = 1200;
const H = 630;
const INK = "#172236";
const STAGES = {
  mint: "#cfeede",
  sky: "#cfe5fb",
  lilac: "#ded7f8",
  peach: "#fcdcc6",
  lemon: "#ecf2b4",
};

type Card = { title: string; tags?: string[]; host: string; url: URL };

let fonts: Promise<{ bold: ArrayBuffer; text: ArrayBuffer }> | undefined;

function loadFonts(url: URL) {
  const load = async (family: "--font-card-title" | "--font-card-text", weight: number) => {
    const file = getFontPathByWeight(fontData[family], weight);
    if (!file) throw new Error(`No ${family} font file at weight ${weight}`);
    return (await fetch(experimental_getFontFileURL(file, url))).arrayBuffer();
  };
  return (fonts ??= Promise.all([
    load("--font-card-title", 700),
    load("--font-card-text", 600),
  ]).then(([bold, text]) => ({ bold, text })));
}

const text = (style: object, children: string) => ({
  type: "div",
  props: { style: { position: "absolute", display: "flex", ...style }, children },
});

async function loadArt(name: string, size: number) {
  const file = path.join(process.cwd(), "src/assets/art", `${name}.webp`);
  return sharp(await readFile(file)).resize(size).png().toBuffer();
}

/** 1200×630 share image: the post's illustration next to its title. */
export async function renderShareCard({ title, tags, host, url }: Card) {
  const { bold, text: plain } = await loadFonts(url);
  const art = getArt(tags);
  const pair = brand.coverStyle === "duel" ? splitVersus(title) : null;
  const headline = pair ? title.replace(/^[^:]+:\s*/, "") : title;
  const size = headline.length > 70 ? 50 : headline.length > 45 ? 58 : 68;

  const labels = pair
    ? [
        text({ left: 64, top: 128, width: 480, fontSize: 76, lineHeight: 1.02, color: INK }, pair[0]),
        text({ right: 64, top: 64, width: 480, fontSize: 76, lineHeight: 1.02, color: "#fff", justifyContent: "flex-end", textAlign: "right" }, pair[1]),
        text({ left: 64, bottom: 116, width: 450, fontSize: 36, lineHeight: 1.18, color: INK }, headline),
      ]
    : [
        text({ left: 64, top: 138, width: 590, fontSize: size, lineHeight: 1.08, letterSpacing: -1.2, color: INK }, title),
      ];

  const overlay = await satori(
    {
      type: "div",
      props: {
        style: { width: "100%", height: "100%", display: "flex", fontFamily: "Bricolage" },
        children: [
          ...labels,
          text({ left: 118, top: 52, fontSize: 30, color: INK }, `OkeyReview ${brand.short[0].toUpperCase()}${brand.short.slice(1)}`),
          text({ left: 64, bottom: 52, fontSize: 26, color: "#4a5870", fontFamily: "Source" }, host),
        ],
      },
    } as Parameters<typeof satori>[0],
    {
      width: W,
      height: H,
      fonts: [
        { name: "Bricolage", data: bold, weight: 700, style: "normal" },
        { name: "Source", data: plain, weight: 600, style: "normal" },
      ],
    }
  );

  const stage = STAGES[art.stage];
  const back = pair
    ? `<rect width="${W}" height="${H}" fill="${stage}"/><path d="M700 0H${W}V${H}H500Z" fill="${INK}"/>`
    : `<rect width="${W}" height="${H}" fill="#f4f7fb"/><rect x="680" y="48" width="472" height="534" rx="40" fill="${stage}"/>`;
  const mark = `<g transform="translate(64 50) scale(.0800)"><path fill="${INK}" fill-rule="evenodd" d="M256 24a232 232 0 1 0 0 464 232 232 0 0 0 0-464Zm0 84a148 148 0 1 1 0 296 148 148 0 0 1 0-296Z"/><path fill="#2165ed" d="m198 246 69 70 160-146 25 37-184 205-111-132z"/></g>`;
  const artSize = pair ? 380 : 430;
  const artImage = await loadArt(art.name, artSize);

  // Pages without a post show the ring with one of the site's own objects.
  const layers = tags
    ? [artImage]
    : [artImage, await loadArt(brand.scene[0], 300)];

  return sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${back}${mark}</svg>`)
  )
    .composite([
      { input: layers[0], left: pair ? 660 : 701, top: pair ? 226 : 100 },
      ...layers.slice(1).map(input => ({ input, left: 664, top: 274 })),
      { input: Buffer.from(overlay) },
    ])
    .png({ palette: true, quality: 90, effort: 7 })
    .toBuffer();
}
