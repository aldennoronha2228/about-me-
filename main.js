import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

// Setup

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);
camera.position.setX(-3);

renderer.render(scene, camera);

// Ring removed as requested

// Lights

const pointLight = new THREE.PointLight(0xffffff);
pointLight.position.set(5, 5, 5);

const ambientLight = new THREE.AmbientLight(0xffffff);
scene.add(pointLight, ambientLight);

// Helpers

// const lightHelper = new THREE.PointLightHelper(pointLight)
// const gridHelper = new THREE.GridHelper(200, 50);
// scene.add(lightHelper, gridHelper)

// const controls = new OrbitControls(camera, renderer.domElement);

function addStar() {
  // Make stars tiny and realistic, rather than large cartoony spheres
  const geometry = new THREE.SphereGeometry(0.05, 8, 8); // Much smaller
  const material = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const star = new THREE.Mesh(geometry, material);

  const [x, y, z] = Array(3)
    .fill()
    .map(() => THREE.MathUtils.randFloatSpread(200)); // Spread them out further

  star.position.set(x, y, z);
  scene.add(star);
}

// Add way more stars for an actual deep space look
Array(600).fill().forEach(addStar);

// Background

// Using the newly added video element to create an animated space background
const video = document.getElementById('bgVideo');
const spaceTexture = new THREE.VideoTexture(video); 
spaceTexture.colorSpace = THREE.SRGBColorSpace;
scene.background = spaceTexture;

// Avatar

const aldenTexture = new THREE.TextureLoader().load('alden.jpg');

// Materials for a premium 3D portrait card
const sideMaterial = new THREE.MeshStandardMaterial({ 
    color: 0xffffff, 
    metalness: 0.8,
    roughness: 0.2
});
const faceMaterial = new THREE.MeshBasicMaterial({ map: aldenTexture });

const aldenMaterials = [
    sideMaterial, // right
    sideMaterial, // left
    sideMaterial, // top
    sideMaterial, // bottom
    faceMaterial, // front
    faceMaterial  // back
];

const alden = new THREE.Mesh(new THREE.BoxGeometry(3, 4, 0.2), aldenMaterials);

// Add a sleek glowing frame around the portrait
const frameGeometry = new THREE.BoxGeometry(3.15, 4.15, 0.1);
const frameMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff }); // White frame
const frame = new THREE.Mesh(frameGeometry, frameMaterial);
frame.position.z = -0.05; // Position it slightly behind the front face
alden.add(frame);

scene.add(alden);

// Moon

const moonVideoEl = document.getElementById('moonVideo');
const moonVideoTexture = new THREE.VideoTexture(moonVideoEl);
moonVideoTexture.colorSpace = THREE.SRGBColorSpace;

const moon = new THREE.Mesh(
  new THREE.SphereGeometry(3, 32, 32),
  new THREE.MeshStandardMaterial({
    map: moonVideoTexture,
  })
);

scene.add(moon);

moon.position.z = 30;
moon.position.setX(-10);

alden.position.z = -5;
alden.position.x = 2;

// Scroll Animation

function moveCamera() {
  const t = document.body.getBoundingClientRect().top;
  moon.rotation.x += 0.05;
  moon.rotation.y += 0.075;
  moon.rotation.z += 0.05;

  camera.position.z = t * -0.01;
  camera.position.x = t * -0.0002;
  camera.rotation.y = t * -0.0002;
}

document.body.onscroll = moveCamera;
moveCamera();

// Animation Loop

function animate() {
  requestAnimationFrame(animate);

  moon.rotation.x += 0.005;

  // controls.update();

  renderer.render(scene, camera);
}

animate();
