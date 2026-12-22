"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { PRACTITIONERS } from "@/lib/solene-data";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Three tinted portraits. Opening one brings back its colour and shows the bio.
 * Structure after "Team Section with Duotone Portraits" on 21st.dev
 * (https://21st.dev/@kedhareswer/components/duotone-team-roster),
 * written here.
 */
export function TeamPortraits() {
  const reduced = useSafeReducedMotion();
  const [openId, setOpenId] = useState<string | null>(PRACTITIONERS[0].id);

  return (
    <ul className="mt-12 grid gap-4 text-left md:grid-cols-3">
      {PRACTITIONERS.map((person, index) => {
        const open = person.id === openId;
        return (
          <motion.li
            key={person.id}
            initial={reduced ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: index * 0.09, ease: EASE }}
            className="group relative flex h-[480px] flex-col justify-end overflow-hidden rounded-[24px] bg-evergreen text-pure md:h-[520px]"
          >
            <img
              src={person.image}
              alt={`${person.name}, ${person.role}`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-[filter,transform] duration-700 ${
                index === 0 ? "object-[75%_30%]" : "object-[50%_20%]"
              } ${open ? "scale-[1.03]" : "grayscale group-hover:grayscale-0"}`}
            />
            {/* Tint: lifts when the card is open or pointed at */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 bg-[#ff9a7f] mix-blend-multiply transition-opacity duration-700 ${open ? "opacity-0" : "opacity-100 group-hover:opacity-0"}`}
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-evergreen via-evergreen/75 to-transparent"
            />

            <div className="relative p-6">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`bio-${person.id}`}
                  onClick={() => setOpenId(open ? null : person.id)}
                  className="flex w-full items-end justify-between gap-3 text-left before:absolute before:inset-x-0 before:bottom-0 before:h-[480px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pure md:before:h-[520px]"
                >
                  <span>
                    <span className="block text-[1.55rem] font-medium leading-tight tracking-[-0.025em]">
                      {person.name}
                    </span>
                    <span className="mt-1 block text-[14px] font-normal leading-snug text-pure/90">
                      {person.role}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pure text-ink transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
              </h3>
              <motion.div
                id={`bio-${person.id}`}
                inert={!open}
                initial={false}
                animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="pt-4 text-[14px] leading-[1.6]">{person.bio}</p>
                <p className="mt-3 text-[13px] text-pure/85">
                  {person.credentials}, {person.location}
                </p>
              </motion.div>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
