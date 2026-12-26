"use client";

import { useEffect, useState } from "react";
import { SectionHeading, Em } from "@/components/SectionHeading";

type Contribution = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type ApiResponse = {
  total: Record<string, number>;
  contributions: Contribution[];
};

const LEVEL_BG = [
  "bg-secondary/60",
  "bg-[#0e4429]",
  "bg-[#006d32]",
  "bg-[#26a641]",
  "bg-[#39d353]",
];

/** Weeks drawn on phones, about 6 months; a full year is too fine to read. */
const PHONE_WEEKS = 26;

const API_BASE = "https://github-contributions-api.jogruber.de/v4";

async function fetchContributions(username: string): Promise<ApiResponse> {
  try {
    const res = await fetch(`${API_BASE}/${username}`);
    if (!res.ok) throw new Error(`Primary ${res.status}`);
    return (await res.json()) as ApiResponse;
  } catch {
    const res = await fetch(`${API_BASE}/${username}?y=last`);
    if (!res.ok) throw new Error(`Fallback ${res.status}`);
    return (await res.json()) as ApiResponse;
  }
}

/** Copy that has to match the range drawn: 6 months on phones, a year above. */
function ByScreen({ phone, wide }: { phone: string; wide: string }) {
  return (
    <>
      <span className="sm:hidden">{phone}</span>
      <span className="hidden sm:inline">{wide}</span>
    </>
  );
}

export function ContributionGraph({ username }: { username: string }) {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchContributions(username)
      .then((json) => {
        if (mounted) setData(json);
      })
      .catch(() => {
        if (mounted) setError(true);
      });
    return () => {
      mounted = false;
    };
  }, [username]);

  if (error) return null;

  // Filter to exactly the last 365 days ending today (UTC). Upper bound is
  // required because the all-time endpoint pads the current year out to Dec 31
  // with zero-count entries — without the cap those future dates render as
  // empty cells past today.
  const lastYear = data
    ? (() => {
        const today = new Date();
        const todayISO = today.toISOString().slice(0, 10);
        const cutoff = new Date();
        cutoff.setUTCDate(cutoff.getUTCDate() - 364);
        const cutoffISO = cutoff.toISOString().slice(0, 10);
        return data.contributions
          .filter((c) => c.date >= cutoffISO && c.date <= todayISO)
          .sort((a, b) => a.date.localeCompare(b.date));
      })()
    : [];
  const lastYearTotal = data
    ? lastYear.reduce((sum, c) => sum + c.count, 0)
    : null;

  const weeks: Contribution[][] = [];
  if (lastYear.length) {
    // Use UTC weekday so the padding is identical regardless of the viewer's
    // timezone (otherwise far-east/far-west browsers shift the first column).
    const first = new Date(`${lastYear[0].date}T00:00:00Z`);
    const padStart = first.getUTCDay();
    // Array.from avoids the Array(n).fill(obj) shared-reference trap.
    let week: Contribution[] = Array.from({ length: padStart }, () => ({
      date: "",
      count: 0,
      level: 0 as const,
    }));
    for (const c of lastYear) {
      week.push(c);
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }
    if (week.length) weeks.push(week);
  }

  // Month labels: for each week column, emit a short month name the first time
  // we see a new month in that column's real (non-pad) days. This matches the
  // GitHub convention and lets the viewer read the time axis at a glance.
  const MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthLabels: string[] = weeks.map((week) => {
    const firstReal = week.find((d) => d.date);
    if (!firstReal) return "";
    const day = new Date(`${firstReal.date}T00:00:00Z`).getUTCDate();
    // Only label if this column contains the first week of the month.
    return day <= 7
      ? MONTHS[new Date(`${firstReal.date}T00:00:00Z`).getUTCMonth()]
      : "";
  });

  const phoneTotal = weeks
    .slice(-PHONE_WEEKS)
    .flat()
    .reduce((sum, day) => sum + day.count, 0);

  // Older weeks stay in the markup and are hidden by CSS below `sm`.
  const phoneHidden = (week: number) =>
    week < weeks.length - PHONE_WEEKS ? "hidden sm:block" : "";

  return (
    <>
      <SectionHeading
        command={
          <>
            git log --graph --since=
            <ByScreen phone="6.months" wide="1.year" />
          </>
        }
        title={
          <>
            <ByScreen phone="Six months" wide="A year" /> of <Em>commits</Em>
          </>
        }
      />
      {/* On phones the card bleeds to both screen edges so the boxes are as big
          as they can be. -mx-6 cancels the page section's px-6. */}
      <div className="panel -mx-6 rounded-none border-x-0 py-6 sm:mx-0 sm:rounded-lg sm:border-x sm:px-6">
        <div className="mb-4 flex items-center justify-between gap-4 px-6 sm:px-0">
          <p className="text-muted-foreground text-sm">
            {lastYearTotal !== null ? (
              <ByScreen
                phone={`${phoneTotal.toLocaleString()} contributions in the last 6 months`}
                wide={`${lastYearTotal.toLocaleString()} contributions in the last 365 days`}
              />
            ) : (
              "Loading contributions…"
            )}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-faint">Less</span>
            <div className="flex gap-1">
              {LEVEL_BG.slice(1).map((c, i) => (
                <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
              ))}
            </div>
            <span className="text-xs text-faint">More</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 w-full">
          {/* Month axis */}
          <div className="flex w-full gap-[2px] sm:gap-[3px]">
            {monthLabels.map((label, wi) => (
              <div
                key={wi}
                className={`min-w-0 flex-1 text-[10px] leading-none text-faint ${phoneHidden(wi)}`}
              >
                {label}
              </div>
            ))}
          </div>
          {/* Contribution cells */}
          <div className="flex w-full gap-[2px] sm:gap-[3px]">
            {weeks.map((week, wi) => (
              <div
                key={wi}
                className={`min-w-0 flex-1 space-y-[2px] sm:space-y-[3px] ${phoneHidden(wi)}`}
              >
                {week.map((day, di) => (
                  <div
                    key={di}
                    className={`aspect-square rounded-[2px] ring-inset ring-edge/30 sm:rounded-sm sm:ring-1 ${
                      day.date ? LEVEL_BG[day.level] : "bg-transparent"
                    }`}
                    title={
                      day.date
                        ? `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`
                        : undefined
                    }
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
