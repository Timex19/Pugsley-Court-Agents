"use client"
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Three.js Globe Setup
    if (!canvasRef.current) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    // Create Globe
    const geometry = new THREE.SphereGeometry(5, 32, 32);
    const material = new THREE.MeshBasicMaterial({
      color: 0xc9a96e,
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
    const globe = new THREE.Mesh(geometry, material);
    // Position globe to the right
    globe.position.x = 4;
    scene.add(globe);
    camera.position.z = 12;
    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      globe.rotation.y += 0.002;
      globe.rotation.x += 0.0005;
      renderer.render(scene, camera);
    };
    animate();
    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      // Adjust globe position on mobile
      if (window.innerWidth < 768) {
        globe.position.x = 0;
        globe.position.y = -2;
      } else {
        globe.position.x = 4;
        globe.position.y = 0;
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call
    // GSAP Animation for Content
    if (contentRef.current) {
      const elements = contentRef.current.children;
      gsap.fromTo(
        elements,
        {
          y: 40,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          delay: 0.2
        }
      );
    }
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-navy">
      {/* Three.js Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none" />
      

      {/* Subtle overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent z-0"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl" ref={contentRef}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 mb-6">
            <span className="w-2 h-2 rounded-full bg-gold"></span>
            <span className="text-xs font-semibold tracking-wider text-gold uppercase">
              Nationwide & International Legal Support
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight mb-6 text-ivory">
            Precision Process Serving Across Canada & Beyond
          </h1>

          <p className="text-lg md:text-xl text-ivory/70 mb-10 max-w-2xl font-light leading-relaxed">
            Trusted by law firms, corporations, and legal professionals for
            reliable document service across every Canadian province and key
            international jurisdictions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-gold text-navy font-medium rounded hover:bg-gold/90 transition-colors">
              Request Service
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/locations"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 border border-gold/50 text-gold font-medium rounded hover:bg-gold/10 transition-colors">
              View Service Areas
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 animate-bounce">
        <span className="text-xs tracking-widest uppercase text-ivory/50">
          Scroll
        </span>
        <ChevronDown size={20} className="text-gold" />
      </div>
    </section>);

}