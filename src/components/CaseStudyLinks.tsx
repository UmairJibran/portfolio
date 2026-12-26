import Link from "next/link";
import { BookOpen } from "lucide-react";
import { writingLinkProps } from "@/lib/writing";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/project";

/** A project's case studies as compact, wrapping chips. */
export function CaseStudyLinks({
  caseStudies,
  className,
}: {
  caseStudies: NonNullable<ProjectItem["caseStudies"]>;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {caseStudies.map((study) => (
        <Link
          key={study.url}
          href={study.url}
          {...writingLinkProps}
          aria-label={`${study.label} case study (opens in a new tab)`}
          className="inline-flex items-center gap-1.5 rounded-md border border-brand/30 bg-brand/5 px-2 py-1 font-mono text-xs text-link transition-colors hover:border-brand/60 hover:bg-brand/10"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden />
          {study.label}
        </Link>
      ))}
    </div>
  );
}
