// Architecture of myKart, drawn from the repository README.
const services = [
  { name: "auth", store: "Postgres" },
  { name: "product", store: "MongoDB" },
  { name: "order", store: "Postgres" },
  { name: "inventory", store: "PG + Redis" },
  { name: "payment", store: "Postgres" },
];

const W = 520;
const BOX_W = 86;
const GAP = 11;
const ROW_X = (W - (services.length * BOX_W + (services.length - 1) * GAP)) / 2;
const cx = (i: number) => ROW_X + i * (BOX_W + GAP) + BOX_W / 2;

export function MyKartDiagram() {
  return (
    <svg
      viewBox={`0 0 ${W} 318`}
      role="img"
      aria-labelledby="mykart-diagram-title mykart-diagram-desc"
      className="h-auto w-full font-mono"
    >
      <title id="mykart-diagram-title">myKart architecture</title>
      <desc id="mykart-diagram-desc">
        Clients call an API gateway that validates JWTs and rate-limits with Redis. It routes to auth, product, order,
        inventory and payment services, each with its own datastore. The order and payment services publish events to
        Kafka, which the notification service consumes.
      </desc>

      <defs>
        <marker id="mk-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0L8 4L0 8z" fill="var(--line-strong)" />
        </marker>
      </defs>

      {/* gateway */}
      <rect x={W / 2 - 80} y={14} width={160} height={46} rx={8} fill="var(--surface)" stroke="var(--line-strong)" />
      <text x={W / 2} y={34} textAnchor="middle" fontSize={12} fill="var(--text)">
        api-gateway
      </text>
      <text x={W / 2} y={50} textAnchor="middle" fontSize={9.5} fill="var(--faint)">
        JWT · Redis rate limit
      </text>

      {/* gateway -> services */}
      {services.map((_, i) => (
        <path
          key={i}
          d={`M${W / 2} 60 C ${W / 2} 82, ${cx(i)} 82, ${cx(i)} 104`}
          fill="none"
          stroke="var(--line-strong)"
          markerEnd="url(#mk-arrow)"
        />
      ))}

      {/* services */}
      {services.map((s, i) => (
        <g key={s.name}>
          <rect
            x={cx(i) - BOX_W / 2}
            y={108}
            width={BOX_W}
            height={52}
            rx={7}
            fill="var(--surface)"
            stroke={s.name === "order" || s.name === "payment" ? "var(--steel)" : "var(--line-strong)"}
          />
          <text x={cx(i)} y={130} textAnchor="middle" fontSize={11} fill="var(--text)">
            {s.name}
          </text>
          <text x={cx(i)} y={147} textAnchor="middle" fontSize={9} fill="var(--accent)">
            {s.store}
          </text>
        </g>
      ))}

      {/* order + payment -> kafka */}
      {[2, 4].map((i) => (
        <line key={i} x1={cx(i)} y1={160} x2={cx(i)} y2={198} stroke="var(--steel)" markerEnd="url(#mk-arrow)" />
      ))}
      <text x={cx(2) + 6} y={183} fontSize={8.5} fill="var(--faint)">
        order.*
      </text>
      <text x={cx(4) + 6} y={183} fontSize={8.5} fill="var(--faint)">
        payout.*
      </text>

      {/* kafka */}
      <rect x={ROW_X} y={202} width={W - ROW_X * 2} height={34} rx={7} fill="var(--accent-soft)" stroke="var(--sage)" />
      <text x={W / 2} y={223} textAnchor="middle" fontSize={11} fill="var(--sage)">
        Kafka
      </text>

      {/* kafka -> notification */}
      <line x1={W / 2} y1={236} x2={W / 2} y2={262} stroke="var(--sage)" markerEnd="url(#mk-arrow)" />
      <rect x={W / 2 - 64} y={266} width={128} height={38} rx={7} fill="var(--surface)" stroke="var(--line-strong)" />
      <text x={W / 2} y={289} textAnchor="middle" fontSize={11} fill="var(--text)">
        notification
      </text>
    </svg>
  );
}
