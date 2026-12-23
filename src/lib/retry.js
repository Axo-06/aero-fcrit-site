// Retry helpers for loading states. Only used for reads, never for form posts.

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Runs fn up to `tries` times with a doubling delay (0.5s, 1s, ...). */
export async function retry(fn, { tries = 3, delay = 500 } = {}) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i >= tries) throw err;
      await wait(delay * 2 ** (i - 1));
    }
  }
}
