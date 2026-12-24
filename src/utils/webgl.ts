/**
 * Safely checks whether WebGL rendering is available in the current browser
 * without throwing uncaught exceptions or spamming console errors.
 */
export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const hasWebGL2 =
      !!window.WebGL2RenderingContext &&
      Boolean(canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }));
    if (hasWebGL2) return true;

    const hasWebGL1 =
      !!window.WebGLRenderingContext &&
      Boolean(
        canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
          canvas.getContext('experimental-webgl', { failIfMajorPerformanceCaveat: false })
      );
    return hasWebGL1;
  } catch {
    return false;
  }
}
