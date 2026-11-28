/**
 * Flat isometric shading without lights: each vertex takes its colour from the direction it faces.
 */
import { BufferAttribute, Color, type BufferGeometry } from 'three';

export interface FaceColours {
  top: string;
  left: string;
  right: string;
}

/**
 * Writes a vertex colour attribute. Faces pointing along x use `right`, y use `top` and
 * z use `left`. Rounded edges blend between neighbours.
 */
export function paintFaces(geometry: BufferGeometry, colours: FaceColours): void {
  const normals = geometry.getAttribute('normal');
  const top = new Color(colours.top);
  const left = new Color(colours.left);
  const right = new Color(colours.right);
  const values = new Float32Array(normals.count * 3);

  for (let index = 0; index < normals.count; index += 1) {
    const x = normals.getX(index) ** 2;
    const y = normals.getY(index) ** 2;
    const z = normals.getZ(index) ** 2;
    values[index * 3] = right.r * x + top.r * y + left.r * z;
    values[index * 3 + 1] = right.g * x + top.g * y + left.g * z;
    values[index * 3 + 2] = right.b * x + top.b * y + left.b * z;
  }

  geometry.setAttribute('color', new BufferAttribute(values, 3));
}
