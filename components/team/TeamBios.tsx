"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
import { usePrefersReducedMotion } from "@/lib/useVisibleCanvas";
import type { TeamMember } from "@/lib/team";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function TeamAvatar({ member }: { member: TeamMember }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="team-avatar-fallback" aria-hidden>
        {initials(member.name)}
      </div>
    );
  }

  return (
    <Image
      src={member.image}
      alt=""
      width={96}
      height={96}
      className="team-avatar-img"
      sizes="72px"
      onError={() => setFailed(true)}
    />
  );
}

export default function TeamBios({ members }: { members: TeamMember[] }) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="section-stack">
      {members.map((member, i) => (
        <motion.article
          key={member.id}
          id={member.id}
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: i * 0.04, duration: 0.45 }}
          className="group flex gap-5 items-start scroll-mt-28"
        >
          <div className="team-avatar shrink-0">
            <TeamAvatar member={member} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3 mb-1">
              <h2 className="text-title !mb-0 leading-snug">{member.name}</h2>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                className="team-linkedin shrink-0 pt-0.5"
                aria-label={`${member.name} on LinkedIn`}
              >
                <LinkedInIcon size={15} />
              </a>
            </div>
            <p className="team-role !mb-3">{member.role}</p>
            <p className="text-body-sm text-slate-300 max-w-3xl">{member.bio}</p>
            <a
              href={`mailto:${member.email}`}
              className="team-email mt-4"
              aria-label={`Email ${member.name}`}
            >
              <Mail size={15} aria-hidden />
              {member.email}
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
