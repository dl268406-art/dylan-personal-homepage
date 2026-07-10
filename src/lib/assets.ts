// Auto-resolve persona images dropped into /assets/personas.
// Files are optional — if a persona image is missing we fall back to a
// premium gradient silhouette in <PersonaVisual />, so development is never blocked.
const personaImages = import.meta.glob('/assets/personas/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export function personaImage(file: string): string | undefined {
  return personaImages[`/assets/personas/${file}`]
}
