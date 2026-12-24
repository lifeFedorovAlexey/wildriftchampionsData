import { type BufferGeometry, Color, MathUtils, Mesh, MeshStandardMaterial, type Object3D, type OrthographicCamera } from "three";

export function mountSpeaker(model: Object3D, camera: OrthographicCamera) {
  const key = model.getObjectByName("Switch")!;
  const cone = model.getObjectByName("Woofer")!;
  const light = model.getObjectByName("Ignition") as Mesh<BufferGeometry, MeshStandardMaterial>;
  const gold = new Color(0xffcc75);
  const blue = new Color(0x50eaff);
  const rest = key.position.z;
  const coneRest = cone.position.z;
  model.rotation.x = .15;
  camera.add(model);

  let power = 0;
  let level = 0;
  return {
    place(button: HTMLElement, canvas: HTMLCanvasElement) {
      const rect = button.getBoundingClientRect();
      const bounds = canvas.getBoundingClientRect();
      const unit = (camera.top - camera.bottom) / bounds.height;
      model.scale.setScalar(rect.height * unit / 1.72);
      model.position.set(
        camera.left + (rect.left - bounds.left + rect.width / 2) * unit,
        camera.top - (rect.top - bounds.top + rect.height / 2) * unit, -3,
      );
    },
    animate(seconds: number, enabled: boolean, bass: number) {
      power = MathUtils.damp(power, enabled ? 1 : 0, 12, seconds);
      level = MathUtils.damp(level, bass, bass > level ? 42 : 10, seconds);
      key.position.z = rest - .026 * power - .044 * Math.sin(power * Math.PI);
      cone.position.z = coneRest + .078 * level;
      cone.scale.setScalar(1 + level * .12);
      light.material.color.copy(gold).lerp(blue, power);
      light.material.emissive.copy(light.material.color);
      light.material.emissiveIntensity = .23 + power * .42 + level * 1.8;
    },
  };
}
