import { createNavigation } from "next-intl/navigation";
import { routing } from "@/i18n/routing";

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);

export type RoutePath =
  | "/"
  | "/sobre"
  | "/manifesto"
  | "/universo"
  | "/fundadores"
  | "/loja"
  | "/historias";

export const routes: {
  href: RoutePath;
  key:
    | "aBaoba"
    | "manifesto"
    | "universo"
    | "historias"
    | "fundadores"
    | "loja";
}[] = [
  { href: "/sobre", key: "aBaoba" },
  { href: "/manifesto", key: "manifesto" },
  { href: "/universo", key: "universo" },
  { href: "/historias", key: "historias" },
  { href: "/fundadores", key: "fundadores" },
  { href: "/loja", key: "loja" },
];
