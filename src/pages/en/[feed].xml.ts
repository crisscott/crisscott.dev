// /en/rss.xml. Es una ruta dinámica para no generarse cuando no hay notas publicadas (spec §4.4).
import type { APIRoute } from "astro";
import { feedPaths, notesFeed } from "@/lib/rss";

export const getStaticPaths = () => feedPaths("en");
export const GET: APIRoute = ({ site }) => notesFeed("en", site);
