// La page Photos n'apparaît dans le menu que si la galerie contient des images.
import { nav } from "./site";
import { photos } from "./galerie";

export const menu = nav.filter((item) => item.href !== "/photos/" || photos.length > 0);
