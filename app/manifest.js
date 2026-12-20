import { SITE } from "@/lib/data";

export default function manifest() {
  return {
    name: SITE.name,
    short_name: "Happy Signshop",
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f8f5ff",
    theme_color: "#140833",
    icons: [{ src: "/icon.png", sizes: "any", type: "image/png" }],
  };
}
