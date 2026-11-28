/**
 * Feature detection. Without WebGL 2 the app shows the SVG drawing of each scene.
 */
export function isWebGLAvailable(): boolean {
  try {
    if (!window.WebGL2RenderingContext) return false;
    return document.createElement('canvas').getContext('webgl2') !== null;
  } catch {
    return false;
  }
}
