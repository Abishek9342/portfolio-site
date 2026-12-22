import { useState } from 'react';

// The real app in practice mode (games/playroom: vite.demo.config.js), one file, loaded only when asked for (3.5 MB).
export function PlayroomDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="phone">
      {open ? (
        <iframe src="/demo/playroom/index.html" title="Playroom, playable against bots" allow="autoplay; vibrate" />
      ) : (
        <button type="button" onClick={() => setOpen(true)}>
          <img src="/demo/playroom/poster.webp" alt="Playroom home screen with its games" width={750} height={1440} loading="lazy" />
          <span>Play it here</span>
        </button>
      )}
    </div>
  );
}
