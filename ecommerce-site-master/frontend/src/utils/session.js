export function startInactivityWatcher(logoutCallback) {
  let lastActivity = Date.now();
  const reset = () => { lastActivity = Date.now(); };
  ['click', 'mousemove', 'keydown', 'scroll'].forEach(evt =>
    document.addEventListener(evt, reset)
  );

  const interval = setInterval(() => {
    if (Date.now() - lastActivity > 15 * 60 * 1000) {
      clearInterval(interval);
      logoutCallback();
    }
  }, 60 * 1000);
}
