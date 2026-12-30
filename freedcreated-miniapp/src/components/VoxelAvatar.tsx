interface VoxelAvatarProps {
  type?: 'owner' | 'player' | 'offline';
  size?: number;
}

export const VoxelAvatar = ({ type = 'owner', size = 44 }: VoxelAvatarProps) => {
  if (type === 'owner') {
    return (
      <div
        className="rounded-xl overflow-hidden shrink-0 border border-violet-400/40 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 16 16" className="w-full h-full" shapeRendering="crispEdges">
          <rect width="16" height="16" fill="#2e1a47" />
          <rect x="2" y="1" width="12" height="5" fill="#4b2e1e" />
          <rect x="2" y="5" width="2" height="2" fill="#4b2e1e" />
          <rect x="12" y="5" width="2" height="2" fill="#4b2e1e" />
          <rect x="3" y="5" width="10" height="8" fill="#d9a57c" />
          <rect x="4" y="7" width="2" height="2" fill="#fff" />
          <rect x="5" y="7" width="1" height="2" fill="#3b82f6" />
          <rect x="10" y="7" width="2" height="2" fill="#fff" />
          <rect x="10" y="7" width="1" height="2" fill="#3b82f6" />
          <rect x="5" y="10" width="6" height="2" fill="#6d432a" />
          <rect x="6" y="10" width="4" height="1" fill="#c0865c" />
          <rect x="2" y="13" width="12" height="3" fill="#06b6d4" />
        </svg>
      </div>
    );
  }
  if (type === 'player') {
    return (
      <div
        className="rounded-xl overflow-hidden shrink-0 border border-violet-400/25"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 16 16" className="w-full h-full" shapeRendering="crispEdges">
          <rect width="16" height="16" fill="#1e1b2e" />
          <rect x="2" y="1" width="12" height="5" fill="#784b2a" />
          <rect x="3" y="5" width="10" height="8" fill="#e5b892" />
          <rect x="4" y="7" width="2" height="2" fill="#fff" />
          <rect x="5" y="7" width="1" height="2" fill="#1e293b" />
          <rect x="10" y="7" width="2" height="2" fill="#fff" />
          <rect x="10" y="7" width="1" height="2" fill="#1e293b" />
          <rect x="6" y="10" width="4" height="1" fill="#9a6443" />
          <rect x="2" y="13" width="12" height="3" fill="#7c3aed" />
        </svg>
      </div>
    );
  }
  return (
    <div
      className="rounded-xl overflow-hidden shrink-0 border border-slate-500/30 opacity-75"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 16 16" className="w-full h-full" shapeRendering="crispEdges">
        <rect width="16" height="16" fill="#1f1b2b" />
        <rect x="2" y="2" width="12" height="11" fill="#94a3b8" />
        <rect x="3" y="1" width="2" height="2" fill="#cbd5e1" />
        <rect x="11" y="1" width="2" height="2" fill="#cbd5e1" />
        <rect x="4" y="6" width="2" height="2" fill="#1e293b" />
        <rect x="10" y="6" width="2" height="2" fill="#1e293b" />
        <rect x="6" y="9" width="4" height="3" fill="#64748b" />
        <rect x="7" y="10" width="2" height="1" fill="#0f172a" />
      </svg>
    </div>
  );
};
