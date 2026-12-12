import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projets = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projets" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      eyebrow: z.string(),
      summary: z.string(),
      status: z.enum(["en-cours", "termine", "en-ligne"]),
      statusLabel: z.string().optional(),
      role: z.string(),
      period: z.string().optional(),
      order: z.number(),
      featured: z.boolean().default(false),
      // "personnel" : projets menés de ma propre initiative ; "etudes" : projets réalisés dans le cadre du cursus
      kind: z.enum(["personnel", "etudes"]).default("personnel"),
      // cadre du projet, affiché sur la page (ex. « ING4 SE · ECE Paris · équipe de 3 »)
      context: z.string().optional(),
      category: z.string(),
      stack: z.array(z.string()),
      // Légende affichée tant qu'il n'y a ni image ni visuel
      cover: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      // "cover" remplit le cadre (photo), "contain" garde l'objet entier sur fond clair (rendu CAO)
      imageFit: z.enum(["cover", "contain"]).default("cover"),
      // cadrage de la photo quand elle est rognée (valeur CSS object-position, ex. "center 30%")
      imagePosition: z.string().default("center"),
      // photos supplémentaires affichées sur la page du projet
      gallery: z.array(z.object({ src: image(), alt: z.string() })).optional(),
      // Visuel dessiné en CSS quand il n'existe pas de photo
      visual: z.enum(["corextension"]).optional(),
      facts: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
      products: z
        .array(z.object({ name: z.string(), desc: z.string(), url: z.url().optional() }))
        .optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).optional(),
      // fichier à télécharger, déposé dans public/downloads sur le serveur (hors de Git)
      download: z
        .object({
          href: z.string(),
          label: z.string(),
          size: z.string(),
          requirements: z.string().optional(),
          sha256: z.string().regex(/^[a-f0-9]{64}$/).optional(),
        })
        .optional(),
    }),
});

export const collections = { projets };
