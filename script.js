import * as THREE from 'three';

const canvas = document.querySelector('#scene');
if (canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.setSize(window.innerWidth, window.innerHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 10;

  const group = new THREE.Group();
  scene.add(group);
  const geometry = new THREE.TorusKnotGeometry(2.15, 0.012, 260, 8, 2, 5);
  const material = new THREE.MeshBasicMaterial({ color: 0xb8ff65, transparent: true, opacity: 0.42 });
  const knot = new THREE.Mesh(geometry, material);
  knot.rotation.set(0.7, 0.2, 0.4);
  group.add(knot);

  const ringGeometry = new THREE.TorusGeometry(3.1, 0.006, 8, 220);
  const ring = new THREE.Mesh(ringGeometry, new THREE.MeshBasicMaterial({ color: 0x8ca4b4, transparent: true, opacity: 0.23 }));
  ring.rotation.x = 1.1; ring.rotation.y = 0.4; group.add(ring);

  const count = 700;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i*3] = (Math.random() - 0.5) * 17;
    positions[i*3+1] = (Math.random() - 0.5) * 11;
    positions[i*3+2] = (Math.random() - 0.5) * 8;
  }
  const particlesGeometry = new THREE.BufferGeometry();
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(particlesGeometry, new THREE.PointsMaterial({ color: 0xb8ff65, size: 0.018, transparent: true, opacity: 0.6 }));
  scene.add(particles);

  let pointerX = 0, pointerY = 0;
  window.addEventListener('pointermove', e => {
    pointerX = (e.clientX / window.innerWidth - 0.5) * 0.45;
    pointerY = (e.clientY / window.innerHeight - 0.5) * 0.25;
  }, { passive: true });

  const clock = new THREE.Clock();
  function animate() {
    const t = clock.getElapsedTime();
    knot.rotation.x = 0.7 + t * 0.08;
    knot.rotation.y = 0.2 + t * 0.12;
    ring.rotation.z = t * 0.045;
    group.rotation.y += (pointerX - group.rotation.y) * 0.015;
    group.rotation.x += (-pointerY - group.rotation.x) * 0.015;
    particles.rotation.y = t * 0.012;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const progress = document.querySelector('#scrollProgress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
}, { passive: true });

const menuToggle = document.querySelector('#menuToggle');
const nav = document.querySelector('#nav');
menuToggle?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
document.querySelector('#year').textContent = new Date().getFullYear();
