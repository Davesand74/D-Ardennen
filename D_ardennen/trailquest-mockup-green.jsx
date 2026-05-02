import React, { useState, useEffect } from 'react';
import { Camera, Compass, MapPin, Lock, Footprints, Eye, Droplet, X, ChevronUp } from 'lucide-react';

export default function TrailQuestMockup() {
  const [screen, setScreen] = useState('map');
  const [unlocked, setUnlocked] = useState(false);
  const [fragmentRevealed, setFragmentRevealed] = useState(false);
  const [satchelCount, setSatchelCount] = useState(1);

  useEffect(() => {
    if (screen === 'waypoint' && !unlocked) {
      const t = setTimeout(() => setUnlocked(true), 1200);
      return () => clearTimeout(t);
    }
  }, [screen, unlocked]);

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{ background: '#2a3d2c' }}
    >
      <div
        className="relative overflow-hidden shadow-2xl"
        style={{
          width: '390px',
          height: '844px',
          borderRadius: '44px',
          background: '#3d5840',
          boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 0 8px #4d6b50, 0 0 0 10px #3d5840',
        }}
      >
        {/* Status bar */}
        <div
          className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 pt-3"
          style={{ height: '44px', color: '#1f281a', fontFamily: 'ui-monospace, monospace', fontSize: '14px' }}
        >
          <span style={{ fontWeight: 600 }}>09:42</span>
          <div className="flex gap-1 items-center" style={{ fontSize: '11px' }}>
            <span>●●●</span>
            <span style={{ marginLeft: '6px' }}>87%</span>
          </div>
        </div>

        {screen === 'map' ? (
          <MapScreen onWaypointTap={() => { setScreen('waypoint'); setUnlocked(false); setFragmentRevealed(false); }} satchelCount={satchelCount} />
        ) : (
          <WaypointScreen
            unlocked={unlocked}
            fragmentRevealed={fragmentRevealed}
            onRevealFragment={() => { setFragmentRevealed(true); setSatchelCount(c => c + 1); }}
            onClose={() => setScreen('map')}
          />
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Source+Sans+3:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

        @keyframes wax-stamp {
          0% { transform: scale(0.6) rotate(-8deg); opacity: 0; }
          60% { transform: scale(1.15) rotate(2deg); opacity: 1; }
          80% { transform: scale(0.95) rotate(-1deg); }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }

        @keyframes torn-reveal {
          0% { transform: translateY(40px) rotate(-6deg) scale(0.7); opacity: 0; }
          50% { transform: translateY(-8px) rotate(3deg) scale(1.05); opacity: 1; }
          100% { transform: translateY(0) rotate(-2deg) scale(1); opacity: 1; }
        }

        @keyframes slide-up {
          0% { transform: translateY(100%); }
          100% { transform: translateY(0); }
        }

        @keyframes pulse-soft {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @keyframes draw-route {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }

        /* Forest map background — sunlit canopy feel, much lighter */
        .forest-bg {
          background-color: #5e7d5a;
          background-image:
            /* Bright sun-dapples */
            radial-gradient(ellipse 90px 45px at 18% 22%, rgba(230, 240, 180, 0.30) 0%, transparent 70%),
            radial-gradient(ellipse 130px 65px at 78% 35%, rgba(230, 240, 180, 0.22) 0%, transparent 70%),
            radial-gradient(ellipse 110px 55px at 45% 60%, rgba(230, 240, 180, 0.25) 0%, transparent 70%),
            radial-gradient(ellipse 100px 50px at 25% 78%, rgba(230, 240, 180, 0.20) 0%, transparent 70%),
            radial-gradient(ellipse 120px 60px at 70% 85%, rgba(230, 240, 180, 0.22) 0%, transparent 70%),
            radial-gradient(ellipse 80px 40px at 88% 15%, rgba(230, 240, 180, 0.28) 0%, transparent 70%),
            /* Mid-tone moss patches */
            radial-gradient(ellipse 220px 130px at 20% 30%, rgba(120, 150, 95, 0.20) 0%, transparent 60%),
            radial-gradient(ellipse 260px 150px at 75% 40%, rgba(120, 150, 95, 0.16) 0%, transparent 60%),
            radial-gradient(ellipse 240px 140px at 50% 70%, rgba(120, 150, 95, 0.18) 0%, transparent 60%),
            radial-gradient(ellipse 200px 110px at 85% 80%, rgba(120, 150, 95, 0.14) 0%, transparent 60%),
            /* Base gradient — top brighter, bottom slightly cooler */
            linear-gradient(165deg, #7a9670 0%, #5e7d5a 55%, #506e4d 100%);
        }

        .paper-grain {
          background-image:
            radial-gradient(circle at 20% 30%, rgba(60, 50, 30, 0.05) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(60, 50, 30, 0.06) 0%, transparent 40%),
            radial-gradient(circle at 50% 50%, rgba(60, 50, 30, 0.03) 0%, transparent 60%);
        }

        .notebook-card {
          background: #F2EAD0;
          background-image:
            linear-gradient(180deg, transparent 0px, transparent 27px, rgba(92,117,72,0.10) 28px),
            radial-gradient(circle at 30% 20%, rgba(176,85,43,0.03) 0%, transparent 50%);
          background-size: 100% 28px, 100% 100%;
        }

        .photo-tape {
          position: relative;
        }
        .photo-tape::before, .photo-tape::after {
          content: '';
          position: absolute;
          width: 50px;
          height: 16px;
          background: rgba(242, 234, 208, 0.85);
          top: -6px;
          box-shadow: 0 1px 2px rgba(0,0,0,0.15);
        }
        .photo-tape::before { left: -10px; transform: rotate(-12deg); }
        .photo-tape::after { right: -10px; transform: rotate(8deg); }

        .torn-edge {
          clip-path: polygon(
            0% 12%, 5% 0%, 14% 8%, 22% 2%, 33% 10%, 44% 4%, 55% 12%,
            66% 5%, 77% 11%, 88% 3%, 100% 9%,
            98% 88%, 92% 100%, 80% 92%, 70% 98%, 58% 90%, 46% 96%,
            34% 88%, 22% 95%, 10% 86%, 2% 94%
          );
        }
      `}</style>
    </div>
  );
}

// ============================================================
// MAP SCREEN
// ============================================================
function MapScreen({ onWaypointTap, satchelCount }) {
  return (
    <div className="absolute inset-0 forest-bg" style={{ fontFamily: 'Source Sans 3, sans-serif' }}>
      {/* Subtle grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.012) 1px, transparent 1px)',
          backgroundSize: '3px 3px',
        }}
      />

      {/* Top bar */}
      <div className="absolute top-12 left-0 right-0 px-5 z-20 flex justify-between items-start">
        <div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              letterSpacing: '0.15em',
              color: '#1f3320',
              fontWeight: 600,
            }}
          >
            DAG 1 / 2
          </div>
          <div
            style={{
              fontFamily: 'Fraunces, serif',
              fontSize: '22px',
              fontWeight: 600,
              color: '#1f281a',
              lineHeight: 1.1,
              marginTop: '2px',
              textShadow: '0 1px 2px rgba(255,255,255,0.15)',
            }}
          >
            Hoge Venen Lus
          </div>
          <div
            style={{
              fontFamily: 'Source Sans 3, sans-serif',
              fontSize: '12px',
              color: '#3d4f30',
              marginTop: '2px',
              fontStyle: 'italic',
            }}
          >
            Herbiester · La Bergerie
          </div>
        </div>

        {/* Satchel */}
        <div className="flex flex-col items-center gap-1 mt-1">
          <div
            className="relative flex items-center justify-center"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '8px',
              background: 'rgba(31, 51, 32, 0.18)',
              border: '1px solid rgba(31, 51, 32, 0.3)',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1f3320" strokeWidth="1.5">
              <path d="M4 8 L4 19 Q4 21 6 21 L18 21 Q20 21 20 19 L20 8" />
              <path d="M2 8 L22 8 L20 5 L4 5 Z" />
              <path d="M9 12 L15 12" strokeWidth="1" opacity="0.5" />
            </svg>
            <div
              className="absolute"
              style={{
                top: '-4px',
                right: '-4px',
                background: '#B0552B',
                color: '#F2EAD0',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '10px',
                fontWeight: 600,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
              }}
            >
              {satchelCount}
            </div>
          </div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '8px',
              letterSpacing: '0.1em',
              color: '#1f3320',
              fontWeight: 600,
            }}
          >
            BUIDEL
          </div>
        </div>
      </div>

      {/* Map area */}
      <div className="absolute inset-x-0" style={{ top: '160px', bottom: '180px' }}>
        <svg viewBox="0 0 390 480" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Tree symbols scattered to evoke forest */}
          <g opacity="0.45">
            {[
              [40, 60], [80, 100], [120, 50], [180, 90], [240, 60], [310, 80], [350, 50],
              [60, 200], [200, 180], [330, 220],
              [40, 280], [350, 290],
              [50, 380], [340, 380],
              [80, 460], [200, 450], [330, 460],
            ].map(([x, y], i) => (
              <g key={i} transform={`translate(${x}, ${y})`}>
                <path d={`M -4 6 L 0 -6 L 4 6 Z`} fill="#2c4030" />
                <rect x="-0.5" y="6" width="1" height="3" fill="#1f2e22" />
              </g>
            ))}
          </g>

          {/* Faint contour lines */}
          <g opacity="0.22">
            <ellipse cx="280" cy="180" rx="120" ry="60" fill="none" stroke="#3d5840" strokeWidth="0.5" strokeDasharray="2 5" />
            <ellipse cx="280" cy="180" rx="80" ry="40" fill="none" stroke="#3d5840" strokeWidth="0.5" strokeDasharray="2 5" />
            <ellipse cx="280" cy="180" rx="40" ry="20" fill="none" stroke="#3d5840" strokeWidth="0.5" strokeDasharray="2 5" />
            <ellipse cx="100" cy="380" rx="100" ry="50" fill="none" stroke="#3d5840" strokeWidth="0.5" strokeDasharray="2 5" />
            <ellipse cx="100" cy="380" rx="60" ry="30" fill="none" stroke="#3d5840" strokeWidth="0.5" strokeDasharray="2 5" />
          </g>

          {/* Hoëgne river — iron-orange ribbon */}
          <path
            d="M 30 380 Q 80 360 120 340 T 200 280 Q 240 250 280 220"
            fill="none"
            stroke="#7a3a1c"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M 30 380 Q 80 360 120 340 T 200 280 Q 240 250 280 220"
            fill="none"
            stroke="#B0552B"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Route polyline — warm sandy path, with a darker outline for contrast on light bg */}
          <path
            d="M 60 420 Q 90 400 110 380 T 160 340 Q 190 310 200 270 Q 210 230 240 200 Q 270 170 290 140 Q 310 110 320 80"
            fill="none"
            stroke="#3d2b18"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M 60 420 Q 90 400 110 380 T 160 340 Q 190 310 200 270 Q 210 230 240 200 Q 270 170 290 140 Q 310 110 320 80"
            fill="none"
            stroke="#E8B886"
            strokeWidth="3.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
            opacity="1"
          />
          {/* Active segment — brighter and thicker */}
          <path
            d="M 110 380 Q 130 365 160 340"
            fill="none"
            stroke="#F2D4A8"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="1"
          />

          {/* Waypoints */}
          <WaypointStamp x={60} y={420} state="visited" label="Start" />
          <WaypointStamp x={160} y={340} state="active" label="Belle Heid" onClick={onWaypointTap} />
          <WaypointStamp x={240} y={200} state="locked" label="Cascade" />
          <WaypointStamp x={290} y={140} state="locked" />
          <WaypointStamp x={320} y={80} state="locked" finale />

          {/* Current position dot */}
          <circle cx="118" cy="378" r="14" fill="#B0552B" opacity="0.2" style={{ animation: 'pulse-soft 2s infinite' }} />
          <circle cx="118" cy="378" r="9" fill="#B0552B" opacity="0.4" />
          <circle cx="118" cy="378" r="5" fill="#F2EAD0" />
          <circle cx="118" cy="378" r="3" fill="#B0552B" />
        </svg>
      </div>

      {/* Distance instrument */}
      <div className="absolute" style={{ top: '160px', right: '20px' }}>
        <div
          style={{
            background: 'rgba(242, 234, 208, 0.95)',
            border: '1px solid rgba(31, 51, 32, 0.25)',
            borderRadius: '6px',
            padding: '8px 12px',
            backdropFilter: 'blur(4px)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '9px',
              letterSpacing: '0.15em',
              color: '#3d4f30',
              fontWeight: 600,
            }}
          >
            VOLGENDE PUNT
          </div>
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '24px',
              fontWeight: 700,
              color: '#7a3a1c',
              lineHeight: 1,
              marginTop: '2px',
            }}
          >
            48<span style={{ fontSize: '14px', color: '#3d4f30', marginLeft: '2px' }}>m</span>
          </div>
        </div>
      </div>

      {/* Bottom info card */}
      <div
        className="absolute left-4 right-4"
        style={{ bottom: '110px' }}
      >
        <div
          className="paper-grain"
          style={{
            background: '#F2EAD0',
            borderRadius: '4px',
            padding: '14px 16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(31,40,26,0.08)',
            transform: 'rotate(-0.4deg)',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '9px',
                  letterSpacing: '0.15em',
                  color: '#3d4f30',
                  fontWeight: 600,
                }}
              >
                JE BENT HIER
              </div>
              <div
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#1f281a',
                  marginTop: '2px',
                  lineHeight: 1.2,
                }}
              >
                In het Hoëgne‑dal
              </div>
              <div
                style={{
                  fontFamily: 'Source Sans 3, sans-serif',
                  fontSize: '12px',
                  color: '#5C5448',
                  marginTop: '4px',
                  fontStyle: 'italic',
                  lineHeight: 1.4,
                }}
              >
                Bijna bij Belle Heid — luister naar het water.
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <InstrumentBadge label="AFGELEGD" value="2,4" unit="km" />
              <InstrumentBadge label="HOOGTE" value="318" unit="m" small />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom navigation */}
      <div
        className="absolute bottom-0 left-0 right-0 flex justify-around items-center"
        style={{
          height: '90px',
          background: 'linear-gradient(180deg, transparent 0%, rgba(61, 88, 64, 0.95) 50%)',
          paddingTop: '20px',
          paddingBottom: '24px',
        }}
      >
        <NavButton icon={<MapPin size={20} />} label="Kaart" active />
        <NavButton icon={<Camera size={20} />} label="Camera" />
        <NavButton icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4z" /><path d="M4 8h16M9 4v16" /></svg>} label="Veldgids" />
        <NavButton icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>} label="Voortgang" />
      </div>
    </div>
  );
}

function WaypointStamp({ x, y, state, label, finale, onClick }) {
  const isLocked = state === 'locked';
  const isActive = state === 'active';
  const isVisited = state === 'visited';

  // Greener palette for stamps on light bg
  const fill = isVisited ? '#5C7548' : isActive ? '#B0552B' : '#3d5840';
  const stroke = isVisited ? '#3d4f30' : isActive ? '#7a3a1c' : '#2c4030';
  const iconColor = isLocked ? '#a3b59a' : '#F2EAD0';

  return (
    <g
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <circle cx={x + 1} cy={y + 2} r="16" fill="rgba(0,0,0,0.4)" />
      <circle cx={x} cy={y} r="16" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <circle cx={x} cy={y} r="13" fill="none" stroke={iconColor} strokeWidth="0.5" opacity="0.4" />

      {isActive && (
        <circle
          cx={x}
          cy={y}
          r="20"
          fill="none"
          stroke="#B0552B"
          strokeWidth="2"
          opacity="0.5"
          style={{ animation: 'pulse-soft 2s infinite' }}
        />
      )}

      {isLocked ? (
        <g transform={`translate(${x - 5}, ${y - 5})`}>
          <Lock size={10} color={iconColor} />
        </g>
      ) : finale ? (
        <text
          x={x}
          y={y + 4}
          textAnchor="middle"
          fontFamily="Fraunces, serif"
          fontSize="14"
          fontWeight="700"
          fill={iconColor}
        >
          ★
        </text>
      ) : (
        <circle cx={x} cy={y} r="3" fill={iconColor} />
      )}

      {label && (
        <text
          x={x}
          y={y + 30}
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          fill={isLocked ? '#1f3320' : '#1f281a'}
          fontWeight="600"
          letterSpacing="0.05em"
        >
          {label.toUpperCase()}
        </text>
      )}
    </g>
  );
}

function InstrumentBadge({ label, value, unit, small }) {
  return (
    <div className="text-right">
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '8px',
          letterSpacing: '0.1em',
          color: '#7a8268',
          fontWeight: 500,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: small ? '14px' : '18px',
          fontWeight: 600,
          color: '#1f281a',
          lineHeight: 1,
        }}
      >
        {value}
        <span style={{ fontSize: small ? '10px' : '11px', color: '#7a8268', marginLeft: '2px' }}>{unit}</span>
      </div>
    </div>
  );
}

function NavButton({ icon, label, active }) {
  return (
    <button
      className="flex flex-col items-center gap-1"
      style={{
        color: active ? '#F2D4A8' : '#c9d4b8',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '9px',
        letterSpacing: '0.1em',
        fontWeight: 500,
      }}
    >
      {icon}
      <span>{label.toUpperCase()}</span>
    </button>
  );
}

// ============================================================
// WAYPOINT DETAIL SCREEN
// ============================================================
function WaypointScreen({ unlocked, fragmentRevealed, onRevealFragment, onClose }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: '#1B2A1E',
        fontFamily: 'Source Sans 3, sans-serif',
        animation: 'slide-up 0.4s ease-out',
      }}
    >
      <div className="absolute top-12 left-0 right-0 flex justify-center z-30">
        <div
          style={{
            width: '40px',
            height: '4px',
            background: '#5e6852',
            borderRadius: '2px',
          }}
        />
      </div>

      <button
        onClick={onClose}
        className="absolute z-30"
        style={{
          top: '52px',
          right: '20px',
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: 'rgba(242, 234, 208, 0.1)',
          border: '1px solid rgba(168, 192, 136, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#A8C088',
        }}
      >
        <X size={16} />
      </button>

      <div
        className="absolute inset-x-0 overflow-y-auto"
        style={{
          top: '80px',
          bottom: '0',
          paddingBottom: '40px',
        }}
      >
        <div
          className="notebook-card mx-3 my-2 paper-grain"
          style={{
            borderRadius: '3px',
            padding: '24px 22px 28px',
            boxShadow: '0 12px 32px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(31,40,26,0.06)',
            position: 'relative',
          }}
        >
          {/* Wax seal */}
          <div className="absolute" style={{ top: '-12px', right: '20px' }}>
            {unlocked ? (
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 30%, #d56a3a, #B0552B 60%, #7a3a1c)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(176,85,43,0.5), inset 0 -2px 4px rgba(0,0,0,0.3), inset 0 2px 2px rgba(255,255,255,0.2)',
                  animation: 'wax-stamp 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  fontFamily: 'Fraunces, serif',
                  color: '#F2EAD0',
                  fontWeight: 700,
                  fontSize: '11px',
                  letterSpacing: '0.05em',
                  textAlign: 'center',
                  lineHeight: 1,
                }}
              >
                <div>
                  ONT‑<br/>DEKT
                </div>
              </div>
            ) : (
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: '#3a4838',
                  border: '2px dashed #6c7459',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#A8C088',
                }}
              >
                <Lock size={18} />
              </div>
            )}
          </div>

          <div style={{ marginRight: '60px' }}>
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '9px',
                letterSpacing: '0.2em',
                color: '#3d4f30',
                fontWeight: 600,
              }}
            >
              HALTE 02 · DAG 1
            </div>
            <h1
              style={{
                fontFamily: 'Fraunces, serif',
                fontSize: '30px',
                fontWeight: 600,
                color: '#1f281a',
                lineHeight: 1.05,
                marginTop: '4px',
                letterSpacing: '-0.01em',
              }}
            >
              Belle Heid
            </h1>
            <div
              style={{
                fontFamily: 'Fraunces, serif',
                fontStyle: 'italic',
                fontSize: '14px',
                color: '#7a3a1c',
                marginTop: '2px',
              }}
            >
              de doorwaadbare plaats van de Hoëgne
            </div>
          </div>

          <div
            className="flex gap-4 mt-4 pb-3"
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              color: '#5C5448',
              borderBottom: '1px dashed rgba(31,40,26,0.2)',
            }}
          >
            <span>50.5724° N</span>
            <span>6.0057° O</span>
            <span>306 m</span>
            <span style={{ color: '#3d4f30' }}>· KM 2,5</span>
          </div>

          {/* Photo */}
          <div className="mt-7 mb-2 photo-tape" style={{ marginLeft: '20px', marginRight: '20px' }}>
            <div
              style={{
                background: 'linear-gradient(135deg, #2d3a25 0%, #4a5d3a 40%, #B0552B 70%, #d56a3a 100%)',
                aspectRatio: '4 / 3',
                borderRadius: '2px',
                boxShadow: '0 6px 16px rgba(0,0,0,0.4), 0 0 0 6px #FBF5E5',
                transform: 'rotate(-1.5deg)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <svg viewBox="0 0 200 150" className="w-full h-full">
                <defs>
                  <linearGradient id="water" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#B0552B" />
                    <stop offset="100%" stopColor="#7a3a1c" />
                  </linearGradient>
                </defs>
                <path d="M 0 90 L 20 60 L 30 75 L 45 50 L 60 70 L 75 55 L 90 65 L 110 45 L 130 60 L 150 50 L 170 65 L 200 55 L 200 90 Z" fill="#2d3a25" opacity="0.9" />
                <path d="M 0 100 L 25 75 L 40 90 L 60 70 L 80 85 L 100 70 L 125 85 L 145 75 L 170 90 L 200 80 L 200 110 L 0 110 Z" fill="#4a5d3a" opacity="0.7" />
                <path d="M 0 110 Q 50 105 100 115 T 200 110 L 200 150 L 0 150 Z" fill="url(#water)" />
                <path d="M 20 125 Q 40 120 60 125" fill="none" stroke="#F2EAD0" strokeWidth="0.5" opacity="0.4" />
                <path d="M 80 132 Q 110 127 140 132" fill="none" stroke="#F2EAD0" strokeWidth="0.5" opacity="0.4" />
                <path d="M 150 122 Q 170 119 190 124" fill="none" stroke="#F2EAD0" strokeWidth="0.5" opacity="0.3" />
                <rect x="60" y="105" width="80" height="3" fill="#3a2a1c" />
                <rect x="65" y="108" width="2" height="6" fill="#3a2a1c" />
                <rect x="135" y="108" width="2" height="6" fill="#3a2a1c" />
              </svg>
            </div>
            <div
              style={{
                fontFamily: 'Fraunces, serif',
                fontStyle: 'italic',
                fontSize: '11px',
                color: '#5C5448',
                textAlign: 'center',
                marginTop: '14px',
                transform: 'rotate(-0.5deg)',
              }}
            >
              "het oranje water aan de voet van de venen"
            </div>
          </div>

          <div className="mt-6">
            <p
              style={{
                fontFamily: 'Source Sans 3, sans-serif',
                fontSize: '15px',
                lineHeight: 1.6,
                color: '#1f281a',
              }}
            >
              Hier kruist het pad de <strong style={{ color: '#7a3a1c' }}>Hoëgne</strong>, de rivier die ontspringt boven op de Hoge Venen en zich een weg naar beneden baant. Eeuwen geleden werd hier ijzer gewonnen — het mineraal kleurt het water nu nog steeds rossig oranje, zeker waar het ondiep is en over de stenen stroomt.
            </p>
            <p
              style={{
                fontFamily: 'Source Sans 3, sans-serif',
                fontSize: '15px',
                lineHeight: 1.6,
                color: '#1f281a',
                marginTop: '12px',
              }}
            >
              Op de mossige stenen kun je met een beetje geluk een <em style={{ color: '#3d4f30' }}>waterspreeuw</em> zien — het enige zangvogeltje dat onder water kan duiken om insecten te vangen.
            </p>
          </div>

          <div className="mt-7">
            <div
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '9px',
                letterSpacing: '0.2em',
                color: '#3d4f30',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              ── OPDRACHTEN ──
            </div>

            <ChallengeRow
              num="01"
              icon={<Eye size={14} />}
              title="Spotten"
              prompt="Vind een houten brugplank met mos erop"
              points={10}
            />
            <ChallengeRow
              num="02"
              icon={<Droplet size={14} />}
              title="Raadsel"
              prompt="Waarom is het water hier oranje?"
              points={15}
            />
            <ChallengeRow
              num="03"
              icon={<Camera size={14} />}
              title="Foto"
              prompt="Maak een foto van de cascade — alle drie samen in beeld"
              points={20}
              isGroup
            />
          </div>

          {unlocked && (
            <div
              className="mt-8 pt-6"
              style={{ borderTop: '1px dashed rgba(31,40,26,0.2)' }}
            >
              <div
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '9px',
                  letterSpacing: '0.2em',
                  color: '#7a3a1c',
                  fontWeight: 600,
                  textAlign: 'center',
                  marginBottom: '14px',
                }}
              >
                ── EEN FRAGMENT VOOR JE BUIDEL ──
              </div>

              {!fragmentRevealed ? (
                <button
                  onClick={onRevealFragment}
                  className="w-full"
                  style={{
                    background: '#1f281a',
                    color: '#F2EAD0',
                    fontFamily: 'Fraunces, serif',
                    fontSize: '15px',
                    fontWeight: 500,
                    padding: '14px 20px',
                    borderRadius: '3px',
                    border: 'none',
                    boxShadow: '0 3px 0 #3d4f30',
                    letterSpacing: '0.02em',
                  }}
                >
                  Open de envelop
                </button>
              ) : (
                <div className="flex justify-center">
                  <div
                    className="torn-edge"
                    style={{
                      background: '#FBF5E5',
                      width: '140px',
                      height: '110px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
                      animation: 'torn-reveal 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      transform: 'rotate(-2deg)',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '8px',
                        letterSpacing: '0.2em',
                        color: '#7a8268',
                      }}
                    >
                      FRAGMENT 02
                    </div>
                    <div
                      style={{
                        fontFamily: 'Fraunces, serif',
                        fontSize: '54px',
                        fontWeight: 700,
                        color: '#7a3a1c',
                        lineHeight: 1,
                        marginTop: '4px',
                      }}
                    >
                      Z
                    </div>
                    <div
                      style={{
                        fontFamily: 'Fraunces, serif',
                        fontStyle: 'italic',
                        fontSize: '10px',
                        color: '#5C5448',
                        marginTop: '4px',
                      }}
                    >
                      bewaar zorgvuldig
                    </div>
                  </div>
                </div>
              )}

              {fragmentRevealed && (
                <div
                  style={{
                    fontFamily: 'Source Sans 3, sans-serif',
                    fontSize: '13px',
                    fontStyle: 'italic',
                    color: '#5C5448',
                    textAlign: 'center',
                    marginTop: '20px',
                    lineHeight: 1.5,
                  }}
                >
                  Drie fragmenten samen openen de finale<br/>bij La Bergerie vanavond.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ChallengeRow({ num, icon, title, prompt, points, isGroup }) {
  return (
    <div
      className="flex items-start gap-3 py-3"
      style={{
        borderBottom: '1px dashed rgba(31,40,26,0.12)',
      }}
    >
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '10px',
          fontWeight: 600,
          color: '#7a8268',
          marginTop: '3px',
          minWidth: '20px',
        }}
      >
        {num}
      </div>
      <div
        style={{
          color: '#3d4f30',
          marginTop: '3px',
        }}
      >
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span
            style={{
              fontFamily: 'Fraunces, serif',
              fontSize: '14px',
              fontWeight: 600,
              color: '#1f281a',
            }}
          >
            {title}
          </span>
          {isGroup && (
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '8px',
                letterSpacing: '0.1em',
                color: '#7a3a1c',
                background: 'rgba(176,85,43,0.1)',
                padding: '2px 6px',
                borderRadius: '2px',
              }}
            >
              SAMEN
            </span>
          )}
        </div>
        <div
          style={{
            fontFamily: 'Source Sans 3, sans-serif',
            fontSize: '13px',
            color: '#5C5448',
            marginTop: '2px',
            lineHeight: 1.4,
          }}
        >
          {prompt}
        </div>
      </div>
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '11px',
          fontWeight: 600,
          color: '#3d4f30',
          marginTop: '3px',
        }}
      >
        +{points}
      </div>
    </div>
  );
}
