/**
 * The app's one inbox importer, for screens that wait for something to arrive while they are
 * open (the test alert). Asking runs an import on the same queue the foreground import uses.
 */
let runner: (() => Promise<void>) | null = null;

export function setInboxRunner(run: (() => Promise<void>) | null): void {
  runner = run;
}

export function requestInboxImport(): Promise<void> {
  return runner ? runner() : Promise.resolve();
}
