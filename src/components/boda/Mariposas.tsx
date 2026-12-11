type Pos = readonly [string, string, string];
const PORTADA: Pos[] = [["8%", "28%", "0s"], ["80%", "50%", "2.5s"], ["18%", "74%", "4.5s"], ["70%", "12%", "1.2s"]];

/** Mariposas lavanda que vuelan y aletean solas (left, top, retraso). */
export function Mariposas({ posiciones = PORTADA }: { posiciones?: Pos[] }) {
  return (
    <>
      {posiciones.map(([l, t, d]) => (
        <svg key={d} viewBox="0 0 24 16" aria-hidden className="mariposa pointer-events-none absolute h-6 w-8 text-lavanda-oscura"
          style={{ left: l, top: t, animationDelay: d }}>
          <g fill="currentColor" opacity="0.8">
            <path className="ala-i" d="M12 8C9 1 2 0 1 4s5 6 11 4z" />
            <path className="ala-d" d="M12 8c3-7 10-8 11-4s-5 6-11 4z" />
          </g>
        </svg>
      ))}
    </>
  );
}
