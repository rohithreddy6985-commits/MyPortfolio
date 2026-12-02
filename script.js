import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// 1. 3D SCENE SETUP

const canvas = document.querySelector('#three-canvas');

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    45,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    100
);

camera.position.z = 7;

const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(canvas.clientWidth, canvas.clientHeight);

// 2. CREATE 3D OBJECT

const geometry = new THREE.TorusKnotGeometry(1.25, 0.38, 180, 24, 2, 3);

const material = new THREE.MeshStandardMaterial({
    color: 0x9b4dff,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x240044,
    emissiveIntensity: 0.5
});

const knot = new THREE.Mesh(geometry, material);
scene.add(knot);

// Add a glowing wireframe layer

const wireMaterial = new THREE.MeshBasicMaterial({
    color: 0x00d4ff,
    wireframe: true,
    transparent: true,
    opacity: 0.18
});

const wireKnot = new THREE.Mesh(geometry, wireMaterial);
wireKnot.scale.setScalar(1.015);
scene.add(wireKnot);

// 3. LIGHTING

const light1 = new THREE.PointLight(0x9b4dff, 100);
light1.position.set(3, 3, 4);
scene.add(light1);

const light2 = new THREE.PointLight(0x00d4ff, 100);
light2.position.set(-3, -2, 3);
scene.add(light2);

scene.add(new THREE.AmbientLight(0xffffff, 1.5));

// 4. PARTICLE EFFECT

const particleGeometry = new THREE.BufferGeometry();
const particleCount = 1500;

const positions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 12;
}

particleGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0x00d4ff,
    size: 0.018,
    transparent: true,
    opacity: 0.8
});

const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
);

scene.add(particles);

// 5. MOUSE INTERACTION

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

// 6. ANIMATION LOOP

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    knot.rotation.x = elapsed * 0.25 + mouseY * 0.25;
    knot.rotation.y = elapsed * 0.4 + mouseX * 0.25;

    wireKnot.rotation.copy(knot.rotation);

    particles.rotation.y = elapsed * 0.025;
    particles.rotation.x = elapsed * 0.015;

    knot.position.y = Math.sin(elapsed) * 0.12;

    renderer.render(scene, camera);
}

animate();

// 7. RESPONSIVE CANVAS

function resizeScene() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

window.addEventListener('resize', resizeScene);

// 8. TYPING ANIMATION

const words = [
    'Developer',
    'AI/ML Student',
    'Programmer',
    'Creative Thinker'
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

const typingElement = document.getElementById('typing');

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, characterIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// 9. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll('.section');

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});

// 10. LOADER

window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.style.display = 'none';
    }, 2500);
});