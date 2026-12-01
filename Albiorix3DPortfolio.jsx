import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';

// Albiorix Technology - 3D Mobile Engineering Portfolio Component (React + Three.js)
export default function Albiorix3DPortfolio() {
  const mountRef = useRef(null);
  const [activeApp, setActiveApp] = useState('daisy');
  const [screenIndex, setScreenIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [copied, setCopied] = useState(false);

  const appData = {
    daisy: {
      title: 'Daisy / Snappoo',
      category: 'Pet Care • Activity Tracking',
      desc: 'Canine routine and wellness tracking application featuring smart notifications, routine analytics, and seamless pet health logging.',
      screens: [
        'assets/daisy-1.webp', 'assets/daisy-2.webp', 'assets/daisy-3.webp', 'assets/daisy-4.webp', 'assets/daisy-5.webp'
      ],
      playStore: 'https://play.google.com/store/apps/details?id=com.app.snappoo',
      appStore: 'https://apps.apple.com/us/app/snappoo-dog-poop-tracker/id1636629949'
    },
    konga: {
      title: 'Konga',
      category: 'E-Commerce • Marketplace',
      desc: 'Enterprise high-volume online marketplace with real-time inventory catalog, secure payment integrations, and multi-state delivery tracking.',
      screens: [
        'assets/konga-1.webp', 'assets/konga-2.webp', 'assets/konga-3.webp', 'assets/konga-4.webp', 'assets/konga-5.webp'
      ],
      playStore: 'https://play.google.com/store/apps/details?id=com.konga.androida&hl=en&gl=US',
      appStore: 'https://apps.apple.com/us/app/konga/id880918394'
    },
    ground: {
      title: 'Ground News',
      category: 'News & Media • Bias Analysis',
      desc: 'Global news comparison platform empowering millions of readers with media bias ratings, source ownership transparency, and multi-perspective feeds.',
      screens: [
        'assets/ground-1.webp', 'assets/ground-2.webp', 'assets/ground-3.webp', 'assets/ground-4.webp', 'assets/ground-5.webp'
      ],
      playStore: 'https://play.google.com/store/apps/details?id=com.checkitt',
      appStore: 'https://apps.apple.com/in/app/ground-news/id1324203419'
    },
    barbri: {
      title: 'BARBRI Study Plan',
      category: 'Legal Education • EdTech',
      desc: 'Comprehensive study schedule and progress tracker for law school graduates preparing for U.S. State Bar examinations with adaptive milestones.',
      screens: [
        'assets/barbri-1.webp', 'assets/barbri-2.webp', 'assets/barbri-3.webp', 'assets/barbri-4.webp', 'assets/barbri-5.webp'
      ],
      playStore: 'https://play.google.com/store/apps/details?id=com.barbri.studyplan&hl=en_IN&gl=US',
      appStore: 'https://apps.apple.com/us/app/barbri/id1594886450'
    }
  };

  const sceneRef = useRef({ scene: null, camera: null, renderer: null, phoneGroup: null, screenTexture: null, sCtx: null, sCanvas: null });

  // Initialize Three.js Scene
  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(0x00f2fe, 2.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x7f00ff, 1.8);
    fillLight.position.set(-6, -4, -4);
    scene.add(fillLight);

    // Phone Model
    const phoneGroup = new THREE.Group();
    scene.add(phoneGroup);

    const phoneW = 2.4, phoneH = 5.0, phoneD = 0.28, cornerR = 0.28;
    const shape = new THREE.Shape();
    const hw = phoneW / 2 - cornerR;
    const hh = phoneH / 2 - cornerR;
    shape.moveTo(-hw, -phoneH/2);
    shape.lineTo(hw, -phoneH/2);
    shape.quadraticCurveTo(phoneW/2, -phoneH/2, phoneW/2, -hh);
    shape.lineTo(phoneW/2, hh);
    shape.quadraticCurveTo(phoneW/2, phoneH/2, hw, phoneH/2);
    shape.lineTo(-hw, phoneH/2);
    shape.quadraticCurveTo(-phoneW/2, phoneH/2, -phoneW/2, hh);
    shape.lineTo(-phoneW/2, -hh);
    shape.quadraticCurveTo(-phoneW/2, -phoneH/2, -hw, -phoneH/2);

    const frameGeo = new THREE.ExtrudeGeometry(shape, { depth: phoneD, bevelEnabled: true, bevelSegments: 5, bevelSize: 0.05, bevelThickness: 0.05 });
    frameGeo.center();
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x161e30, metalness: 0.9, roughness: 0.2 });
    phoneGroup.add(new THREE.Mesh(frameGeo, frameMat));

    // Dynamic Screen Canvas
    const sCanvas = document.createElement('canvas');
    sCanvas.width = 720;
    sCanvas.height = 1440;
    const sCtx = sCanvas.getContext('2d');
    const screenTexture = new THREE.CanvasTexture(sCanvas);

    const screenGeo = new THREE.PlaneGeometry(phoneW - 0.12, phoneH - 0.14);
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTexture });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = phoneD/2 + 0.051;
    phoneGroup.add(screenMesh);

    sceneRef.current = { scene, camera, renderer, phoneGroup, screenTexture, sCtx, sCanvas };

    let animationFrameId;
    let isDragging = false;
    let prevMouseX = 0, prevMouseY = 0;

    const onMouseDown = (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };
    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      phoneGroup.rotation.y += deltaX * 0.008;
      phoneGroup.rotation.x += deltaY * 0.008;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };
    const onMouseUp = () => { isDragging = false; };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (autoRotate && !isDragging) {
        phoneGroup.rotation.y += 0.006;
      }
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [autoRotate]);

  // Update 3D Phone Screen
  useEffect(() => {
    const { sCtx, sCanvas, screenTexture } = sceneRef.current;
    if (!sCtx || !sCanvas) return;

    const currentImgUrl = appData[activeApp].screens[screenIndex];
    const img = new Image();
    img.src = currentImgUrl;
    img.onload = () => {
      sCtx.fillStyle = '#000';
      sCtx.fillRect(0, 0, sCanvas.width, sCanvas.height);
      sCtx.drawImage(img, 0, 0, sCanvas.width, sCanvas.height);

      // Status Bar & Dynamic Island
      sCtx.fillStyle = 'rgba(0,0,0,0.5)';
      sCtx.fillRect(0, 0, sCanvas.width, 70);
      sCtx.fillStyle = '#000';
      sCtx.beginPath();
      sCtx.roundRect(sCanvas.width/2 - 75, 18, 150, 38, 19);
      sCtx.fill();
      screenTexture.needsUpdate = true;
    };
  }, [activeApp, screenIndex]);

  const copyEmail = () => {
    navigator.clipboard.writeText('sheetal.albiorix@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ background: '#060913', color: '#f0f4fc', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      {/* Navigation */}
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 40px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #00f2fe, #7f00ff)', display: 'grid', placeItems: 'center', fontWeight: 900, color: '#060913' }}>A</div>
          <div>
            <h1 style={{ fontSize: 16, fontWeight: 800, margin: 0 }}>ALBIORIX TECHNOLOGY</h1>
            <span style={{ fontSize: 10, color: '#00f2fe', letterSpacing: '0.15em', fontWeight: 700 }}>MOBILE APP ENGINEERING</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <button onClick={() => setSoundEnabled(!soundEnabled)} style={{ padding: '8px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>
            {soundEnabled ? '🔊 Sound ON' : '🔇 Muted'}
          </button>
          <a href="#contact" style={{ padding: '10px 20px', borderRadius: 10, background: 'linear-gradient(135deg, #00f2fe, #4facfe)', color: '#060913', textDecoration: 'none', fontWeight: 800 }}>Discuss Project →</a>
        </div>
      </header>

      {/* Hero & 3D Stage */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, padding: '60px 40px', maxWidth: 1240, margin: '0 auto', alignItems: 'center' }}>
        <div>
          <span style={{ display: 'inline-block', padding: '6px 14px', borderRadius: 100, background: 'rgba(0,242,254,0.1)', color: '#00f2fe', fontSize: 12, fontWeight: 700, marginBottom: 20 }}>
            ● NEXT-GEN 3D MOBILE SHOWCASE
          </span>
          <h2 style={{ fontSize: 52, lineHeight: 1.1, fontWeight: 900, marginBottom: 20 }}>
            Building mobile experiences <br />
            <span style={{ background: 'linear-gradient(135deg, #fff, #00f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              for the way the world moves.
            </span>
          </h2>
          <p style={{ color: '#8c9cb8', fontSize: 17, lineHeight: 1.7, marginBottom: 30 }}>
            Albiorix Technology combines engineering excellence and rigorous delivery practices across Flutter, React Native, Native iOS, and Native Android.
          </p>
          <div style={{ display: 'flex', gap: 16 }}>
            <button onClick={() => setAutoRotate(!autoRotate)} style={{ padding: '12px 24px', borderRadius: 12, background: autoRotate ? '#00f2fe' : 'rgba(255,255,255,0.1)', color: autoRotate ? '#060913' : '#fff', fontWeight: 800, border: 'none', cursor: 'pointer' }}>
              {autoRotate ? '⟳ Auto-Rotate Active' : '▶ Enable Auto-Rotate'}
            </button>
            <button onClick={() => { sceneRef.current.phoneGroup.rotation.set(0, 0, 0); }} style={{ padding: '12px 24px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer' }}>
              Center Phone
            </button>
          </div>
        </div>

        {/* 3D Phone Canvas */}
        <div style={{ position: 'relative', height: 580, background: 'radial-gradient(circle, rgba(16,28,58,0.5), transparent)', borderRadius: 24, border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <div ref={mountRef} style={{ width: '100%', height: '100%', cursor: 'grab' }} />
          
          {/* App Switcher Tabs */}
          <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8, background: 'rgba(6,9,19,0.9)', padding: 6, borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)' }}>
            {Object.keys(appData).map((key) => (
              <button
                key={key}
                onClick={() => { setActiveApp(key); setScreenIndex(0); }}
                style={{
                  padding: '8px 14px',
                  borderRadius: 10,
                  border: 'none',
                  background: activeApp === key ? 'linear-gradient(135deg, #00f2fe, #4facfe)' : 'transparent',
                  color: activeApp === key ? '#060913' : '#8c9cb8',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {appData[key].title}
              </button>
            ))}
          </div>

          {/* Screen Arrows */}
          <div style={{ position: 'absolute', bottom: 75, left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 14 }}>
            <button onClick={() => setScreenIndex((i) => (i - 1 + 5) % 5)} style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', cursor: 'pointer' }}>‹</button>
            <span style={{ fontSize: 11, color: '#8c9cb8' }}>Screen {screenIndex + 1} of 5</span>
            <button onClick={() => setScreenIndex((i) => (i + 1) % 5)} style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', cursor: 'pointer' }}>›</button>
          </div>
        </div>
      </section>

      {/* Selected Work Grid */}
      <section style={{ maxWidth: 1240, margin: '60px auto', padding: '0 40px' }}>
        <h3 style={{ fontSize: 32, fontWeight: 900, marginBottom: 30 }}>Production Case Studies</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 30 }}>
          {Object.keys(appData).map((key) => {
            const item = appData[key];
            return (
              <div key={key} style={{ background: 'rgba(13,20,38,0.7)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: 24 }}>
                <span style={{ color: '#00f2fe', fontSize: 11, fontWeight: 800, textTransform: 'uppercase' }}>{item.category}</span>
                <h4 style={{ fontSize: 24, fontWeight: 800, margin: '8px 0 12px' }}>{item.title}</h4>
                <p style={{ color: '#8c9cb8', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>{item.desc}</p>
                <div style={{ display: 'flex', gap: 12 }}>
                  <a href={item.playStore} target="_blank" rel="noreferrer" style={{ padding: '8px 16px', borderRadius: 8, background: 'rgba(0,242,254,0.15)', color: '#00f2fe', textDecoration: 'none', fontSize: 13, fontWeight: 700 }}>Google Play ↗</a>
                  <a href={item.appStore} target="_blank" rel="noreferrer" style={{ padding: '8px 16px', borderRadius: 8, background: 'rgba(255,255,255,0.05)', color: '#fff', textDecoration: 'none', fontSize: 13, fontWeight: 700 }}>App Store ↗</a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ maxWidth: 1240, margin: '80px auto', padding: '40px', background: 'linear-gradient(135deg, #0e172e, #132247)', borderRadius: 24, border: '1px solid rgba(0,242,254,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: 32, fontWeight: 900, marginBottom: 10 }}>Have a mobile app idea?</h3>
          <p style={{ color: '#c4d3eb', margin: 0 }}>Connect with Albiorix Technology to build your next flagship mobile product.</p>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <button onClick={copyEmail} style={{ padding: '14px 24px', borderRadius: 12, background: 'linear-gradient(135deg, #00f2fe, #4facfe)', color: '#060913', fontWeight: 800, border: 'none', cursor: 'pointer' }}>
            {copied ? '✓ Email Copied!' : 'Copy Email: sheetal.albiorix@gmail.com'}
          </button>
          <a href="https://www.albiorixtech.com/mobile-app-development/" target="_blank" rel="noreferrer" style={{ padding: '14px 24px', borderRadius: 12, background: 'rgba(255,255,255,0.1)', color: '#fff', textDecoration: 'none', fontWeight: 700 }}>
            Visit Official Site ↗
          </a>
        </div>
      </section>
    </div>
  );
}
