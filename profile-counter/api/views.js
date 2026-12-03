// Renderiza a contagem existente do Komarev com a identidade visual do perfil.
const upstream = "https://komarev.com/ghpvc/?username=pethersonzada&label=Views&style=flat-square";

function render(count) {
  const width = 133 + Math.max(0, count.length - 2) * 8;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="28" viewBox="0 0 ${width} 28" role="img" aria-label="Visualizações: ${count}">
  <rect x=".5" y=".5" width="${width-1}" height="27" rx="8" fill="#0d1117" stroke="#30363d"/>
  <g fill="none" stroke="#8b949e" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9 14s3.2-5 8-5 8 5 8 5-3.2 5-8 5-8-5-8-5z"/><circle cx="17" cy="14" r="2.1"/>
  </g>
  <g font-family="Segoe UI, Arial, sans-serif" font-size="11.5">
    <text x="31" y="18" fill="#8b949e">Visualizações</text>
    <text x="${width-9}" y="18" fill="#a78bfa" font-weight="600" text-anchor="end">${count}</text>
  </g>
</svg>`;
}

module.exports = async function handler(req, res) {
  let count = "—";
  try {
    const response = await fetch(upstream, { signal: AbortSignal.timeout(6000), headers: { "User-Agent": "GitHub profile views renderer" } });
    if (!response.ok) throw new Error("Contador indisponível");
    const svg = await response.text();
    const matches = [...svg.matchAll(/<text\b[^>]*>\s*([\d,]+)\s*<\/text>/gi)];
    const candidate = matches.at(-1)?.[1] ?? svg.match(/(?:aria-label|<title[^>]*>)[^<>]*?Views:\s*([\d,]+)/i)?.[1];
    if (!candidate || !/^\d[\d,]*$/.test(candidate)) throw new Error("Contagem não encontrada");
    count = candidate.replace(/,/g, ".");
  } catch {
    res.setHeader("Cache-Control", "no-store");
  }
  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  if (count !== "—") res.setHeader("Cache-Control", "public, max-age=0, s-maxage=60, stale-while-revalidate=60");
  res.status(200).send(render(count));
};
