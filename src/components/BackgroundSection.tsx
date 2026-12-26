import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import background from "@/data/background.json";
import { SectionHeading, Em } from "@/components/SectionHeading";

export function BackgroundSection() {
  return (
    <>
      <SectionHeading
        command="cat ./education.txt ./open-source.txt"
        title={
          <>
            Education &amp; <Em>open source</Em>
          </>
        }
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="panel panel-hover p-5">
          <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-brand">
            Education
          </h3>
          <ul className="space-y-5">
            {background.education.map((entry) => (
              <li key={entry.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="font-medium text-foreground">
                    {entry.title}
                  </span>
                  <span className="font-mono text-xs text-faint">
                    {entry.date}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {entry.url ? (
                    <Link
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-link"
                    >
                      {entry.issuer}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </Link>
                  ) : (
                    `${entry.issuer} ${entry.kind}`
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel panel-hover p-5">
          <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-brand">
            Open source
          </h3>
          <ul className="space-y-5">
            {background.openSource.map((entry) => (
              <li key={entry.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <Link
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-link"
                  >
                    {entry.name}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-faint"
                      aria-hidden
                    />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </Link>
                  <span className="font-mono text-xs text-faint">
                    {entry.role}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {entry.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
