import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  index?: number;
  className?: string;
}) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className={cn(
        "group flex flex-col gap-6 rounded-2xl border border-border bg-background p-6 transition-colors hover:border-foreground/30 sm:p-8",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>{project.category}</span>
          <span className="text-border" aria-hidden>/</span>
          <span>{project.year}</span>
          {project.classification && (
            <Badge variant="secondary" className="rounded-full">
              {project.classification}
            </Badge>
          )}
        </div>
        {project.status === "confidential" ? (
          <Badge variant="outline" className="gap-1 rounded-full">
            <Lock className="size-3" />
            Confidential
          </Badge>
        ) : (
          <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
        )}
      </div>

      <div className="relative aspect-[16/8] overflow-hidden rounded-xl bg-muted">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-balance text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm leading-6 text-muted-foreground">
          {project.excerpt}
        </p>
      </div>

      {/* One row per highlight so long words never split across lines. */}
      <dl className="mt-auto divide-y divide-border rounded-xl border border-border bg-muted/40">
        {project.results.slice(0, 3).map((metric) => (
          <div
            key={metric.label}
            className="flex items-baseline justify-between gap-4 px-4 py-2.5"
          >
            <dt className="min-w-0 text-xs text-muted-foreground">{metric.label}</dt>
            <dd className="shrink-0 text-right text-sm font-semibold tracking-tight">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </Link>
  );
}
