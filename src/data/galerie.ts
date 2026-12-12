// Galerie photo : déposer les images dans src/assets/galerie/ (jpg, png ou webp).
// Elles sont triées par nom de fichier ; préfixer par 01-, 02-… pour choisir l'ordre.
// Légende et texte alternatif facultatifs ci-dessous, indexés par nom de fichier.
import type { ImageMetadata } from "astro";

export const legendes: Record<string, { alt: string; lieu?: string }> = {
  // "01-seoul-nuit.jpg": { alt: "Rue de Séoul la nuit, enseignes lumineuses", lieu: "Séoul, 2025" },
};

const fichiers = import.meta.glob<{ default: ImageMetadata }>("../assets/galerie/*.{jpg,jpeg,png,webp,JPG,JPEG}", {
  eager: true,
});

export const photos = Object.entries(fichiers)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([chemin, mod]) => {
    const nom = chemin.split("/").pop() ?? chemin;
    const info = legendes[nom];
    return { nom, src: mod.default, alt: info?.alt ?? "", lieu: info?.lieu };
  });
