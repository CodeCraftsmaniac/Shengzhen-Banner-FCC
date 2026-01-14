import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import SVGGradientText from "./SVGGradientText";
import heroBg from "@/assets/shenzhen-hero.png";
import fishcakeLogo from "@/assets/fishcake-logo.png";
import aiweb3Logo from "@/assets/aiweb3-logo.png";

const HackathonBanner = () => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (pixelRatio: number, label: string) => {
    if (!bannerRef.current || isDownloading) return;

    setIsDownloading(true);

    const generateImage = async (ratio: number) => {
      // Safety cap: ensure we don't exceed browser canvas limits (standard max is 16,384px)
      // We use 15,000px to be safe and leave room for headers/overhead
      const MAX_HEIGHT = 15000;
      const originalHeight = 1200;
      const safeRatio = Math.min(ratio, MAX_HEIGHT / originalHeight);

      console.log(`Generating with requested ratio: ${ratio}, capped safe ratio: ${safeRatio}`);

      return await toPng(bannerRef.current!, {
        cacheBust: true,
        pixelRatio: safeRatio,
        backgroundColor: '#0a0f0a',
        width: 480,
        height: 1200,
      });
    };

    try {
      let currentRatio = pixelRatio;
      let dataUrl = await generateImage(currentRatio);

      // Smart Validation:
      // Real 8K/16K images are massive (20MB+).
      // Solid black images (failure) are usually small (< 2-3MB), BUT can be larger if noisy.
      // We raise the threshold to 7MB to be sure we catch "mostly black" or corruption.
      const MIN_VALID_SIZE = 7_000_000;

      while (dataUrl.length < MIN_VALID_SIZE && currentRatio > 2) {
        console.warn(`Generated image invalid/too small (${(dataUrl.length / 1024 / 1024).toFixed(2)}MB). Retrying...`);

        // Give the browser a second to breathe/GC
        await new Promise(resolve => setTimeout(resolve, 500));

        currentRatio = currentRatio * 0.70; // Reduce more aggressively
        dataUrl = await generateImage(currentRatio);
      }

      if (dataUrl.length < 1_000_000) {
        throw new Error("Failed to generate a valid image even at lower resolutions.");
      }

      // Try to save to disk via local helper server first
      try {
        const response = await fetch('http://localhost:3333/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            // Explicitly label the filename with the ACTUAL effective resolution
            filename: `hackathon-banner-${label}-SafeMax.png`,
            dataUrl: dataUrl
          })
        });
        if (response.ok) {
          const result = await response.json();
          alert(`Success! Saved with quality ${Math.round(currentRatio * 10) / 10}x to: ${result.path}`);
          return;
        }
      } catch (e) {
        console.warn('Local save server not running', e);
      }

      const link = document.createElement('a');
      link.download = `hackathon-banner-${label}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Download failed:', error);
      alert(`Failed to generate banner. Browser memory limit reached.`);
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePDFDownload = async () => {
    if (!bannerRef.current || isDownloading) return;

    setIsDownloading(true);

    try {
      // Wait for all images in the banner to fully load
      const images = bannerRef.current.querySelectorAll('img');
      const imageLoadPromises = Array.from(images).map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        });
      });
      await Promise.all(imageLoadPromises);

      // Give browser extra time for all rendering
      await new Promise(resolve => setTimeout(resolve, 500));

      console.log('Generating PDF with html2canvas (preserves gradients)...');

      let dataUrl = '';

      try {
        // html2canvas properly supports -webkit-background-clip: text (gradient text)
        const canvas = await html2canvas(bannerRef.current, {
          scale: 8, // 480*8 = 3840px width (~4K), Height ~9600px. High res for print.
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#0a0f0a',
          width: 480,
          height: 1200,
          logging: false,
          foreignObjectRendering: false, // Disable foreign object to avoid CORS
          // Remove external stylesheets that cause CORS errors
          onclone: (clonedDoc) => {
            // Remove Google Fonts stylesheets that cause CORS SecurityError
            const stylesheets = clonedDoc.querySelectorAll('link[href*="fonts.googleapis.com"]');
            stylesheets.forEach(s => s.remove());
            // Also remove any style elements from external sources
            const styles = clonedDoc.querySelectorAll('style');
            styles.forEach(style => {
              try {
                // Test if we can access cssRules - if not, it's external
                if (style.sheet) {
                  const rules = style.sheet.cssRules;
                  void rules; // Just access to trigger error if CORS
                }
              } catch {
                style.remove();
              }
            });
          },
          ignoreElements: (element) => {
            const rect = element.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) {
              const style = window.getComputedStyle(element);
              if (style.backgroundImage && style.backgroundImage !== 'none') {
                return true;
              }
            }
            return false;
          }
        });
        dataUrl = canvas.toDataURL('image/png', 1.0);
        console.log(`html2canvas generated: ${(dataUrl.length / 1024 / 1024).toFixed(2)}MB`);
      } catch (canvasError) {
        console.warn('html2canvas failed, using toPng fallback:', canvasError);

        // Fallback: toPng with gradient-to-solid workaround
        const elementsToFix: Array<{
          el: HTMLElement, styles: {
            background: string;
            webkitBackgroundClip: string;
            backgroundClip: string;
            webkitTextFillColor: string;
            color: string;
          }
        }> = [];

        bannerRef.current.querySelectorAll('*').forEach((el) => {
          const htmlEl = el as HTMLElement;
          const computedStyle = window.getComputedStyle(htmlEl);

          if (computedStyle.webkitBackgroundClip === 'text' ||
            computedStyle.backgroundClip === 'text' ||
            htmlEl.style.webkitBackgroundClip === 'text' ||
            htmlEl.style.backgroundClip === 'text') {

            elementsToFix.push({
              el: htmlEl,
              styles: {
                background: htmlEl.style.background,
                webkitBackgroundClip: htmlEl.style.webkitBackgroundClip,
                backgroundClip: htmlEl.style.backgroundClip,
                webkitTextFillColor: htmlEl.style.webkitTextFillColor,
                color: htmlEl.style.color,
              }
            });

            let fallbackColor = '#FFD700';
            const bgStyle = htmlEl.style.background || computedStyle.background;
            if (bgStyle.includes('#1a2e1a') || bgStyle.includes('#0a1510')) {
              fallbackColor = '#1a2e1a';
            } else if (bgStyle.includes('#a3e635') || bgStyle.includes('#22c55e') || bgStyle.includes('#4ade80')) {
              fallbackColor = '#a3e635';
            } else if (bgStyle.includes('#ec4899')) {
              fallbackColor = '#ec4899';
            }

            htmlEl.style.background = 'none';
            htmlEl.style.webkitBackgroundClip = 'unset';
            htmlEl.style.backgroundClip = 'unset';
            htmlEl.style.webkitTextFillColor = fallbackColor;
            htmlEl.style.color = fallbackColor;
          }
        });

        await new Promise(resolve => setTimeout(resolve, 50));

        try {
          dataUrl = await toPng(bannerRef.current!, {
            cacheBust: true,
            pixelRatio: 6,
            backgroundColor: '#0a0f0a',
            width: 480,
            height: 1200,
          });
          console.log(`toPng fallback: ${(dataUrl.length / 1024 / 1024).toFixed(2)}MB`);
        } finally {
          elementsToFix.forEach(({ el, styles }) => {
            el.style.background = styles.background;
            el.style.webkitBackgroundClip = styles.webkitBackgroundClip;
            el.style.backgroundClip = styles.backgroundClip;
            el.style.webkitTextFillColor = styles.webkitTextFillColor;
            el.style.color = styles.color;
          });
        }
      }

      if (!dataUrl || dataUrl.length < 50000) {
        throw new Error('Failed to generate valid image');
      }

      console.log('Creating PDF document...');

      // Banner dimensions: 80cm x 200cm (width x height)
      const pdfWidthMM = 800;
      const pdfHeightMM = 2000;

      // Create PDF with compression enabled to reduce memory usage
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [pdfWidthMM, pdfHeightMM],
        compress: false, // Disable compression for maximum quality (larger file size)
      });

      // Add the image to fill the entire PDF page
      // Using 'NONE' compression to keep max fidelity
      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidthMM, pdfHeightMM, undefined, 'NONE');

      console.log('PDF created successfully, initiating download...');

      // Generate filename with timestamp
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      const filename = `hackathon-banner-PrintMax-${timestamp}.pdf`;

      // Try to save to disk via local helper server first
      try {
        const pdfBlob = pdf.output('blob');
        const pdfDataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(pdfBlob);
        });

        const response = await fetch('http://localhost:3333/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: filename,
            dataUrl: pdfDataUrl
          })
        });

        if (response.ok) {
          const result = await response.json();
          alert(`PDF saved successfully to: ${result.path}`);
          return;
        }
      } catch (e) {
        console.warn('Local save server not running, using browser download', e);
      }

      // Fallback to browser download
      pdf.save(filename);
      alert(`PDF downloaded: ${filename}\nDimensions: 80cm × 200cm (Print-ready)`);

    } catch (error) {
      console.error('PDF generation failed:', error);
      alert(`Failed to generate PDF. Please try again.`);
    } finally {
      setIsDownloading(false);
    }
  };


  // 80cm x 200cm (approx 31.5" x 78.75")
  // Using 480px base width for preview.

  // DPI to Pixel Calculations:
  // 72 DPI  (Screen) => ~2268px Height   => Ratio ~1.9
  // 150 DPI (Print Standard) => ~11811px Height => Ratio ~9.8
  // 300 DPI (Print Max) => ~23622px Height => Ratio ~19.7 (Capped safely at ~15000px)

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Download Options - Premium Control Panel */}
      <div
        className="flex items-center gap-2 p-2 rounded-2xl border border-white/10 backdrop-blur-md"
        style={{
          background: 'rgba(5, 20, 10, 0.6)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
        }}
      >
        <span className="text-white/50 text-xs font-bold px-2 uppercase tracking-wider">Download:</span>
        {[
          { label: 'Screen', ratio: 2, title: '72 DPI', desc: 'Web' },
          { label: 'Print Standard', ratio: 9.9, title: '150 DPI', desc: '~25MB' },
          { label: 'Print Max', ratio: 20, title: 'Max DPI', desc: '~30MB+' },
        ].map((opt) => (
          <button
            key={opt.label}
            onClick={() => handleDownload(opt.ratio, opt.label)}
            disabled={isDownloading}
            className="px-4 py-2 rounded-xl font-bold text-sm transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center leading-none gap-1"
            style={{
              background: opt.ratio > 10
                ? 'linear-gradient(135deg, rgba(236,72,153,0.15) 0%, rgba(163,230,53,0.15) 100%)'
                : 'linear-gradient(135deg, rgba(163,230,53,0.1) 0%, rgba(34,197,94,0.1) 100%)',
              color: opt.ratio > 10 ? '#fff' : '#a3e635',
              border: opt.ratio > 10 ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(163,230,53,0.2)',
              minWidth: '80px'
            }}
          >
            <span>{opt.label}</span>
            <div className="flex gap-1">
              <span className="text-[9px] opacity-60 font-normal">{opt.title}</span>
              <span className="text-[9px] opacity-40 font-normal">| {opt.desc}</span>
            </div>
          </button>
        ))}
        {/* PDF Export Button - Print Max Quality */}
        <button
          onClick={handlePDFDownload}
          disabled={isDownloading}
          className="px-4 py-2 rounded-xl font-bold text-sm transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center leading-none gap-1"
          style={{
            background: 'linear-gradient(135deg, rgba(255,100,50,0.2) 0%, rgba(255,180,50,0.2) 100%)',
            color: '#FFB432',
            border: '1px solid rgba(255,180,50,0.4)',
            minWidth: '80px',
            boxShadow: '0 0 12px rgba(255,180,50,0.15)'
          }}
        >
          <span className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
            PDF
          </span>
          <div className="flex gap-1">
            <span className="text-[9px] opacity-60 font-normal">Print Max</span>
            <span className="text-[9px] opacity-40 font-normal">| 80×200cm</span>
          </div>
        </button>
      </div>

      <div
        ref={bannerRef}
        className="relative overflow-hidden"
        style={{
          width: '480px',
          height: '1200px',
          fontFamily: "'Inter', -apple-system, sans-serif",
          background: '#0a0f0a'
        }}
      >
        {/* Unified seamless gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background: `
            linear-gradient(180deg, 
              rgba(45,24,16,0.9) 0%, 
              rgba(26,13,24,0.7) 8%, 
              rgba(10,15,10,0.4) 20%, 
              transparent 35%,
              transparent 50%,
              rgba(10,15,10,0.5) 65%,
              rgba(13,26,18,0.8) 80%,
              rgba(20,15,10,0.9) 100%
            )
          `,
          }}
        />

        {/* Smooth color accents - large soft glows */}
        <div
          className="absolute inset-0"
          style={{
            background: `
            radial-gradient(ellipse 80% 40% at 50% 0%, rgba(255,180,50,0.25) 0%, transparent 100%),
            radial-gradient(ellipse 60% 30% at 80% 5%, rgba(236,72,153,0.2) 0%, transparent 100%),
            radial-gradient(ellipse 50% 25% at 20% 10%, rgba(236,72,153,0.15) 0%, transparent 100%),
            radial-gradient(ellipse 100% 50% at 50% 50%, rgba(163,230,53,0.08) 0%, transparent 100%),
            radial-gradient(ellipse 80% 40% at 50% 100%, rgba(255,180,50,0.2) 0%, transparent 100%),
            radial-gradient(ellipse 60% 30% at 20% 95%, rgba(163,230,53,0.15) 0%, transparent 100%)
          `,
          }}
        />

        {/* FLOATING STARS - 4-point sparkle design */}
        {[
          { top: '2%', left: '8%', size: 12, opacity: 0.7, color: '#FFB432' },
          { top: '5%', right: '12%', size: 8, opacity: 0.5, color: '#ec4899' },
          { top: '15%', left: '85%', size: 10, opacity: 0.6, color: '#a3e635' },
          { top: '28%', right: '8%', size: 9, opacity: 0.5, color: '#FFB432' },
          { top: '45%', left: '5%', size: 11, opacity: 0.6, color: '#ec4899' },
          { top: '58%', right: '6%', size: 8, opacity: 0.5, color: '#a3e635' },
          { top: '72%', left: '8%', size: 10, opacity: 0.6, color: '#FFB432' },
          { top: '88%', right: '10%', size: 9, opacity: 0.5, color: '#ec4899' },
          { top: '95%', left: '15%', size: 8, opacity: 0.4, color: '#a3e635' },
        ].map((star, i) => (
          <div
            key={`star-${i}`}
            className="absolute"
            style={{
              top: star.top,
              left: star.left,
              right: star.right,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
          >
            <svg viewBox="0 0 24 24" fill={star.color} style={{ filter: `drop-shadow(0 0 4px ${star.color})` }}>
              <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" />
            </svg>
          </div>
        ))}

        {/* GLOWING ORBS - soft ambient spheres */}
        {[
          { top: '3%', left: '25%', size: 8, color: '#ec4899', opacity: 0.5 },
          { top: '10%', right: '25%', size: 6, color: '#FFB432', opacity: 0.4 },
          { top: '22%', left: '92%', size: 7, color: '#a3e635', opacity: 0.35 },
          { top: '38%', left: '2%', size: 6, color: '#627EEA', opacity: 0.4 },
          { top: '52%', right: '3%', size: 8, color: '#ec4899', opacity: 0.35 },
          { top: '65%', left: '93%', size: 5, color: '#FFB432', opacity: 0.4 },
          { top: '78%', left: '3%', size: 7, color: '#a3e635', opacity: 0.45 },
          { top: '90%', right: '25%', size: 6, color: '#12AAFF', opacity: 0.4 },
        ].map((orb, i) => (
          <div
            key={`orb-${i}`}
            className="absolute rounded-full"
            style={{
              top: orb.top,
              left: orb.left,
              right: orb.right,
              width: orb.size,
              height: orb.size,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              opacity: orb.opacity,
              boxShadow: `0 0 ${orb.size * 2}px ${orb.color}`,
            }}
          />
        ))}

        {/* GEOMETRIC HEXAGONS - subtle tech feel */}
        {[
          { top: '8%', left: '45%', size: 18, color: '#a3e635', opacity: 0.08 },
          { top: '35%', right: '15%', size: 22, color: '#FFB432', opacity: 0.06 },
          { top: '60%', left: '12%', size: 20, color: '#ec4899', opacity: 0.07 },
          { top: '85%', right: '20%', size: 16, color: '#627EEA', opacity: 0.08 },
          { top: '12%', left: '55%', size: 14, color: '#12AAFF', opacity: 0.06 },
          { top: '75%', left: '50%', size: 16, color: '#F3BA2F', opacity: 0.05 },
        ].map((hex, i) => (
          <div
            key={`hex-${i}`}
            className="absolute"
            style={{
              top: hex.top,
              left: hex.left,
              right: hex.right,
              width: hex.size,
              height: hex.size,
              opacity: hex.opacity,
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke={hex.color} strokeWidth="1">
              <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" />
            </svg>
          </div>
        ))}

        {/* FLOATING PARTICLES - tiny dots (reduced for premium silence) */}
        {[
          { top: '1%', left: '40%', size: 3 }, { top: '4%', left: '65%', size: 2 },
          { top: '11%', right: '35%', size: 3 }, { top: '22%', left: '35%', size: 2 },
          { top: '36%', left: '60%', size: 2 }, { top: '50%', right: '55%', size: 3 },
          { top: '64%', right: '35%', size: 2 }, { top: '73%', left: '55%', size: 3 },
          { top: '80%', left: '30%', size: 2 }, { top: '94%', left: '60%', size: 3 },
        ].map((p, i) => (
          <div
            key={`particle-${i}`}
            className="absolute rounded-full"
            style={{
              top: p.top, left: p.left, right: p.right,
              width: p.size, height: p.size,
              background: 'rgba(255,255,255,0.3)',
              boxShadow: '0 0 4px rgba(255,255,255,0.4)',
            }}
          />
        ))}

        {/* LIGHT RAYS - diagonal beams */}
        <div className="absolute" style={{ top: '0%', left: '15%', width: '2px', height: '120px', background: 'linear-gradient(180deg, rgba(255,180,50,0.3) 0%, transparent 100%)', transform: 'rotate(25deg)', opacity: 0.4 }} />
        <div className="absolute" style={{ top: '0%', right: '20%', width: '2px', height: '100px', background: 'linear-gradient(180deg, rgba(236,72,153,0.25) 0%, transparent 100%)', transform: 'rotate(-20deg)', opacity: 0.35 }} />
        <div className="absolute" style={{ top: '0%', left: '50%', width: '1px', height: '80px', background: 'linear-gradient(180deg, rgba(163,230,53,0.2) 0%, transparent 100%)', opacity: 0.3 }} />

        {/* CIRCUIT LINES - tech aesthetic */}
        <div className="absolute" style={{ top: '30%', left: '0', width: '40px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(163,230,53,0.3), rgba(163,230,53,0.1))', opacity: 0.5 }} />
        <div className="absolute" style={{ top: '50%', right: '0', width: '50px', height: '1px', background: 'linear-gradient(270deg, transparent, rgba(236,72,153,0.3), rgba(236,72,153,0.1))', opacity: 0.5 }} />
        <div className="absolute" style={{ top: '70%', left: '0', width: '35px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,180,50,0.3), rgba(255,180,50,0.1))', opacity: 0.5 }} />
        <div className="absolute" style={{ top: '85%', right: '0', width: '45px', height: '1px', background: 'linear-gradient(270deg, transparent, rgba(98,126,234,0.3), rgba(98,126,234,0.1))', opacity: 0.5 }} />

        {/* DIAMOND SHAPES */}
        {[
          { top: '5%', left: '35%', size: 10, color: '#FFB432', opacity: 0.12 },
          { top: '33%', right: '25%', size: 8, color: '#ec4899', opacity: 0.1 },
          { top: '62%', left: '80%', size: 9, color: '#a3e635', opacity: 0.1 },
          { top: '78%', right: '40%', size: 7, color: '#627EEA', opacity: 0.08 },
        ].map((d, i) => (
          <div key={`diamond-${i}`} className="absolute" style={{ top: d.top, left: d.left, right: d.right, width: d.size, height: d.size, opacity: d.opacity, transform: 'rotate(45deg)', border: `1px solid ${d.color}`, boxShadow: `0 0 6px ${d.color}` }} />
        ))}

        {/* PLUS SIGNS */}
        {[
          { top: '9%', right: '40%', color: '#a3e635', opacity: 0.15 },
          { top: '44%', left: '15%', color: '#FFB432', opacity: 0.12 },
          { top: '67%', right: '18%', color: '#ec4899', opacity: 0.1 },
          { top: '91%', left: '40%', color: '#12AAFF', opacity: 0.12 },
        ].map((p, i) => (
          <div key={`plus-${i}`} className="absolute" style={{ top: p.top, left: p.left, right: p.right, opacity: p.opacity, fontSize: '14px', fontWeight: '300', color: p.color, textShadow: `0 0 8px ${p.color}` }}>+</div>
        ))}

        {/* RING OUTLINES */}
        {[
          { top: '3%', left: '50%', size: 12, color: '#ec4899', opacity: 0.1 },
          { top: '46%', left: '8%', size: 10, color: '#a3e635', opacity: 0.08 },
          { top: '59%', right: '12%', size: 14, color: '#FFB432', opacity: 0.1 },
          { top: '93%', right: '50%', size: 10, color: '#627EEA', opacity: 0.08 },
        ].map((r, i) => (
          <div key={`ring-${i}`} className="absolute rounded-full" style={{ top: r.top, left: r.left, right: r.right, width: r.size, height: r.size, border: `1px solid ${r.color}`, opacity: r.opacity, boxShadow: `0 0 4px ${r.color}` }} />
        ))}

        {/* ETHEREUM LOGOS - scattered */}
        <div className="absolute" style={{ top: '6%', right: '6%', opacity: 0.12 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" fill="#8C9FEA" />
          </svg>
        </div>
        <div className="absolute" style={{ top: '32%', left: '88%', opacity: 0.08 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" fill="#8C9FEA" />
          </svg>
        </div>
        <div className="absolute" style={{ top: '48%', right: '4%', opacity: 0.08 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" fill="#8C9FEA" />
          </svg>
        </div>

        {/* BSC LOGOS - scattered */}
        <div className="absolute" style={{ top: '14%', left: '4%', opacity: 0.1 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.624 13.9202l2.7175 2.7154-7.353 7.353-7.353-7.352 2.7175-2.7164 4.6355 4.6595 4.6356-4.6595zm4.6366-4.6366L24 12l-2.7154 2.7164L18.5682 12l2.6924-2.7164zm-9.272.001l2.7163 2.6914-2.7164 2.7174v-.001L9.2721 12l2.7164-2.7154zm-9.2722-.001L5.4088 12l-2.6914 2.6924L0 12l2.7164-2.7164zM11.9885.0115l7.353 7.329-2.7174 2.7154-4.6356-4.6356-4.6355 4.6595-2.7174-2.7154 7.353-7.353z" fill="#F3BA2F" />
          </svg>
        </div>
        <div className="absolute" style={{ top: '38%', right: '88%', opacity: 0.06 }}>
          <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" fill="#F3BA2F" />
            <path d="M18 16L16 14L14 16L16 18L18 16Z" fill="white" />
          </svg>
        </div>
        <div className="absolute" style={{ top: '70%', right: '8%', opacity: 0.08 }}>
          <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
            <path d="M16 4L20.8 9.6L16 11.2V4Z" fill="#F3BA2F" />
            <path d="M22 18H27L22 23V18Z" fill="#F3BA2F" />
            <path d="M10 18H5L10 23V18Z" fill="#F3BA2F" />
            <path d="M16 27.2L20.8 22.4L16 20.8V27.2Z" fill="#F3BA2F" />
            <circle cx="16" cy="16" r="14" fill="#F3BA2F" />
            <path d="M18.5 16L16 13.5L13.5 16L16 18.5L18.5 16ZM11.5 16L9 13.5L6.5 16L9 18.5L11.5 16ZM25.5 16L23 13.5L20.5 16L23 18.5L25.5 16ZM16 9L13.5 11.5L16 14L18.5 11.5L16 9ZM16 23L13.5 20.5L16 18L18.5 20.5L16 23Z" fill="white" />
          </svg>
        </div>

        {/* OPTIMISM LOGOS */}
        <div className="absolute" style={{ top: '25%', right: '5%', opacity: 0.1 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0M9.6094 8.705c.4623 0 .8778.0784 1.2441.2345.3663.15.6532.3773.8633.6835.2101.3002.3164.6598.3164 1.0801 0 .1261-.0149.2864-.045.4785a20.4 20.4 0 0 1-.3241 1.5586c-.2102.8227-.5735 1.4375-1.0899 1.8457-.5164.4023-1.2076.6036-2.0722.6036-.7146 0-1.2996-.1677-1.756-.504q-.6755-.5133-.6757-1.459 0-.198.045-.4863c.078-.4323.1898-.9521.334-1.5586.4082-1.6512 1.4608-2.4765 3.16-2.4765m4.1699.09h2.3965q.9999-.0001 1.6035.414c.4083.2762.6113.6749.6113 1.1973 0 .15-.0186.3066-.0547.4687-.15.6905-.4518 1.201-.9082 1.5313-.4503.3302-1.0689.496-1.8554.496h-1.2168l-.414 1.9727a.26.26 0 0 1-.0997.1621c-.054.042-.11.0625-.17.0625h-1.2245c-.066 0-.1183-.0204-.1543-.0625-.03-.048-.0394-.102-.0274-.1621l1.2442-5.8555a.256.256 0 0 1 .0976-.162c.054-.042.1118-.0626.1719-.0626m-4.2871 1.207c-.3363 0-.6231.0987-.8633.2968-.2341.1982-.4019.5019-.5039.9102-.1081.4023-.2162.8941-.3242 1.4765a1.93 1.93 0 0 0-.0371.379c0 .5524.2888.828.8652.828q.5043.0002.8555-.2968c.2402-.1981.4116-.5019.5136-.9102.1381-.5644.2425-1.0562.3145-1.4765a2.1 2.1 0 0 0 .0371-.3887c0-.5464-.287-.8183-.8574-.8183m5.4492.0449-.3418 1.6113h1.0352c.2521 0 .472-.069.6582-.207.1921-.1381.3169-.3356.377-.5938.018-.102.0273-.1915.0273-.2695 0-.1742-.0503-.3064-.1524-.3965-.102-.096-.2772-.1445-.5234-.1445z" fill="#FF0420" />
          </svg>
        </div>
        <div className="absolute" style={{ top: '88%', left: '45%', opacity: 0.06 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0M9.6094 8.705c.4623 0 .8778.0784 1.2441.2345.3663.15.6532.3773.8633.6835.2101.3002.3164.6598.3164 1.0801 0 .1261-.0149.2864-.045.4785a20.4 20.4 0 0 1-.3241 1.5586c-.2102.8227-.5735 1.4375-1.0899 1.8457-.5164.4023-1.2076.6036-2.0722.6036-.7146 0-1.2996-.1677-1.756-.504q-.6755-.5133-.6757-1.459 0-.198.045-.4863c.078-.4323.1898-.9521.334-1.5586.4082-1.6512 1.4608-2.4765 3.16-2.4765m4.1699.09h2.3965q.9999-.0001 1.6035.414c.4083.2762.6113.6749.6113 1.1973 0 .15-.0186.3066-.0547.4687-.15.6905-.4518 1.201-.9082 1.5313-.4503.3302-1.0689.496-1.8554.496h-1.2168l-.414 1.9727a.26.26 0 0 1-.0997.1621c-.054.042-.11.0625-.17.0625h-1.2245c-.066 0-.1183-.0204-.1543-.0625-.03-.048-.0394-.102-.0274-.1621l1.2442-5.8555a.256.256 0 0 1 .0976-.162c.054-.042.1118-.0626.1719-.0626m-4.2871 1.207c-.3363 0-.6231.0987-.8633.2968-.2341.1982-.4019.5019-.5039.9102-.1081.4023-.2162.8941-.3242 1.4765a1.93 1.93 0 0 0-.0371.379c0 .5524.2888.828.8652.828q.5043.0002.8555-.2968c.2402-.1981.4116-.5019.5136-.9102.1381-.5644.2425-1.0562.3145-1.4765a2.1 2.1 0 0 0 .0371-.3887c0-.5464-.287-.8183-.8574-.8183m5.4492.0449-.3418 1.6113h1.0352c.2521 0 .472-.069.6582-.207.1921-.1381.3169-.3356.377-.5938.018-.102.0273-.1915.0273-.2695 0-.1742-.0503-.3064-.1524-.3965-.102-.096-.2772-.1445-.5234-.1445z" fill="#FF0420" />
          </svg>
        </div>

        {/* BASE LOGOS */}
        <div className="absolute" style={{ top: '40%', left: '4%', opacity: 0.1 }}>
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_1501_3355)">
              <mask id="mask0_1501_3355" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
                <path d="M32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32C24.8366 32 32 24.8366 32 16Z" fill="white" />
              </mask>
              <g mask="url(#mask0_1501_3355)">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M32 16C32 24.8365 24.824 32 15.9721 32C7.57386 32 0.684242 25.5522 0 17.345H21.1853V14.6551H0C0.684242 6.44789 7.57386 0 15.9721 0C24.824 0 32 7.16344 32 16Z" fill="#0052FF" />
              </g>
            </g>
          </svg>
        </div>
        <div className="absolute" style={{ top: '22%', left: '55%', opacity: 0.06 }}>
          <svg width="14" height="14" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_1501_3355)">
              <mask id="mask0_1501_3355" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
                <path d="M32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32C24.8366 32 32 24.8366 32 16Z" fill="white" />
              </mask>
              <g mask="url(#mask0_1501_3355)">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M32 16C32 24.8365 24.824 32 15.9721 32C7.57386 32 0.684242 25.5522 0 17.345H21.1853V14.6551H0C0.684242 6.44789 7.57386 0 15.9721 0C24.824 0 32 7.16344 32 16Z" fill="#0052FF" />
              </g>
            </g>
          </svg>
        </div>

        {/* ARBITRUM LOGOS */}
        <div className="absolute" style={{ top: '55%', right: '5%', opacity: 0.1 }}>
          <svg width="22" height="22" viewBox="0 0 2500 2500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M226,760v980c0,63,33,120,88,152l849,490c54,31,121,31,175,0l849-490c54-31,88-89,88-152V760c0-63-33-120-88-152l-849-490c-54-31-121-31-175,0L314,608c-54,31-87,89-87,152H226z" fill="#213147" />
            <path d="M1435,1440l-121,332c-3,9-3,19,0,29l208,571l241-139l-289-793C1467,1422,1442,1422,1435,1440z" fill="#12AAFF" />
            <path d="M1678,882c-7-18-32-18-39,0l-121,332c-3,9-3,19,0,29l341,935l241-139L1678,883V882z" fill="#12AAFF" />
            <path d="M1250,155c6,0,12,2,17,5l918,530c11,6,17,18,17,30v1060c0,12-7,24-17,30l-918,530c-5,3-11,5-17,5s-12-2-17-5l-918-530c-11-6-17-18-17-30V719c0-12,7-24,17-30l918-530c5-3,11-5,17-5l0,0V155z M1250,0c-33,0-65,8-95,25L237,555c-59,34-95,96-95,164v1060c0,68,36,130,95,164l918,530c29,17,62,25,95,25s65-8,95-25l918-530c59-34,95-96,95-164V719 c0-68-36-130-95-164L1344,25c-29-17-62-25-95-25l0,0H1250z" fill="#9DCCED" />
            <polygon points="642,2179 727,1947 897,2088 738,2234" fill="#213147" />
            <path d="M1172,644H939c-17,0-33,11-39,27L401,2039l241,139l550-1507c5-14-5-28-19-28L1172,644z" fill="#FFFFFF" />
            <path d="M1580,644h-233c-17,0-33,11-39,27L738,2233l241,139l620-1701c5-14-5-28-19-28V644z" fill="#FFFFFF" />
          </svg>
        </div>
        <div className="absolute" style={{ top: '12%', left: '75%', opacity: 0.06 }}>
          <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" fill="#213147" />
            <path d="M16 8L20 16H12L16 8Z" fill="#12AAFF" />
          </svg>
        </div>
        <div className="absolute" style={{ top: '82%', left: '5%', opacity: 0.08 }}>
          <svg width="18" height="18" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_1351_178)">
              <path d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" fill="#213147" />
              <path d="M24.0516 18.918L19.8649 12.4966L18.2969 15.0132L22.3452 21.6942L24.1198 20.841L24.0516 18.918Z" fill="#12AAFF" />
              <path d="M22.0116 22.4215L17.8248 16L16.0234 18.8729L19.3839 24.2527L21.5326 23.3803L22.0116 22.4215Z" fill="#12AAFF" />
              <path fill-rule="evenodd" clip-rule="evenodd" d="M8.17569 11.494L16.0015 6.98539L23.8273 11.494V20.5058L16.0015 25.0144L10.2566 21.7046L9.49122 22.9541L15.7865 26.5809C15.9195 26.6576 16.0834 26.6576 16.2165 26.5809L25.0763 21.4766C25.2098 21.3997 25.2921 21.2574 25.2921 21.1034V10.8964C25.2921 10.7424 25.2098 10.6 25.0763 10.5231L16.2165 5.41884C16.0834 5.34216 15.9195 5.34216 15.7865 5.41884L6.92669 10.5231C6.7932 10.6 6.71094 10.7424 6.71094 10.8964V21.1034C6.71094 21.2574 6.7932 21.3997 6.92669 21.4766L8.69757 22.4969L9.48646 21.2609L8.17569 20.5058V11.494Z" fill="#12AAFF" />
              <path d="M19.4032 11.5938L16.3802 11.6368L9.48828 22.9593L11.9198 24.3671L19.4032 11.5938Z" fill="white" />
              <path d="M11.898 12.6265C12.5884 11.4972 14.5651 11.5019 15.4673 11.6454L8.6947 22.4957C8.46471 22.3633 7.89434 22.0353 7.45276 21.7821C6.86927 21.4477 6.77289 21.4388 6.71094 21.1292V20.5286C8.15235 18.3651 11.2078 13.7557 11.898 12.6265Z" fill="white" />
            </g>
          </svg>
        </div>

        {/* AI-CHAIN LOGOS */}
        <div className="absolute" style={{ top: '68%', left: '6%', opacity: 0.1 }}>
          <img src={aiweb3Logo} alt="" style={{ width: 20, height: 20, filter: 'brightness(1.2)' }} />
        </div>
        <div className="absolute" style={{ top: '52%', left: '65%', opacity: 0.05 }}>
          <img src={aiweb3Logo} alt="" style={{ width: 12, height: 12, filter: 'brightness(1.1)' }} />
        </div>

        {/* FCC LOGOS - Fishcake scattered */}
        <div className="absolute" style={{ top: '18%', left: '6%', opacity: 0.12 }}>
          <img src={fishcakeLogo} alt="" style={{ width: 26, height: 26, filter: 'brightness(1.2)' }} />
        </div>
        <div className="absolute" style={{ top: '35%', right: '70%', opacity: 0.06 }}>
          <img src={fishcakeLogo} alt="" style={{ width: 16, height: 16, filter: 'brightness(1.1)' }} />
        </div>
        <div className="absolute" style={{ top: '62%', left: '85%', opacity: 0.08 }}>
          <img src={fishcakeLogo} alt="" style={{ width: 18, height: 18, filter: 'brightness(1.15)' }} />
        </div>
        <div className="absolute" style={{ top: '75%', right: '6%', opacity: 0.1 }}>
          <img src={fishcakeLogo} alt="" style={{ width: 22, height: 22, filter: 'brightness(1.2)' }} />
        </div>
        <div className="absolute" style={{ top: '92%', left: '88%', opacity: 0.08 }}>
          <img src={fishcakeLogo} alt="" style={{ width: 18, height: 18, filter: 'brightness(1.1)' }} />
        </div>

        {/* CITYSCAPE BACKGROUND - seamlessly blended */}
        <div
          className="absolute left-0 right-0"
          style={{
            top: '220px',
            height: '380px',
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 65%',
            opacity: 0.75,
            maskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 70%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 70%, transparent 100%)'
          }}
        />

        {/* LOWER SECTION PREMIUM BACKGROUND - below QR code */}
        <div
          className="absolute left-0 right-0 bottom-0"
          style={{
            height: '700px',
            background: `
              radial-gradient(ellipse 100% 50% at 50% 100%, rgba(163,230,53,0.08) 0%, transparent 50%),
              radial-gradient(ellipse 80% 40% at 20% 90%, rgba(255,180,50,0.06) 0%, transparent 40%),
              radial-gradient(ellipse 80% 40% at 80% 95%, rgba(236,72,153,0.06) 0%, transparent 40%),
              radial-gradient(ellipse 60% 30% at 10% 70%, rgba(98,126,234,0.05) 0%, transparent 30%),
              radial-gradient(ellipse 60% 30% at 90% 75%, rgba(18,170,255,0.05) 0%, transparent 30%)
            `,
            zIndex: 1
          }}
        />

        {/* VISUAL MOMENTUM - High Contrast Funnel & DOWNWARD ARROWS */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 30%, transparent 60%, rgba(0,0,0,0.8) 100%),
              repeating-linear-gradient(45deg, transparent 0, transparent 10px, rgba(163,230,53,0.03) 10px, rgba(163,230,53,0.03) 20px)
            `,
            zIndex: 1
          }}
        >
          {/* REPEATING CHEVRONS to pull eye down */}
          <div className="absolute inset-0 flex flex-col items-center justify-center opacity-10 gap-24">
            <svg width="40" height="20" viewBox="0 0 40 20" fill="none"><path d="M2 2L20 18L38 2" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <svg width="40" height="20" viewBox="0 0 40 20" fill="none"><path d="M2 2L20 18L38 2" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <svg width="40" height="20" viewBox="0 0 40 20" fill="none"><path d="M2 2L20 18L38 2" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <svg width="40" height="20" viewBox="0 0 40 20" fill="none"><path d="M2 2L20 18L38 2" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>



        {/* GRID PATTERN - subtle tech grid */}
        <div
          className="absolute left-0 right-0 bottom-0"
          style={{
            height: '600px',
            backgroundImage: `
              linear-gradient(rgba(163,230,53,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(163,230,53,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            maskImage: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.5) 70%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.5) 70%, transparent 100%)',
            zIndex: 1
          }}
        />

        {/* ADDITIONAL LOWER GLOWING ORBS */}
        {[
          { bottom: '45%', left: '8%', size: 60, color: 'rgba(163,230,53,0.08)' },
          { bottom: '35%', right: '5%', size: 50, color: 'rgba(236,72,153,0.07)' },
          { bottom: '20%', left: '70%', size: 45, color: 'rgba(255,180,50,0.06)' },
          { bottom: '10%', left: '15%', size: 55, color: 'rgba(98,126,234,0.06)' },
          { bottom: '5%', right: '30%', size: 40, color: 'rgba(18,170,255,0.05)' },
        ].map((orb, i) => (
          <div
            key={`lower-orb-${i}`}
            className="absolute rounded-full"
            style={{
              bottom: orb.bottom,
              left: orb.left,
              right: orb.right,
              width: orb.size,
              height: orb.size,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              filter: 'blur(20px)',
              zIndex: 1
            }}
          />
        ))}

        {/* LOWER SECTION CHAIN LOGOS - beneath tracks */}
        <div className="absolute" style={{ bottom: '40%', left: '3%', opacity: 0.1, zIndex: 2 }}>
          <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
            <path d="M16 4L24 17L16 21.3V4Z" fill="#8C9FEA" />
            <path d="M16 4L8 17L16 21.3V4Z" fill="#627EEA" />
          </svg>
        </div>
        <div className="absolute" style={{ bottom: '30%', right: '4%', opacity: 0.08, zIndex: 2 }}>
          <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" fill="#F3BA2F" />
            <path d="M18 16L16 14L14 16L16 18L18 16Z" fill="white" />
          </svg>
        </div>
        <div className="absolute" style={{ bottom: '25%', left: '88%', opacity: 0.1, zIndex: 2 }}>
          <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
            <rect x="4" y="4" width="24" height="24" rx="6" fill="#FF0420" />
            <circle cx="16" cy="16" r="4" fill="white" />
          </svg>
        </div>
        <div className="absolute" style={{ bottom: '18%', left: '5%', opacity: 0.08, zIndex: 2 }}>
          <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="12" fill="#0052FF" />
            <circle cx="16" cy="16" r="4" fill="white" />
          </svg>
        </div>
        <div className="absolute" style={{ bottom: '12%', right: '8%', opacity: 0.1, zIndex: 2 }}>
          <svg width="18" height="18" viewBox="0 0 2500 2500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M226,760v980c0,63,33,120,88,152l849,490c54,31,121,31,175,0l849-490c54-31,88-89,88-152V760c0-63-33-120-88-152l-849-490c-54-31-121-31-175,0L314,608c-54,31-87,89-87,152H226z" fill="#213147" />
            <path d="M1435,1440l-121,332c-3,9-3,19,0,29l208,571l241-139l-289-793C1467,1422,1442,1422,1435,1440z" fill="#12AAFF" />
            <path d="M1678,882c-7-18-32-18-39,0l-121,332c-3,9-3,19,0,29l341,935l241-139L1678,883V882z" fill="#12AAFF" />
            <path d="M1250,155c6,0,12,2,17,5l918,530c11,6,17,18,17,30v1060c0,12-7,24-17,30l-918,530c-5,3-11,5-17,5s-12-2-17-5l-918-530c-11-6-17-18-17-30V719c0-12,7-24,17-30l918-530c5-3,11-5,17-5l0,0V155z M1250,0c-33,0-65,8-95,25L237,555c-59,34-95,96-95,164v1060c0,68,36,130,95,164l918,530c29,17,62,25,95,25s65-8,95-25l918-530c59-34,95-96,95-164V719 c0-68-36-130-95-164L1344,25c-29-17-62-25-95-25l0,0H1250z" fill="#9DCCED" />
            <polygon points="642,2179 727,1947 897,2088 738,2234" fill="#213147" />
            <path d="M1172,644H939c-17,0-33,11-39,27L401,2039l241,139l550-1507c5-14-5-28-19-28L1172,644z" fill="#FFFFFF" />
            <path d="M1580,644h-233c-17,0-33,11-39,27L738,2233l241,139l620-1701c5-14-5-28-19-28V644z" fill="#FFFFFF" />
          </svg>
        </div>
        <div className="absolute" style={{ bottom: '8%', left: '45%', opacity: 0.08, zIndex: 2 }}>
          <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" fill="#1a2e1a" />
            <path d="M11 11H14V15H18V11H21V21H18V17H14V21H11V11Z" fill="#a3e635" />
          </svg>
        </div>

        {/* QUIET ZONE - Mid-section darkening to reduce glow fatigue */}
        <div className="absolute left-0 right-0 h-40" style={{ top: '44%', background: 'linear-gradient(to bottom, transparent 0%, rgba(5,10,7,0.6) 30%, rgba(5,10,7,0.6) 70%, transparent 100%)', zIndex: 1, pointerEvents: 'none', mixBlendMode: 'multiply' }} />

        <div className="absolute" style={{ bottom: '5%', left: '15%', opacity: 0.1, zIndex: 2 }}>
          <img src={fishcakeLogo} alt="" style={{ width: 20, height: 20, filter: 'brightness(1.2)' }} />
        </div>
        <div className="absolute" style={{ bottom: '3%', right: '20%', opacity: 0.08, zIndex: 2 }}>
          <img src={fishcakeLogo} alt="" style={{ width: 16, height: 16, filter: 'brightness(1.1)' }} />
        </div>

        {/* LOWER SPARKLES */}
        {[
          { bottom: '42%', left: '15%', size: 8, color: '#a3e635' },
          { bottom: '35%', right: '15%', size: 10, color: '#FFB432' },
          { bottom: '22%', left: '80%', size: 7, color: '#ec4899' },
          { bottom: '15%', left: '25%', size: 9, color: '#627EEA' },
          { bottom: '8%', right: '35%', size: 8, color: '#12AAFF' },
        ].map((s, i) => (
          <div key={`lower-spark-${i}`} className="absolute" style={{ bottom: s.bottom, left: s.left, right: s.right, width: s.size, height: s.size, opacity: 0.5, zIndex: 2 }}>
            <svg viewBox="0 0 24 24" fill={s.color} style={{ filter: `drop-shadow(0 0 4px ${s.color})` }}>
              <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" />
            </svg>
          </div>
        ))}

        {/* LOWER RING OUTLINES */}
        {[
          { bottom: '38%', left: '50%', size: 14, color: '#a3e635' },
          { bottom: '28%', right: '25%', size: 12, color: '#ec4899' },
          { bottom: '15%', left: '60%', size: 10, color: '#FFB432' },
        ].map((r, i) => (
          <div key={`lower-ring-${i}`} className="absolute rounded-full" style={{ bottom: r.bottom, left: r.left, right: r.right, width: r.size, height: r.size, border: `1px solid ${r.color}`, opacity: 0.15, boxShadow: `0 0 6px ${r.color}`, zIndex: 2 }} />
        ))}

        {/* DIAGONAL ACCENT LINES - bottom section */}
        <div className="absolute" style={{ bottom: '35%', left: '0', width: '60px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(163,230,53,0.4), rgba(163,230,53,0.1))', opacity: 0.6, zIndex: 2 }} />
        <div className="absolute" style={{ bottom: '25%', right: '0', width: '50px', height: '1px', background: 'linear-gradient(270deg, transparent, rgba(236,72,153,0.4), rgba(236,72,153,0.1))', opacity: 0.6, zIndex: 2 }} />
        <div className="absolute" style={{ bottom: '15%', left: '0', width: '45px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,180,50,0.4), rgba(255,180,50,0.1))', opacity: 0.6, zIndex: 2 }} />
        <div className="absolute" style={{ bottom: '6%', right: '0', width: '55px', height: '1px', background: 'linear-gradient(270deg, transparent, rgba(98,126,234,0.4), rgba(98,126,234,0.1))', opacity: 0.6, zIndex: 2 }} />

        {/* CONTENT */}
        <div className="relative z-10 h-full flex flex-col text-white p-8">

          {/* HEADER - Premium glassmorphism container */}
          {/* HEADER - Premium glassmorphism container */}
          <div
            className="flex items-center justify-center gap-4 mb-4 py-3 px-4 rounded-2xl mx-auto"
            style={{
              background: 'linear-gradient(135deg, rgba(255,180,50,0.12) 0%, rgba(163,230,53,0.08) 50%, rgba(236,72,153,0.06) 100%)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
            }}
          >
            <div className="flex-1 flex items-center justify-end pr-2">
              <div className="relative flex items-center gap-2">
                {/* Glow ring behind logo */}
                <div className="absolute -inset-1 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,215,0,0.35) 0%, transparent 70%)', filter: 'blur(8px)' }} />
                <img src={fishcakeLogo} alt="Fishcake" className="w-9 h-9 relative z-10" style={{ filter: 'drop-shadow(0 0 12px rgba(255,180,50,0.4))' }} />
                <SVGGradientText
                  text="Fishcake"
                  gradientId="header-fishcake-grad"
                  colors={['#FFD700', '#FFC107', '#FFA500']}
                  fontSize={24}
                  fontWeight={900}
                  direction="diagonal"
                  textAnchor="start"
                  className="relative z-10 w-[110px]"
                />
              </div>
            </div>
            <div className="flex items-center justify-center" style={{ width: '30px' }}>
              <span
                style={{
                  fontSize: '28px',
                  fontWeight: '300',
                  color: '#ec4899',
                  lineHeight: '1',
                  display: 'block',
                  textShadow: '0 0 15px rgba(236,72,153,0.7)'
                }}
              >×</span>
            </div>
            <div className="flex-1 flex items-center justify-start pl-2">
              <div className="relative flex items-center gap-2">
                {/* Glow ring behind logo */}
                <div className="absolute -inset-1 rounded-full" style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.3) 0%, transparent 70%)', filter: 'blur(8px)' }} />
                <img src={aiweb3Logo} alt="AIWEB3" className="h-7 relative z-10" style={{ filter: 'drop-shadow(0 0 12px rgba(163,230,53,0.4))' }} />
                <SVGGradientText
                  text="AI-Chain"
                  gradientId="header-aichain-grad-final"
                  colors={['#4ade80', '#22c55e', '#16a34a']}
                  fontSize={24}
                  fontWeight={900}
                  direction="diagonal"
                  textAnchor="start"
                  className="relative z-10 w-[110px]"
                />
              </div>
            </div>
          </div>

          {/* TITLE SECTION - Enhanced with premium styling */}
          <div
            className="text-center mb-1 py-1 px-4 rounded-xl"
            style={{
              width: '95%',
              margin: '0 auto',
              background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 100%)',
              backdropFilter: 'blur(4px)'
            }}
          >

            <h1 className="text-center mb-1" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              <SVGGradientText
                text="Fishcake"
                gradientId="fishcake-title-grad"
                colors={['#FFD700', '#FFB432', '#f59e0b']}
                fontSize={26}
                fontWeight={800}
                direction="diagonal"
                textShadow="0 2px 8px rgba(0,0,0,0.45)"
              />
            </h1>

            <div className="text-center">
              <SVGGradientText
                text="Make Token Values Real!"
                gradientId="tagline-grad"
                colors={['#4ade80', '#22c55e', '#15803d']}
                fontSize={18}
                fontWeight={700}
                direction="horizontal"
                textShadow="0 2px 8px rgba(0,0,0,0.45), 0 0 16px rgba(34,197,94,0.25)"
              />
            </div>
          </div>

          <div
            className="text-center mb-4 pb-2 pt-1 relative z-20"
            style={{
              width: '100%',
              margin: '0 auto'
            }}
          >
            <h2
              className="text-center"
              style={{
                fontFamily: "'Exo 2', 'Orbitron', sans-serif",
              }}
            >
              <SVGGradientText
                text="SHENGZHEN"
                gradientId="main-title-grad-1"
                colors={['#E6FF8A', '#4ADE80', '#166534']}
                stops={['0%', '45%', '100%']}
                fontSize={48}
                fontWeight={900}
                letterSpacing={-2}
                direction="vertical"
                textShadow="0 2px 8px rgba(0,0,0,0.45), 0 0 12px rgba(34,197,94,0.35)"
              />
              <SVGGradientText
                text="HACKATHON 2025"
                gradientId="main-title-grad-2"
                colors={['#E6FF8A', '#4ADE80', '#166534']}
                stops={['0%', '45%', '100%']}
                fontSize={48}
                fontWeight={900}
                letterSpacing={-2}
                direction="vertical"
                textShadow="0 2px 8px rgba(0,0,0,0.45), 0 0 12px rgba(34,197,94,0.35)"
              />
            </h2>
            <div
              className="mt-2 py-2 px-5 rounded-full inline-block backdrop-blur-sm"
              style={{
                background: 'rgba(5, 20, 10, 0.6)',
                border: '1px solid rgba(163,230,53,0.3)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
              }}
            >
              <h3
                className="text-sm font-black tracking-[0.2em] uppercase"
                style={{
                  fontFamily: "'Exo 2', sans-serif",
                  color: '#ffffff',
                  textShadow: '0 2px 4px rgba(0,0,0,0.6)',
                }}
              >Hack the real-world solution</h3>
            </div>
          </div>

          {/* ON-SITE CHECK-IN BONUS - PREMIUM UPGRADE */}
          <div
            className="rounded-3xl pt-6 pb-6 px-6 flex items-center justify-between mb-4 relative overflow-hidden"
            style={{
              background: 'linear-gradient(125deg, #FFC837 0%, #FF8008 40%, #a3e635 100%)',
              boxShadow: '0 30px 60px -15px rgba(255,180,50,0.5), inset 0 0 0 2px rgba(255,255,255,0.5), 0 15px 40px rgba(0,0,0,0.4)',
              border: '1.5px solid rgba(255,255,255,0.8)',
              borderRadius: '24px',
              minHeight: '130px',
              transform: 'scale(1.02)'
            }}
          >
            {/* ATTENTION BRACKETS - Inevitable CTA framing */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl z-20" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl z-20" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl z-20" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl z-20" />
            {/* Shimmer overlay - Dynamic sheen */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.2) 40%, transparent 60%)', mixBlendMode: 'overlay' }} />

            {/* Decorative geometrical accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl" style={{ transform: 'translate(30%, -30%)' }} />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-300 opacity-20 rounded-full blur-xl" style={{ transform: 'translate(-30%, 30%)' }} />

            {/* Decorative sparkles */}
            <div className="absolute" style={{ top: '12%', right: '35%', width: 10, height: 10 }}>
              <svg viewBox="0 0 24 24" fill="#fff" style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.9))' }}>
                <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" />
              </svg>
            </div>

            <div className="relative z-20 flex-1 min-w-0 pr-2 pl-2">
              {/* Title with Fishcake Logo */}
              <div className="flex items-center gap-2 mb-1">
                <img src={fishcakeLogo} alt="FCC" style={{ width: 22, height: 22 }} className="shrink-0" />
                <span className="font-extrabold text-[17px] tracking-tight leading-tight" style={{ color: '#2b1c05', textShadow: '0 1px 0 rgba(255,255,255,0.3)', fontFamily: "'Exo 2', sans-serif" }}>On-Site Check-In Bonus</span>
              </div>

              {/* Get 30 FCC - Massive Impact */}
              <div className="flex flex-col items-start mb-2 mt-2">
                <SVGGradientText
                  text="30 FCC"
                  gradientId="fcc-bonus-grad"
                  colors={['#1a2e1a', '#0a1510']}
                  fontSize={38}
                  fontWeight={900}
                  direction="vertical"
                  textAnchor="start"
                />
              </div>

              {/* Limited badge with pill design */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold shadow-sm" style={{ background: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.4)', color: '#3f2e0e' }}>
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span>Limited to first 200 attendees</span>
              </div>
            </div>

            {/* Premium QR Code Container */}
            <div
              className="relative flex-shrink-0"
              style={{
                width: 110,
                height: 110,
                background: 'white',
                borderRadius: '16px',
                padding: '10px',
                boxShadow: '0 0 25px rgba(255,255,255,0.6), 0 10px 30px rgba(0,0,0,0.4), inset 0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              {/* Inner glow ring */}
              <div className="absolute inset-2 rounded-xl" style={{ boxShadow: 'inset 0 0 8px rgba(163,230,53,0.3)' }} />

              <svg viewBox="0 0 29 29" shapeRendering="crispEdges" className="w-full h-full relative z-10">
                <defs>
                  <linearGradient id="qrPremiumGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0a1510" />
                    <stop offset="50%" stopColor="#1a2e20" />
                    <stop offset="100%" stopColor="#052e16" />
                  </linearGradient>
                  <filter id="qrGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="0.5" floodColor="rgba(0,0,0,0.1)" />
                  </filter>
                </defs>
                <path fill="#ffffff" d="M0 0h29v29H0z" />
                <path stroke="url(#qrPremiumGrad)" filter="url(#qrGlow)" d="M0 0.5h7m1 0h1m2 0h2m2 0h1m2 0h1m3 0h7M0 1.5h1m5 0h1m3 0h1m2 0h1m5 0h2m1 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m2 0h1m4 0h2m1 0h4m1 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h1m2 0h1m3 0h2m1 0h1m1 0h1m1 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h3m2 0h1m1 0h4m3 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h1m1 0h5m1 0h2m1 0h1m2 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h1m3 0h1m2 0h3m2 0h1M0 8.5h1m3 0h1m1 0h4m1 0h1m1 0h3m1 0h1m1 0h7m2 0h1M0 9.5h2m1 0h1m6 0h2m1 0h1m2 0h1m5 0h7M2 10.5h1m1 0h3m5 0h1m2 0h1m1 0h2m1 0h4m4 0h1M0 11.5h1m2 0h2m6 0h2m1 0h4m1 0h2m2 0h3m1 0h2M0 12.5h3m1 0h4m1 0h1m1 0h3m1 0h4m1 0h2m5 0h1M1 13.5h1m2 0h2m1 0h1m1 0h1m2 0h2m1 0h3m2 0h1m1 0h7M0 14.5h5m1 0h5m1 0h1m2 0h2m1 0h1m1 0h3m1 0h3m1 0h1M0 15.5h2m1 0h1m3 0h4m1 0h1m2 0h1m1 0h4m1 0h2m3 0h2M0 16.5h1m2 0h2m1 0h1m2 0h1m3 0h2m1 0h2m2 0h2m1 0h1m3 0h1M0 17.5h1m1 0h2m3 0h1m2 0h2m1 0h4m1 0h1m3 0h4m1 0h2M5 18.5h2m1 0h4m3 0h1m1 0h1m2 0h2m4 0h1m1 0h1M2 19.5h1m2 0h1m1 0h1m1 0h2m1 0h1m2 0h4m4 0h2m2 0h2M0 20.5h5m1 0h1m2 0h1m3 0h3m1 0h1m2 0h6m2 0h1M8 21.5h1m2 0h1m2 0h3m1 0h3m3 0h1m3 0h1M0 22.5h7m1 0h3m2 0h4m2 0h2m1 0h1m1 0h3m1 0h1M0 23.5h1m5 0h1m4 0h1m1 0h1m3 0h4m3 0h1m3 0h1M0 24.5h1m1 0h3m1 0h1m1 0h3m1 0h2m2 0h2m1 0h7m1 0h1M0 25.5h1m1 0h3m1 0h1m3 0h7m2 0h1m1 0h1m6 0h1M0 26.5h1m1 0h3m1 0h1m2 0h1m1 0h2m2 0h1m1 0h5m3 0h4M0 27.5h1m5 0h1m5 0h1m2 0h3m2 0h1m1 0h4m1 0h2M0 28.5h7m1 0h1m1 0h1m2 0h3m1 0h1m1 0h3m1 0h3m1 0h1" />
              </svg>


            </div>
          </div>

          {/* SPACER FOR CITYSCAPE */}
          <div style={{ height: '8px' }} />

          {/* TRACK 1 - Multi-Chain */}
          <div
            className="mb-3 p-4 rounded-2xl backdrop-blur-sm"
            style={{
              background: 'rgba(10,21,16,0.85)',
              border: '1px solid rgba(163,230,53,0.15)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg, #84cc16 0%, #22c55e 50%, #059669 100%)',
                  boxShadow: '0 0 30px rgba(163,230,53,0.4), 0 4px 15px rgba(34,197,94,0.25), inset 0 1px 2px rgba(255,255,255,0.3)'
                }}
              >
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)' }} />
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}>
                  <defs>
                    <linearGradient id="chainGrad1" x1="0" y1="0" x2="24" y2="24">
                      <stop offset="0%" stopColor="#0a1510" />
                      <stop offset="100%" stopColor="#1a2e20" />
                    </linearGradient>
                  </defs>
                  <path d="M9 15l-2 2a3.5 3.5 0 0 0 5 5l2-2" stroke="url(#chainGrad1)" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M15 9l2-2a3.5 3.5 0 0 0-5-5l-2 2" stroke="url(#chainGrad1)" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M8 16l8-8" stroke="url(#chainGrad1)" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="7" cy="17" r="1.5" fill="#fff" opacity="0.6" />
                  <circle cx="17" cy="7" r="1.5" fill="#fff" opacity="0.6" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-black text-xl leading-tight" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>Multi-Chain EventFi</h4>
                <p className="text-lg font-bold" style={{ color: '#a3e635', textShadow: '0 0 20px rgba(163,230,53,0.5)' }}>Innovation Track</p>
              </div>
            </div>
            <ul className="space-y-1.5 mb-4 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB432" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                  <line x1="6" y1="6" x2="6.01" y2="6"></line>
                  <line x1="6" y1="18" x2="6.01" y2="18"></line>
                </svg>
                <span>Build multi-chain EventFi infrastructure</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB432" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                  <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
                  <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
                  <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path>
                </svg>
                <span>One-click wallet onboarding (EVM compatible)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB432" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path>
                  <path d="M12 18V6"></path>
                </svg>
                <span>USDT / USDC based on-chain events</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB432" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                  <path d="M4 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0"></path>
                  <path d="M16 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0"></path>
                  <path d="M12 15v-3"></path>
                  <path d="M12 9V5"></path>
                  <path d="M4 12h16"></path>
                  <path d="M20 7h-6.2c-.6 0-1.2.4-1.5.9l-3.6 8.2c-.3.5-.9.9-1.5.9H4"></path>
                </svg>
                <span>Cross-chain ready architecture for FCC</span>
              </li>
            </ul>
            <div className="mb-4 text-xs text-white/90">
              {/* Row 1: Ethereum, BSC, OP, Base */}
              <div className="flex items-center justify-center gap-4 mb-3">
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(98,126,234,0.15)', border: '1px solid rgba(98,126,234,0.3)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" fill="#8C9FEA" />
                  </svg>
                  <span style={{ color: '#8C9FEA' }}>Ethereum</span>
                </span>
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(243,186,47,0.15)', border: '1px solid rgba(243,186,47,0.3)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.624 13.9202l2.7175 2.7154-7.353 7.353-7.353-7.352 2.7175-2.7164 4.6355 4.6595 4.6356-4.6595zm4.6366-4.6366L24 12l-2.7154 2.7164L18.5682 12l2.6924-2.7164zm-9.272.001l2.7163 2.6914-2.7164 2.7174v-.001L9.2721 12l2.7164-2.7154zm-9.2722-.001L5.4088 12l-2.6914 2.6924L0 12l2.7164-2.7164zM11.9885.0115l7.353 7.329-2.7174 2.7154-4.6356-4.6356-4.6355 4.6595-2.7174-2.7154 7.353-7.353z" fill="#F3BA2F" />
                  </svg>
                  <span style={{ color: '#F3BA2F' }}>BSC</span>
                </span>
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(255,4,32,0.15)', border: '1px solid rgba(255,4,32,0.3)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0M9.6094 8.705c.4623 0 .8778.0784 1.2441.2345.3663.15.6532.3773.8633.6835.2101.3002.3164.6598.3164 1.0801 0 .1261-.0149.2864-.045.4785a20.4 20.4 0 0 1-.3241 1.5586c-.2102.8227-.5735 1.4375-1.0899 1.8457-.5164.4023-1.2076.6036-2.0722.6036-.7146 0-1.2996-.1677-1.756-.504q-.6755-.5133-.6757-1.459 0-.198.045-.4863c.078-.4323.1898-.9521.334-1.5586.4082-1.6512 1.4608-2.4765 3.16-2.4765m4.1699.09h2.3965q.9999-.0001 1.6035.414c.4083.2762.6113.6749.6113 1.1973 0 .15-.0186.3066-.0547.4687-.15.6905-.4518 1.201-.9082 1.5313-.4503.3302-1.0689.496-1.8554.496h-1.2168l-.414 1.9727a.26.26 0 0 1-.0997.1621c-.054.042-.11.0625-.17.0625h-1.2245c-.066 0-.1183-.0204-.1543-.0625-.03-.048-.0394-.102-.0274-.1621l1.2442-5.8555a.256.256 0 0 1 .0976-.162c.054-.042.1118-.0626.1719-.0626m-4.2871 1.207c-.3363 0-.6231.0987-.8633.2968-.2341.1982-.4019.5019-.5039.9102-.1081.4023-.2162.8941-.3242 1.4765a1.93 1.93 0 0 0-.0371.379c0 .5524.2888.828.8652.828q.5043.0002.8555-.2968c.2402-.1981.4116-.5019.5136-.9102.1381-.5644.2425-1.0562.3145-1.4765a2.1 2.1 0 0 0 .0371-.3887c0-.5464-.287-.8183-.8574-.8183m5.4492.0449-.3418 1.6113h1.0352c.2521 0 .472-.069.6582-.207.1921-.1381.3169-.3356.377-.5938.018-.102.0273-.1915.0273-.2695 0-.1742-.0503-.3064-.1524-.3965-.102-.096-.2772-.1445-.5234-.1445z" fill="#FF5C5C" />
                  </svg>
                  <span style={{ color: '#FF5C5C' }}>OP</span>
                </span>
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(0,82,255,0.15)', border: '1px solid rgba(0,82,255,0.3)' }}>
                  <svg width="14" height="14" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_1501_3355)">
                      <mask id="mask0_1501_3355" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
                        <path d="M32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32C24.8366 32 32 24.8366 32 16Z" fill="white" />
                      </mask>
                      <g mask="url(#mask0_1501_3355)">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M32 16C32 24.8365 24.824 32 15.9721 32C7.57386 32 0.684242 25.5522 0 17.345H21.1853V14.6551H0C0.684242 6.44789 7.57386 0 15.9721 0C24.824 0 32 7.16344 32 16Z" fill="#5C8CFF" />
                      </g>
                    </g>
                  </svg>
                  <span style={{ color: '#5C8CFF' }}>Base</span>
                </span>
              </div>
              {/* Row 2: Arbitrum, Dapplink */}
              <div className="flex items-center justify-center gap-4">
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(18,170,255,0.15)', border: '1px solid rgba(18,170,255,0.3)' }}>
                  <svg width="14" height="14" viewBox="0 0 2500 2500" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M226,760v980c0,63,33,120,88,152l849,490c54,31,121,31,175,0l849-490c54-31,88-89,88-152V760c0-63-33-120-88-152l-849-490c-54-31-121-31-175,0L314,608c-54,31-87,89-87,152H226z" fill="#213147" />
                    <path d="M1435,1440l-121,332c-3,9-3,19,0,29l208,571l241-139l-289-793C1467,1422,1442,1422,1435,1440z" fill="#12AAFF" />
                    <path d="M1678,882c-7-18-32-18-39,0l-121,332c-3,9-3,19,0,29l341,935l241-139L1678,883V882z" fill="#12AAFF" />
                    <path d="M1250,155c6,0,12,2,17,5l918,530c11,6,17,18,17,30v1060c0,12-7,24-17,30l-918,530c-5,3-11,5-17,5s-12-2-17-5l-918-530c-11-6-17-18-17-30V719c0-12,7-24,17-30l918-530c5-3,11-5,17-5l0,0V155z M1250,0c-33,0-65,8-95,25L237,555c-59,34-95,96-95,164v1060c0,68,36,130,95,164l918,530c29,17,62,25,95,25s65-8,95-25l918-530c59-34,95-96,95-164V719 c0-68-36-130-95-164L1344,25c-29-17-62-25-95-25l0,0H1250z" fill="#9DCCED" />
                    <polygon points="642,2179 727,1947 897,2088 738,2234" fill="#213147" />
                    <path d="M1172,644H939c-17,0-33,11-39,27L401,2039l241,139l550-1507c5-14-5-28-19-28L1172,644z" fill="#FFFFFF" />
                    <path d="M1580,644h-233c-17,0-33,11-39,27L738,2233l241,139l620-1701c5-14-5-28-19-28V644z" fill="#FFFFFF" />
                  </svg>
                  <span style={{ color: '#12AAFF' }}>Arbitrum</span>
                </span>
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(163,230,53,0.15)', border: '1px solid rgba(163,230,53,0.3)' }}>
                  <img src={aiweb3Logo} alt="AI-Chain" style={{ width: 14, height: 14, objectFit: 'contain' }} />
                  <span style={{ color: '#a3e635' }}>AI-Chain</span>
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-base" style={{ background: 'linear-gradient(90deg, rgba(163,230,53,0.12), transparent)', padding: '12px 16px', borderRadius: '12px', marginTop: '6px', border: '1px solid rgba(163,230,53,0.15)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#FFB432" />
              </svg>
              <span style={{ color: '#a3e635' }} className="font-semibold text-base">Prize Pool:</span>
              <span style={{ color: '#a3e635', textShadow: '0 0 15px rgba(163,230,53,0.5)' }} className="font-black text-2xl">1500 USDT</span>
            </div>
          </div>

          {/* Subtle Divider */}
          <div className="h-px mx-12 my-2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} />

          {/* TRACK 2 - Design */}
          <div
            className="mb-3 p-4 rounded-2xl backdrop-blur-sm"
            style={{
              background: 'rgba(26,13,24,0.85)',
              border: '1px solid rgba(236,72,153,0.15)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2), inset 0 0 0 1px rgba(236,72,153,0.1), 0 0 25px rgba(236,72,153,0.08)'
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg, #f472b6 0%, #ec4899 50%, #be185d 100%)',
                  boxShadow: '0 0 30px rgba(236,72,153,0.5), 0 4px 15px rgba(219,39,119,0.3), inset 0 1px 2px rgba(255,255,255,0.3)'
                }}
              >
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.25) 0%, transparent 50%, rgba(0,0,0,0.15) 100%)' }} />
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}>
                  <defs>
                    <linearGradient id="paletteGrad" x1="0" y1="0" x2="24" y2="24">
                      <stop offset="0%" stopColor="#0a1510" />
                      <stop offset="100%" stopColor="#1a1020" />
                    </linearGradient>
                  </defs>
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10 1.1 0 2-.9 2-2 0-.51-.19-.99-.52-1.36-.31-.35-.48-.82-.48-1.32 0-1.1.9-2 2-2h2.36c3.32 0 6.14-2.82 6.14-6.14C22.5 5.22 18.02 2 12 2z" fill="url(#paletteGrad)" />
                  <circle cx="7.5" cy="11" r="2" fill="#ef4444" />
                  <circle cx="11" cy="6.5" r="2" fill="#a3e635" />
                  <circle cx="15.5" cy="8" r="2" fill="#FFB432" />
                  <circle cx="8" cy="15" r="1.5" fill="#3b82f6" />
                </svg>
              </div>
              <div>
                <h4 className="text-white font-black text-xl leading-tight" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>Web UI / UX</h4>
                <p className="text-lg font-bold" style={{ color: '#ec4899', textShadow: '0 0 20px rgba(236,72,153,0.5)' }}>Design Track</p>
              </div>
            </div>
            <ul className="space-y-1.5 mb-4 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB432" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="9" y1="21" x2="9" y2="9"></line>
                </svg>
                <span>Design the face of Web3 EventFi</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB432" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                <span>Improve fishcake.org & fishcake.io</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB432" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                  <line x1="12" y1="18" x2="12.01" y2="18"></line>
                </svg>
                <span>Mobile + desktop responsive UX</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB432" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                  <path d="M16 3h5v5"></path>
                  <path d="M4 20L21 3"></path>
                  <path d="M21 16v5h-5"></path>
                  <path d="M15 15l5 5"></path>
                  <path d="M4 4l5 5"></path>
                </svg>
                <span>Token / NFT / Event interaction flows</span>
              </li>
            </ul>
            <div className="flex items-center gap-3 text-base" style={{ background: 'linear-gradient(90deg, rgba(236,72,153,0.12), transparent)', padding: '12px 16px', borderRadius: '12px', marginTop: '6px', border: '1px solid rgba(236,72,153,0.15)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="8" width="18" height="13" rx="2" fill="#ec4899" />
                <path d="M12 8V5C12 3.9 12.9 3 14 3C15.1 3 16 3.9 16 5V8" stroke="#f472b6" strokeWidth="2" fill="none" />
                <path d="M12 8V5C12 3.9 11.1 3 10 3C8.9 3 8 3.9 8 5V8" stroke="#f472b6" strokeWidth="2" fill="none" />
                <rect x="10.5" y="8" width="3" height="13" fill="#f472b6" />
                <rect x="3" y="12" width="18" height="3" fill="#f472b6" />
              </svg>
              <span style={{ color: '#ec4899' }} className="font-semibold text-base">Prize Pool:</span>
              <span style={{ color: '#ec4899', textShadow: '0 0 15px rgba(236,72,153,0.5)' }} className="font-black text-2xl">200 USDT</span>
            </div>
          </div>

          {/* PREMIUM FOOTER BACKGROUND - Finishing Touch (outside content, below z-10) */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: '120px',
              background: `
              linear-gradient(180deg, transparent 0%, rgba(10,21,16,0.3) 50%, rgba(10,21,16,0.6) 100%),
              radial-gradient(ellipse 120% 80% at 50% 100%, rgba(163,230,53,0.08) 0%, transparent 50%),
              radial-gradient(ellipse 80% 50% at 20% 100%, rgba(255,180,50,0.05) 0%, transparent 40%),
              radial-gradient(ellipse 80% 50% at 80% 100%, rgba(236,72,153,0.05) 0%, transparent 40%)
            `,
              zIndex: 2,
              pointerEvents: 'none'
            }}
          />

          {/* FOOTER SPARKLE STARS */}
          <div className="absolute" style={{ bottom: '100px', left: '8%', width: 10, height: 10, opacity: 0.5, zIndex: 3 }}>
            <svg viewBox="0 0 24 24" fill="#a3e635" style={{ filter: 'drop-shadow(0 0 4px #a3e635)' }}>
              <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" />
            </svg>
          </div>
          <div className="absolute" style={{ bottom: '80px', right: '10%', width: 8, height: 8, opacity: 0.45, zIndex: 3 }}>
            <svg viewBox="0 0 24 24" fill="#FFB432" style={{ filter: 'drop-shadow(0 0 3px #FFB432)' }}>
              <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" />
            </svg>
          </div>
          <div className="absolute" style={{ bottom: '50px', left: '25%', width: 7, height: 7, opacity: 0.4, zIndex: 3 }}>
            <svg viewBox="0 0 24 24" fill="#ec4899" style={{ filter: 'drop-shadow(0 0 3px #ec4899)' }}>
              <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" />
            </svg>
          </div>
          <div className="absolute" style={{ bottom: '30px', right: '30%', width: 9, height: 9, opacity: 0.5, zIndex: 3 }}>
            <svg viewBox="0 0 24 24" fill="#627EEA" style={{ filter: 'drop-shadow(0 0 4px #627EEA)' }}>
              <path d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z" />
            </svg>
          </div>

          {/* FOOTER GLOWING ORBS */}
          <div className="absolute rounded-full" style={{ bottom: '90px', left: '40%', width: 6, height: 6, background: 'radial-gradient(circle, rgba(163,230,53,0.5) 0%, transparent 70%)', boxShadow: '0 0 12px rgba(163,230,53,0.4)', zIndex: 3 }} />
          <div className="absolute rounded-full" style={{ bottom: '60px', right: '45%', width: 5, height: 5, background: 'radial-gradient(circle, rgba(236,72,153,0.5) 0%, transparent 70%)', boxShadow: '0 0 10px rgba(236,72,153,0.4)', zIndex: 3 }} />
          <div className="absolute rounded-full" style={{ bottom: '40px', left: '60%', width: 4, height: 4, background: 'radial-gradient(circle, rgba(255,180,50,0.5) 0%, transparent 70%)', boxShadow: '0 0 8px rgba(255,180,50,0.4)', zIndex: 3 }} />

          {/* FOOTER CHAIN LOGOS */}
          {/* Ethereum */}
          <div className="absolute" style={{ bottom: '95px', left: '5%', opacity: 0.1, zIndex: 3 }}>
            <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
              <path d="M16 4L24 17L16 21.3V4Z" fill="#8C9FEA" />
              <path d="M16 4L8 17L16 21.3V4Z" fill="#627EEA" />
            </svg>
          </div>
          {/* BSC */}
          <div className="absolute" style={{ bottom: '70px', right: '6%', opacity: 0.1, zIndex: 3 }}>
            <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" fill="#F3BA2F" />
              <path d="M18 16L16 14L14 16L16 18L18 16Z" fill="white" />
            </svg>
          </div>
          {/* OP */}
          <div className="absolute" style={{ bottom: '45px', left: '15%', opacity: 0.1, zIndex: 3 }}>
            <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
              <rect x="4" y="4" width="24" height="24" rx="6" fill="#FF0420" />
              <circle cx="16" cy="16" r="4" fill="white" />
            </svg>
          </div>
          {/* Base */}
          <div className="absolute" style={{ bottom: '25px', right: '20%', opacity: 0.08, zIndex: 3 }}>
            <svg width="12" height="12" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="12" fill="#0052FF" />
              <circle cx="16" cy="16" r="4" fill="white" />
            </svg>
          </div>
          {/* Arbitrum */}
          <div className="absolute" style={{ bottom: '85px', right: '25%', opacity: 0.1, zIndex: 3 }}>
            <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" fill="#213147" />
              <path d="M16 8L20 16H12L16 8Z" fill="#12AAFF" />
            </svg>
          </div>
          {/* AI-Chain */}
          <div className="absolute" style={{ bottom: '55px', left: '35%', opacity: 0.08, zIndex: 3 }}>
            <img src={aiweb3Logo} alt="" style={{ width: 12, height: 12, filter: 'brightness(1.1)' }} />
          </div>

          {/* FOOTER FCC LOGOS */}
          <div className="absolute" style={{ bottom: '75px', left: '50%', opacity: 0.1, zIndex: 3 }}>
            <img src={fishcakeLogo} alt="" style={{ width: 16, height: 16, filter: 'brightness(1.2)' }} />
          </div>
          <div className="absolute" style={{ bottom: '35px', right: '40%', opacity: 0.08, zIndex: 3 }}>
            <img src={fishcakeLogo} alt="" style={{ width: 14, height: 14, filter: 'brightness(1.1)' }} />
          </div>

          {/* FOOTER HEXAGON */}
          <div className="absolute" style={{ bottom: '65px', right: '15%', width: 14, height: 14, opacity: 0.08, zIndex: 3 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#a3e635" strokeWidth="1">
              <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" />
            </svg>
          </div>
          <div className="absolute" style={{ bottom: '20px', left: '45%', width: 12, height: 12, opacity: 0.06, zIndex: 3 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#FFB432" strokeWidth="1">
              <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" />
            </svg>
          </div>

          {/* FOOTER CIRCUIT LINES */}
          <div className="absolute" style={{ bottom: '50px', left: '0', width: '35px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(163,230,53,0.3), rgba(163,230,53,0.1))', opacity: 0.6, zIndex: 3 }} />
          <div className="absolute" style={{ bottom: '35px', right: '0', width: '40px', height: '1px', background: 'linear-gradient(270deg, transparent, rgba(236,72,153,0.3), rgba(236,72,153,0.1))', opacity: 0.6, zIndex: 3 }} />

          {/* Footer glow accents */}
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2" style={{ width: '180px', height: '2px', background: 'linear-gradient(90deg, transparent, rgba(163,230,53,0.3), rgba(255,180,50,0.25), rgba(236,72,153,0.3), transparent)', borderRadius: '2px', zIndex: 3 }} />
          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2" style={{ width: '100px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)', zIndex: 3 }} />        </div>
      </div>
    </div >
  );
};

export default HackathonBanner;