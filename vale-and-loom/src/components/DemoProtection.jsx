import { useEffect } from 'react';
import { STORE_CONFIG } from '../config/store.js';

/**
 * Lightweight client-side inspection deterrents for demo previews:
 * blocks right-click context menu and common DevTools / View Source / Save shortcuts.
 * Note: browsers cannot completely prevent inspection; disable before final handoff
 * via src/config/store.js -> demoProtection.enabled = false.
 */
export default function DemoProtection() {
  const enabled = STORE_CONFIG.demoProtection?.enabled ?? false;

  useEffect(() => {
    if (!enabled) return undefined;

    const handleContextMenu = (event) => {
      event.preventDefault();
    };

    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase();
      const ctrlOrMeta = event.ctrlKey || event.metaKey;

      // F12
      if (event.key === 'F12') {
        event.preventDefault();
        return;
      }

      // Ctrl/Cmd + Shift + I/J/C (DevTools / Console / Element picker)
      if (ctrlOrMeta && event.shiftKey && ['i', 'j', 'c'].includes(key)) {
        event.preventDefault();
        return;
      }

      // macOS Cmd + Option + I/J/C/U
      if (event.metaKey && event.altKey && ['i', 'j', 'c', 'u'].includes(key)) {
        event.preventDefault();
        return;
      }

      // Ctrl/Cmd + U (View Source) or Ctrl/Cmd + S (Save Page)
      if (ctrlOrMeta && ['u', 's'].includes(key)) {
        event.preventDefault();
      }
    };

    const handleDragStart = (event) => {
      if (event.target instanceof HTMLImageElement) {
        event.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('dragstart', handleDragStart);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, [enabled]);

  return null;
}
