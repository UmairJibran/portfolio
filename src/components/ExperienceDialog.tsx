"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { projectName, relatedTo, type Experience } from "@/lib/experience";
import { writingLinkProps } from "@/lib/writing";

function RelatedHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-brand">
      {children}
    </h3>
  );
}

/* Everything else on the site that came out of this role. */
function RelatedWork({ company }: { company: string }) {
  const { projects, testimonials } = relatedTo(company);

  return (
    <>
      {projects.length > 0 && (
        <section className="mt-8 border-t border-border pt-6">
          <RelatedHeading>
            {projects.length > 1 ? "Projects" : "Project"}
          </RelatedHeading>
          <ul className="space-y-4">
            {projects.map((project) => (
              <li key={project.id} className="flex items-start gap-3">
                <span className="logo-tile h-10 w-10">
                  <Image
                    src={`/assets/logos/${project.logo}.webp`}
                    alt=""
                    width={40}
                    height={40}
                    className="h-full w-full object-contain p-1"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  {project.url ? (
                    <Link
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-link"
                    >
                      {project.name}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-faint"
                        aria-hidden
                      />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </Link>
                  ) : (
                    <span className="text-sm font-medium text-foreground">
                      {project.name}
                    </span>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  {project.caseStudies && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.caseStudies.map((study) => (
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
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="mt-8 border-t border-border pt-6">
          <RelatedHeading>What people said</RelatedHeading>
          <ul className="space-y-6">
            {testimonials.map((testimonial) => {
              const project = projectName(testimonial.project);
              return (
                <li key={testimonial.name}>
                  <blockquote className="border-l-2 border-brand/40 pl-4 text-sm leading-relaxed text-foreground/85">
                    {testimonial.testimonial}
                  </blockquote>
                  <div className="mt-3 flex items-center gap-3 pl-4">
                    <Image
                      src={testimonial.image}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="font-mono text-xs text-faint">
                        {testimonial.designationAtTime} ·{" "}
                        {project ?? testimonial.employerAtTime}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}

export function ExperienceDialog({
  experience,
  open,
  onOpenChange,
}: {
  experience: Experience;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex flex-col gap-2">
            <span className="text-foreground">{experience.position}</span>
            <Link
              href={experience.website}
              className="text-lg text-link hover:text-link-hover font-medium transition-colors"
              target="_blank"
            >
              {experience.company}
            </Link>
            <span className="text-sm font-normal text-muted-foreground">
              {new Date(experience.startDate).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}{" "}
              -{" "}
              {experience.endDate
                ? new Date(experience.endDate).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })
                : "Present"}
              {experience.industry ? ` · ${experience.industry}` : ""}
            </span>
          </DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          <p className="text-foreground/80 mb-6 text-lg">
            {experience.oneLine}
          </p>
          <ul className="space-y-3 text-muted-foreground">
            {experience.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-link mt-1.5">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <RelatedWork company={experience.company} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
