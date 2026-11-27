// Types text one character at a time. `skip()` finishes it at once, which is what
// a click on the dialog box does.

export function typewriter(el: HTMLElement, text: string, onChar?: (i: number) => void, speed = 32) {
  let i = 0;
  let finish!: () => void;
  const done = new Promise<void>((resolve) => (finish = resolve));

  const complete = () => {
    clearInterval(timer);
    el.textContent = text;
    finish();
  };

  el.textContent = "";
  const timer = window.setInterval(() => {
    el.textContent = text.slice(0, ++i);
    onChar?.(i);
    if (i >= text.length) complete();
  }, speed);

  return {
    done,
    skip: complete,
    get finished() {
      return i >= text.length || el.textContent === text;
    },
  };
}
