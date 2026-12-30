type BoxProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  lines: string[];
  main?: boolean;
};

function Box({ x, y, width, height, name, lines, main }: BoxProps) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={8}
        fill={main ? "hsl(var(--primary) / 0.12)" : "none"}
        stroke={main ? "hsl(var(--primary))" : "hsl(var(--muted-foreground) / 0.6)"}
        strokeWidth={main ? 2 : 1.25}
      />
      <text x={x + 12} y={y + 24} fontSize={14} fontWeight={700} fill="hsl(var(--foreground))">
        {name}
      </text>
      {lines.map((line, n) => (
        <text
          key={line}
          x={x + 12}
          y={y + 45 + n * 19}
          fontSize={12.5}
          fill={main ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))"}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/**
 * How The Pickleball Social fits together, kept deliberately high level. Drawn
 * inline so it follows the site's light and dark themes. It scrolls sideways on
 * a phone instead of shrinking until the labels can't be read.
 */
export function PbSocialArchitecture() {
  const line = "hsl(var(--muted-foreground))";
  const arrow = "url(#pbsa-arrow)";

  return (
    <figure className="my-8">
      <div className="overflow-x-auto rounded-xl border border-border/70 bg-background p-4">
        <svg
          viewBox="0 0 760 372"
          className="w-full min-w-[620px]"
          role="img"
          aria-label="The iPhone app and the website both go through one server. The server reads and writes PostgreSQL and talks to Stripe. PostgreSQL queues work for background jobs, which send email, texts and push, and opted-in matches to DUPR."
        >
          <defs>
            <marker
              id="pbsa-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0 0L10 5L0 10z" fill={line} />
            </marker>
          </defs>
          <g fill="none" stroke={line} strokeWidth={1.25}>
            <path d="M232 66H256V118H280" markerEnd={arrow} />
            <path d="M232 234H256V182H280" markerEnd={arrow} />
            <path d="M488 118H512V66H536" markerStart={arrow} markerEnd={arrow} />
            <path d="M636 118V188" markerEnd={arrow} />
            <path d="M384 210V284" markerStart={arrow} markerEnd={arrow} />
          </g>
          <Box
            x={16}
            y={14}
            width={216}
            height={104}
            name="iPhone app"
            lines={["Coaches and players", "Keeps scores with no signal", "Sends them when it returns"]}
          />
          <Box
            x={16}
            y={190}
            width={216}
            height={86}
            name="Website"
            lines={["Organizers and players", "Sign-ups, payments, rosters"]}
          />
          <Box
            x={280}
            y={96}
            width={208}
            height={112}
            name="Server"
            lines={["Checks who may do what", "Spots repeats and clashes", "Applies each result once"]}
            main
          />
          <Box
            x={536}
            y={14}
            width={208}
            height={104}
            name="PostgreSQL"
            lines={["Players, matches, payments", "Rating before and after", "every rated game"]}
          />
          <Box
            x={536}
            y={190}
            width={208}
            height={86}
            name="Background jobs"
            lines={["Email, texts and push", "Opted-in matches to DUPR"]}
          />
          <Box x={280} y={286} width={208} height={66} name="Stripe" lines={["Takes card payments"]} />
          <text x={646} y={158} fontSize={12.5} fill="hsl(var(--muted-foreground))">
            queued work
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        The phone can lose signal; the server decides what counts.
      </figcaption>
    </figure>
  );
}
