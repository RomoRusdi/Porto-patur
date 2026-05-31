import { motion } from "framer-motion";
import { useMediaExists } from "../hooks/useMediaExists";

/**
 * A brand/tool logo badge. Shows the real SVG/PNG logo when present, otherwise
 * a labelled placeholder badge (using the brand's initials) so the layout reads
 * cleanly before logos are dropped into /assets/logos/.
 */
export default function LogoBadge({ name, logo }: { name: string; logo: string }) {
  const exists = useMediaExists(logo, "image");

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass flex h-24 flex-col items-center justify-center gap-2 px-4 py-3 text-center"
      title={name}
    >
      {exists ? (
        <img src={logo} alt={`${name} logo`} loading="lazy" className="max-h-10 w-auto opacity-90" />
      ) : (
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-sm font-semibold text-accent">
          {initials}
        </span>
      )}
      <span className="text-[11px] font-medium leading-tight text-slate-400">{name}</span>
    </motion.div>
  );
}
