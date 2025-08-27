import axios from "axios"
import pkg  from "iptv-playlist-parser"
import fs from "fs/promises"
import path from "path"

const { parse } = pkg

const CATEGORIES = [
  { slug: "sports", url: "https://iptv-org.github.io/iptv/categories/sports.m3u" },
  { slug: "news",   url: "https://iptv-org.github.io/iptv/categories/news.m3u" },
  { slug: "movies", url: "https://iptv-org.github.io/iptv/categories/movies.m3u" },
  // زيد لي تحبهم هنا...
]

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")

async function build() {
  const outDir = path.join(process.cwd(),"public", "data")
  await fs.mkdir(outDir, { recursive: true })

  const all: any[] = []

  for (const cat of CATEGORIES) {
    const { data } = await axios.get(cat.url, { responseType: "text" })
    const playlist = parse(data)

    const items = playlist.items
      .filter((it: any) => !!it.url)
      .map((it: any) => ({
        id: it.tvg?.id || slugify(`${it.name}-${it.url}`),
        name: it.name || "Unknown",
        url: it.url,
        logo: it.tvg?.logo || null,
        category: it.group?.title || cat.slug, // يستخرج من group-title
        country: it.tvg?.country || null,
        language: it.tvg?.language || null,
      }))

    await fs.writeFile(
      path.join(outDir, `${cat.slug}.json`),
      JSON.stringify(items, null, 2),
      "utf-8"
    )

    all.push(...items)
  }

  // ملف جامع (اختياري)
  await fs.writeFile(path.join(outDir, `all.json`), JSON.stringify(all, null, 2), "utf-8")

  console.log("✅ Done. JSON files in /public/data")
}

build().catch((e) => {
  console.error(e)
  process.exit(1)
})


// node --loader ts-node/esm scripts/build-playlists.ts