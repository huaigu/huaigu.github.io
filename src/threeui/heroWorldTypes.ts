import type * as THREE from 'three';

export interface HeroWorldUpdate {
  time: number;
  dt: number;
  weight: number;
  pulse: number;
  ptrX: number;
  ptrY: number;
  paused: boolean;
}

export interface HeroWorldInstance {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  resize: (width: number, height: number) => void;
  update: (state: HeroWorldUpdate) => void;
  dispose: () => void;
}
