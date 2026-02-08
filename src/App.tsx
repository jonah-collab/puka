import { useState, useRef, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { games } from "./data";
import type { Game, Highlight } from "./data";
import "./App.css";

const RAMS_BLUE = "#003594";
const RAMS_YELLOW = "#FFD100";
const LOSS_GRAY = "#a0a0a0";
const PLAYOFF_WIN = "#0055cc";

function otherBarColor(game: Game) {
  if (game.result === "L") return LOSS_GRAY;
  if (game.isPlayoff) return PLAYOFF_WIN;
  return RAMS_BLUE;
}

function xLabel(game: Game) {
  const loc = game.location === "Away" ? "@" : "vs";
  const prefix = game.isPlayoff ? game.week : `Wk ${game.week}`;
  return `${prefix} ${loc} ${game.opponent}`;
}

const chartData = games.map((g, i) => ({
  ...g,
  label: xLabel(g),
  otherFill: otherBarColor(g),
  otherYards: g.yards - g.pukaYards,
  gameIndex: i,
}));

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: (typeof chartData)[number] }> }) {
  if (!active || !payload?.length) return null;
  const game = payload[0].payload;
  const pukaPct = game.yards > 0 ? ((game.pukaYards / game.yards) * 100).toFixed(0) : "0";
  return (
    <div className="custom-tooltip">
      <div className="label">
        {game.label} — {game.result === "W" ? "Win" : "Loss"}
      </div>
      <div className="row">{game.yards} total yards / {game.plays} plays</div>
      <div className="row" style={{ fontWeight: 600, color: "#b89b00" }}>
        Puka: {game.pukaYards} yards ({pukaPct}%)
      </div>
      <div className="row">{game.ypp.toFixed(2)} Y/P</div>
      {game.pukaYards > 0 && (
        <div className="row tooltip-hint">Click yellow bar for highlights</div>
      )}
    </div>
  );
}

function ytThumb(id: string) {
  return `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
}

function HighlightThumb({ highlight, onPlay }: { highlight: Highlight; onPlay: () => void }) {
  if (highlight.youtubeId) {
    return (
      <button className="thumb-card" onClick={onPlay}>
        <div className="thumb-img-wrap">
          <img src={ytThumb(highlight.youtubeId)} alt={highlight.title} className="thumb-img" />
          <div className="thumb-play">&#9654;</div>
        </div>
        <div className="thumb-info">
          <div className="thumb-title">{highlight.title}</div>
          <div className="thumb-desc">{highlight.description}</div>
        </div>
      </button>
    );
  }

  // No YouTube ID — link out to NFL.com / therams.com
  return (
    <a className="thumb-card" href={highlight.url} target="_blank" rel="noopener noreferrer">
      <div className="thumb-img-wrap thumb-img-placeholder">
        <div className="thumb-play">&#9654;</div>
        <div className="thumb-external-label">NFL.com</div>
      </div>
      <div className="thumb-info">
        <div className="thumb-title">{highlight.title}</div>
        <div className="thumb-desc">{highlight.description}</div>
      </div>
    </a>
  );
}

export default function App() {
  const [selectedGame, setSelectedGame] = useState<number | null>(null);
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const game = selectedGame !== null ? games[selectedGame] : null;

  // Reset playing video when game changes
  useEffect(() => {
    setPlayingIdx(null);
  }, [selectedGame]);

  // Close panel on click outside
  useEffect(() => {
    if (selectedGame === null) return;
    function handleClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setSelectedGame(null);
      }
    }
    const id = setTimeout(() => document.addEventListener("click", handleClick), 0);
    return () => {
      clearTimeout(id);
      document.removeEventListener("click", handleClick);
    };
  }, [selectedGame]);

  function handleBarClick(_data: unknown, index: number) {
    setSelectedGame(prev => prev === index ? null : index);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>
          <span>Puka</span> Power
        </h1>
        <p>Puka Nacua's Receiving Yards — 2025 Rams Season</p>
      </header>

      {game && (
        <div className="highlight-panel" ref={panelRef} onClick={(e) => e.stopPropagation()}>
          <button className="highlight-close" onClick={() => setSelectedGame(null)}>
            &times;
          </button>

          <div className="highlight-header">
            <h2>{xLabel(game)}</h2>
            <span className={`highlight-result ${game.result === "W" ? "win" : "loss"}`}>
              {game.result === "W" ? "Win" : "Loss"}
            </span>
            <span className="highlight-stat">
              Puka: {game.pukaYards} yards
            </span>
          </div>

          {game.week === "7" ? (
            <div className="highlight-dnp">Did not play — ankle injury</div>
          ) : game.highlights.length === 0 ? (
            <div className="highlight-dnp">No highlights available</div>
          ) : playingIdx !== null && game.highlights[playingIdx]?.youtubeId ? (
            <div className="video-player">
              <button className="video-back" onClick={() => setPlayingIdx(null)}>
                &larr; Back to highlights
              </button>
              <div className="video-embed">
                <iframe
                  src={`https://www.youtube.com/embed/${game.highlights[playingIdx].youtubeId}?autoplay=1`}
                  title={game.highlights[playingIdx].title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            </div>
          ) : (
            <div className="thumb-row">
              {game.highlights.map((h, i) => (
                <HighlightThumb
                  key={i}
                  highlight={h}
                  onPlay={() => setPlayingIdx(i)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={420}>
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 20, bottom: 60, left: 10 }}
          >
            <XAxis
              dataKey="label"
              angle={-45}
              textAnchor="end"
              interval={0}
              tick={{ fontSize: 11 }}
              height={80}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              label={{
                value: "Yards",
                angle: -90,
                position: "insideLeft",
                offset: 0,
                style: { fontSize: 13, fill: "#666" },
              }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
            <Bar
              dataKey="pukaYards"
              stackId="yards"
              fill={RAMS_YELLOW}
              name="Puka Yards"
              cursor="pointer"
              onClick={handleBarClick}
            >
              {chartData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={RAMS_YELLOW}
                  stroke={selectedGame === entry.gameIndex ? "#b89b00" : undefined}
                  strokeWidth={selectedGame === entry.gameIndex ? 2 : 0}
                />
              ))}
            </Bar>
            <Bar dataKey="otherYards" stackId="yards" radius={[4, 4, 0, 0]} name="Other Yards">
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.otherFill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <div className="legend">
          <div className="legend-item">
            <div className="legend-swatch" style={{ background: RAMS_YELLOW }} />
            Puka Nacua
          </div>
          <div className="legend-item">
            <div className="legend-swatch" style={{ background: RAMS_BLUE }} />
            Rest of Team (Win)
          </div>
          <div className="legend-item">
            <div className="legend-swatch" style={{ background: PLAYOFF_WIN }} />
            Rest of Team (Playoff Win)
          </div>
          <div className="legend-item">
            <div className="legend-swatch" style={{ background: LOSS_GRAY }} />
            Rest of Team (Loss)
          </div>
        </div>
      </div>
    </div>
  );
}
