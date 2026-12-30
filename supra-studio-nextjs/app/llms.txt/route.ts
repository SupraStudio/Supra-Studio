import { PROJECTS } from "@/lib/projects";
import { getSortedArticles } from "@/lib/journal";
import { SITE_URL } from "@/lib/i18n";

// Fichier llms.txt : présentation du site pour les moteurs et assistants IA.
// Généré à partir des données du site, il se met à jour tout seul à chaque nouvel article ou projet.
export const dynamic = "force-static";

export function GET() {
  const projects = PROJECTS.filter((p) => !p.wip)
    .map((p) => `- [${p.name}](${SITE_URL}/projets/${p.slug}) : ${p.cat}, ${p.location}`)
    .join("\n");
  const articles = getSortedArticles()
    .map((a) => `- [${a.title}](${SITE_URL}/journal/${a.slug}) : ${a.excerpt}`)
    .join("\n");

  const body = `# Supra Studio

> Supra Studio est un studio d'architecture intérieure et de paysage basé à Paris 12e. Il conçoit et suit la rénovation d'appartements, de maisons et de jardins, à Paris, en France et à l'étranger, de la faisabilité à la remise des clés. Le studio est fondé par Paul Cohen et Beatrice, architectes d'intérieur et paysagistes.

Site : ${SITE_URL}
Contact : contact@suprastudio.fr
Adresse : 14 rue des Fonds Verts, 75012 Paris
Langues du site : français, anglais, italien

## Services
- [Services](${SITE_URL}/services) : visite conseil, étude de faisabilité, conception, suivi de travaux ; rénovation d'appartements et conception de jardins
- [Questions fréquentes](${SITE_URL}/faq) : réponses aux questions courantes sur le déroulement d'un projet
- [Studio](${SITE_URL}/studio) : l'équipe et la méthode
- [Contact](${SITE_URL}/contact) : prendre rendez-vous, première visite sur place offerte

## Projets
${projects}

## Journal (conseils et expertise)
${articles}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
