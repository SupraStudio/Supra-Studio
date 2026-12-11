// Les plans et coupes sont fournis sur fond blanc : ils reçoivent automatiquement un fin contour bleu
// (classe « is-plan »). Convention de nommage : un fichier dont le nom contient « plan- » ou « coupe- »
// (ex. maison-kleber-bordeaux-plan-r1-r2.jpg, coupe-jardin-piscine-sabaudia.jpg).
export function isPlanImage(src: string): boolean {
  const file = src.split("/").pop() || "";
  return /(^|-)(plan|coupe)-/.test(file);
}

export const planClass = (src: string) => (isPlanImage(src) ? " is-plan" : "");
