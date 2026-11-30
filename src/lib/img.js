// Gera URLs otimizadas do Cloudinary (formato automático, qualidade automática e largura certa).
const MARCA = "/image/upload/";

export function cld(url, { w, h, crop = "limit", g } = {}) {
  if (!url?.includes(MARCA)) return url;
  const t = ["f_auto", "q_auto", `c_${h ? "fill" : crop}`];
  if (w) t.push(`w_${w}`);
  if (h) t.push(`h_${h}`);
  if (h || g) t.push(`g_${g || "auto"}`);
  return url.replace(MARCA, `${MARCA}${t.join(",")}/`);
}

// srcset com várias larguras; `razao` (altura/largura) recorta no mesmo formato.
export function srcset(url, larguras, razao) {
  return larguras
    .map((w) => `${cld(url, { w, h: razao ? Math.round(w * razao) : undefined })} ${w}w`)
    .join(", ");
}
