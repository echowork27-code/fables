import { C, CHAR_COLORS } from '../config/colors';

export default class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  create() {
    this.cameras.main.setBackgroundColor(0x2C1810);
    this.showLoadingScreen();
    this.time.delayedCall(300, () => {
      this.generateAllTextures();
      this.animateLoadingComplete();
    });
  }

  showLoadingScreen() {
    // Book icon
    const g = this.add.graphics();
    // Left page
    g.fillStyle(0xE8D5B7, 1);
    g.fillRoundedRect(340, 220, 55, 70, 4);
    // Right page
    g.fillStyle(0xF5E6C8, 1);
    g.fillRoundedRect(405, 220, 55, 70, 4);
    // Spine
    g.fillStyle(0x8B1A2B, 1);
    g.fillRect(395, 218, 10, 74);
    // Page lines
    g.lineStyle(1, 0x2C1810, 0.3);
    for (let i = 0; i < 4; i++) {
      g.lineBetween(350, 240 + i * 12, 385, 240 + i * 12);
      g.lineBetween(415, 240 + i * 12, 450, 240 + i * 12);
    }
    this.bookGraphics = g;

    // Quill
    const q = this.add.graphics();
    q.fillStyle(0xD4A844, 1);
    q.fillTriangle(460, 215, 470, 200, 465, 225);
    q.lineStyle(2, 0xD4A844, 1);
    q.lineBetween(465, 225, 455, 260);
    this.quillGraphics = q;

    // Title
    this.loadTitle = this.add.text(400, 320, 'FABLES', {
      fontFamily: 'Georgia, serif',
      fontSize: '28px',
      color: '#D4A844',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.loadSubtitle = this.add.text(400, 350, 'Loading your story...', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#F5E6C8',
      fontStyle: 'italic',
    }).setOrigin(0.5);

    // Progress bar bg
    const barBg = this.add.graphics();
    barBg.fillStyle(0x1A1A2E, 1);
    barBg.fillRoundedRect(275, 385, 250, 12, 6);
    barBg.lineStyle(1, 0xD4A844, 0.5);
    barBg.strokeRoundedRect(275, 385, 250, 12, 6);

    // Progress bar fill
    this.progressBar = this.add.graphics();
    this.progressFill = 0;

    // Animate progress
    this.tweens.add({
      targets: this,
      progressFill: 1,
      duration: 2200,
      ease: 'Sine.easeInOut',
      onUpdate: () => {
        this.progressBar.clear();
        this.progressBar.fillStyle(0xD4A844, 1);
        this.progressBar.fillRoundedRect(277, 387, 246 * this.progressFill, 8, 4);
      }
    });

    // Floating golden particles
    this.loadParticles = [];
    for (let i = 0; i < 20; i++) {
      const p = this.add.circle(
        Phaser.Math.Between(100, 700),
        Phaser.Math.Between(50, 550),
        Phaser.Math.Between(1, 3),
        0xD4A844,
        Phaser.Math.FloatBetween(0.2, 0.6)
      );
      this.tweens.add({
        targets: p,
        y: p.y - Phaser.Math.Between(30, 80),
        alpha: 0,
        duration: Phaser.Math.Between(1500, 3000),
        yoyo: true,
        repeat: -1,
        delay: Phaser.Math.Between(0, 1500),
      });
      this.loadParticles.push(p);
    }
  }

  animateLoadingComplete() {
    this.loadSubtitle.setText('Your story awaits...');
    this.time.delayedCall(1200, () => {
      this.cameras.main.fadeOut(800, 0, 0, 0);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('TitleScene');
      });
    });
  }

  generateAllTextures() {
    this.generateParticleTextures();
    this.generateBackgrounds();
    this.generateCharacterPortraits();
    this.generateUITextures();
  }

  // ── Particle Textures ──
  generateParticleTextures() {
    // Firefly
    let c = this.textures.createCanvas('particle_firefly', 16, 16);
    let ctx = c.getContext();
    let grd = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grd.addColorStop(0, 'rgba(212, 168, 68, 1)');
    grd.addColorStop(0.4, 'rgba(212, 168, 68, 0.6)');
    grd.addColorStop(1, 'rgba(212, 168, 68, 0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 16, 16);
    c.refresh();

    // Ember
    c = this.textures.createCanvas('particle_ember', 12, 12);
    ctx = c.getContext();
    grd = ctx.createRadialGradient(6, 6, 0, 6, 6, 6);
    grd.addColorStop(0, 'rgba(255, 120, 30, 1)');
    grd.addColorStop(0.5, 'rgba(204, 34, 68, 0.7)');
    grd.addColorStop(1, 'rgba(204, 34, 68, 0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 12, 12);
    c.refresh();

    // Snow
    c = this.textures.createCanvas('particle_snow', 8, 8);
    ctx = c.getContext();
    grd = ctx.createRadialGradient(4, 4, 0, 4, 4, 4);
    grd.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grd.addColorStop(0.6, 'rgba(200, 210, 230, 0.5)');
    grd.addColorStop(1, 'rgba(200, 210, 230, 0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 8, 8);
    c.refresh();

    // Sparkle
    c = this.textures.createCanvas('particle_sparkle', 16, 16);
    ctx = c.getContext();
    ctx.fillStyle = 'rgba(255, 255, 255, 0)';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(7, 2, 2, 12);
    ctx.fillRect(2, 7, 12, 2);
    ctx.fillStyle = 'rgba(212, 168, 68, 0.7)';
    ctx.fillRect(4, 4, 2, 2);
    ctx.fillRect(10, 4, 2, 2);
    ctx.fillRect(4, 10, 2, 2);
    ctx.fillRect(10, 10, 2, 2);
    c.refresh();

    // Page (floating paper)
    c = this.textures.createCanvas('particle_page', 16, 20);
    ctx = c.getContext();
    ctx.fillStyle = '#E8D5B7';
    ctx.fillRect(2, 2, 12, 16);
    ctx.strokeStyle = '#C4A882';
    ctx.lineWidth = 1;
    ctx.strokeRect(2, 2, 12, 16);
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = 'rgba(44, 24, 16, 0.2)';
      ctx.fillRect(4, 5 + i * 4, 8, 1);
    }
    c.refresh();
  }

  // ── Background Textures ──
  generateBackgrounds() {
    this.generateBg_black();
    this.generateBg_forest();
    this.generateBg_village();
    this.generateBg_castle();
    this.generateBg_cave();
    this.generateBg_riverside();
    this.generateBg_mountain();
    this.generateBg_night();
  }

  generateBg_black() {
    const c = this.textures.createCanvas('bg_black', 800, 600);
    const ctx = c.getContext();
    ctx.fillStyle = '#0A0A12';
    ctx.fillRect(0, 0, 800, 600);
    c.refresh();
  }

  generateBg_forest() {
    const c = this.textures.createCanvas('bg_forest', 800, 600);
    const ctx = c.getContext();

    // Sky through canopy
    let g = ctx.createLinearGradient(0, 0, 0, 600);
    g.addColorStop(0, '#1A3322');
    g.addColorStop(0.3, '#2D5A3D');
    g.addColorStop(0.6, '#1A3A1A');
    g.addColorStop(1, '#0D1F0D');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 600);

    // Sunlight rays
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = '#D4A844';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(200 + i * 120, 0);
      ctx.lineTo(150 + i * 120, 600);
      ctx.lineTo(250 + i * 120, 600);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Background trees (dark silhouettes)
    ctx.fillStyle = '#0D1A0D';
    for (let i = 0; i < 8; i++) {
      const x = i * 110 + Phaser.Math.Between(-20, 20);
      const h = Phaser.Math.Between(250, 400);
      // Trunk
      ctx.fillRect(x + 15, 600 - h, 20, h);
      // Canopy
      ctx.beginPath();
      ctx.arc(x + 25, 600 - h, 60, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mid-ground foliage
    ctx.fillStyle = '#1B3B1B';
    for (let i = 0; i < 12; i++) {
      const x = i * 75 + Phaser.Math.Between(-15, 15);
      ctx.beginPath();
      ctx.arc(x, 420 + Phaser.Math.Between(-20, 20), Phaser.Math.Between(30, 60), 0, Math.PI * 2);
      ctx.fill();
    }

    // Ground
    g = ctx.createLinearGradient(0, 480, 0, 600);
    g.addColorStop(0, '#1A2E14');
    g.addColorStop(1, '#0D1A0A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 480, 800, 120);

    // Grass tufts
    ctx.strokeStyle = '#2A4A20';
    ctx.lineWidth = 2;
    for (let i = 0; i < 40; i++) {
      const x = Phaser.Math.Between(0, 800);
      const y = Phaser.Math.Between(490, 580);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x - 5, y - 15, x - 8, y - 20);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 5, y - 15, x + 8, y - 20);
      ctx.stroke();
    }

    // Soft vignette
    this.addVignette(ctx, 800, 600, 0.3);
    c.refresh();
  }

  generateBg_village() {
    const c = this.textures.createCanvas('bg_village', 800, 600);
    const ctx = c.getContext();

    // Warm sky
    let g = ctx.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, '#4A3520');
    g.addColorStop(1, '#6B4C2E');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 300);

    // Ground
    g = ctx.createLinearGradient(0, 300, 0, 600);
    g.addColorStop(0, '#5A4A35');
    g.addColorStop(1, '#3A2A1A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 300, 800, 300);

    // Buildings in background
    const buildings = [
      { x: 50, w: 120, h: 200, color: '#5A4A3A' },
      { x: 190, w: 100, h: 250, color: '#4A3A2A' },
      { x: 350, w: 130, h: 180, color: '#5A4A3A' },
      { x: 520, w: 110, h: 220, color: '#4A3A2A' },
      { x: 660, w: 120, h: 190, color: '#5A4A3A' },
    ];
    buildings.forEach(b => {
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x, 300 - b.h, b.w, b.h);
      // Roof
      ctx.fillStyle = '#8B1A2B';
      ctx.beginPath();
      ctx.moveTo(b.x - 10, 300 - b.h);
      ctx.lineTo(b.x + b.w / 2, 300 - b.h - 40);
      ctx.lineTo(b.x + b.w + 10, 300 - b.h);
      ctx.closePath();
      ctx.fill();
      // Windows (warm glow)
      ctx.fillStyle = '#D4A844';
      for (let wy = 0; wy < 3; wy++) {
        for (let wx = 0; wx < 2; wx++) {
          ctx.globalAlpha = 0.7;
          ctx.fillRect(b.x + 15 + wx * (b.w - 50), 300 - b.h + 30 + wy * 50, 20, 25);
        }
      }
      ctx.globalAlpha = 1;
    });

    // Cobblestone hints
    ctx.fillStyle = '#4A3A28';
    for (let i = 0; i < 30; i++) {
      const x = Phaser.Math.Between(0, 800);
      const y = Phaser.Math.Between(320, 580);
      ctx.beginPath();
      ctx.ellipse(x, y, Phaser.Math.Between(8, 15), Phaser.Math.Between(5, 10), 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Banners
    ctx.fillStyle = '#D4A844';
    ctx.fillRect(200, 100, 4, 80);
    ctx.fillStyle = '#8B1A2B';
    ctx.fillRect(204, 110, 30, 20);

    ctx.fillStyle = '#A0A0B8';
    ctx.fillRect(600, 110, 4, 80);
    ctx.fillStyle = '#1A1A2E';
    ctx.fillRect(576, 120, 30, 20);

    this.addVignette(ctx, 800, 600, 0.35);
    c.refresh();
  }

  generateBg_castle() {
    const c = this.textures.createCanvas('bg_castle', 800, 600);
    const ctx = c.getContext();

    // Grand hall
    let g = ctx.createLinearGradient(0, 0, 0, 600);
    g.addColorStop(0, '#2A1A10');
    g.addColorStop(0.5, '#3A2A1A');
    g.addColorStop(1, '#1A1008');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 600);

    // Pillars
    for (let i = 0; i < 6; i++) {
      const x = 50 + i * 145;
      g = ctx.createLinearGradient(x, 0, x + 35, 0);
      g.addColorStop(0, '#4A3A2A');
      g.addColorStop(0.5, '#6A5A4A');
      g.addColorStop(1, '#4A3A2A');
      ctx.fillStyle = g;
      ctx.fillRect(x, 30, 35, 540);
      // Capital
      ctx.fillStyle = '#D4A844';
      ctx.fillRect(x - 8, 20, 51, 15);
      // Base
      ctx.fillRect(x - 5, 560, 45, 20);
    }

    // Floor checkered
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 16; col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? '#2A1A12' : '#1A1008';
        ctx.fillRect(col * 55, 520 + row * 25, 55, 25);
      }
    }

    // Banners between pillars
    const bannerColors = ['#8B1A2B', '#D4A844', '#8B1A2B', '#D4A844', '#8B1A2B'];
    bannerColors.forEach((col, i) => {
      const x = 120 + i * 145;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x, 40);
      ctx.lineTo(x + 40, 40);
      ctx.lineTo(x + 40, 140);
      ctx.lineTo(x + 20, 160);
      ctx.lineTo(x, 140);
      ctx.closePath();
      ctx.fill();
    });

    // Torch glow
    for (let i = 0; i < 6; i++) {
      const x = 67 + i * 145;
      const glow = ctx.createRadialGradient(x, 80, 0, x, 80, 100);
      glow.addColorStop(0, 'rgba(212, 168, 68, 0.15)');
      glow.addColorStop(1, 'rgba(212, 168, 68, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x - 100, 0, 200, 200);
    }

    this.addVignette(ctx, 800, 600, 0.4);
    c.refresh();
  }

  generateBg_cave() {
    const c = this.textures.createCanvas('bg_cave', 800, 600);
    const ctx = c.getContext();

    // Dark base
    ctx.fillStyle = '#0A0808';
    ctx.fillRect(0, 0, 800, 600);

    // Rocky walls
    ctx.fillStyle = '#1A1510';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 600);
    ctx.lineTo(150, 600);
    ctx.lineTo(120, 450);
    ctx.lineTo(180, 300);
    ctx.lineTo(100, 150);
    ctx.lineTo(150, 0);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(800, 0);
    ctx.lineTo(800, 600);
    ctx.lineTo(650, 600);
    ctx.lineTo(680, 450);
    ctx.lineTo(620, 300);
    ctx.lineTo(700, 150);
    ctx.lineTo(650, 0);
    ctx.closePath();
    ctx.fill();

    // Ceiling stalactites
    ctx.fillStyle = '#1A1510';
    for (let i = 0; i < 10; i++) {
      const x = 100 + i * 65;
      const h = Phaser.Math.Between(40, 120);
      ctx.beginPath();
      ctx.moveTo(x - 15, 0);
      ctx.lineTo(x, h);
      ctx.lineTo(x + 15, 0);
      ctx.closePath();
      ctx.fill();
    }

    // Crystal formations
    const crystalColors = ['#5BA4A4', '#6B3FA0', '#3D8B8B'];
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = crystalColors[i % 3];
      ctx.globalAlpha = 0.4;
      const x = Phaser.Math.Between(200, 600);
      const y = Phaser.Math.Between(350, 550);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 8, y + 30);
      ctx.lineTo(x + 8, y + 30);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Dim center glow
    const glow = ctx.createRadialGradient(400, 350, 0, 400, 350, 300);
    glow.addColorStop(0, 'rgba(61, 139, 139, 0.08)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 800, 600);

    this.addVignette(ctx, 800, 600, 0.5);
    c.refresh();
  }

  generateBg_riverside() {
    const c = this.textures.createCanvas('bg_riverside', 800, 600);
    const ctx = c.getContext();

    // Sky
    let g = ctx.createLinearGradient(0, 0, 0, 250);
    g.addColorStop(0, '#2A3A5A');
    g.addColorStop(1, '#4A5A3A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 250);

    // Distant treeline
    ctx.fillStyle = '#1A2A1A';
    for (let i = 0; i < 15; i++) {
      const x = i * 60 - 10;
      ctx.beginPath();
      ctx.arc(x + 30, 250, Phaser.Math.Between(25, 45), 0, Math.PI * 2);
      ctx.fill();
    }

    // Banks
    g = ctx.createLinearGradient(0, 230, 0, 350);
    g.addColorStop(0, '#2A3A1A');
    g.addColorStop(1, '#3A4A2A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 230, 800, 120);

    // River
    g = ctx.createLinearGradient(0, 330, 0, 480);
    g.addColorStop(0, '#1A3A5A');
    g.addColorStop(0.5, '#2A4A6A');
    g.addColorStop(1, '#1A3050');
    ctx.fillStyle = g;
    ctx.fillRect(0, 330, 800, 150);

    // Water shimmer
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 20; i++) {
      ctx.fillRect(
        Phaser.Math.Between(0, 800),
        Phaser.Math.Between(340, 470),
        Phaser.Math.Between(20, 60),
        2
      );
    }
    ctx.globalAlpha = 1;

    // Far bank
    g = ctx.createLinearGradient(0, 460, 0, 600);
    g.addColorStop(0, '#2A3A1A');
    g.addColorStop(1, '#1A2A0A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 460, 800, 140);

    this.addVignette(ctx, 800, 600, 0.3);
    c.refresh();
  }

  generateBg_mountain() {
    const c = this.textures.createCanvas('bg_mountain', 800, 600);
    const ctx = c.getContext();

    // Dramatic sky
    let g = ctx.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, '#1A1030');
    g.addColorStop(0.4, '#3A2040');
    g.addColorStop(0.8, '#6A3020');
    g.addColorStop(1, '#4A3020');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 300);

    // Mountains
    ctx.fillStyle = '#1A1520';
    ctx.beginPath();
    ctx.moveTo(0, 350);
    ctx.lineTo(150, 120);
    ctx.lineTo(300, 280);
    ctx.lineTo(450, 80);
    ctx.lineTo(600, 250);
    ctx.lineTo(750, 150);
    ctx.lineTo(800, 300);
    ctx.lineTo(800, 350);
    ctx.closePath();
    ctx.fill();

    // Mid mountains
    ctx.fillStyle = '#2A2530';
    ctx.beginPath();
    ctx.moveTo(0, 380);
    ctx.lineTo(200, 200);
    ctx.lineTo(400, 350);
    ctx.lineTo(550, 180);
    ctx.lineTo(700, 320);
    ctx.lineTo(800, 250);
    ctx.lineTo(800, 400);
    ctx.lineTo(0, 400);
    ctx.closePath();
    ctx.fill();

    // Rocky path ground
    g = ctx.createLinearGradient(0, 380, 0, 600);
    g.addColorStop(0, '#3A2A20');
    g.addColorStop(1, '#2A1A10');
    ctx.fillStyle = g;
    ctx.fillRect(0, 380, 800, 220);

    // Rocks on path
    ctx.fillStyle = '#4A3A30';
    for (let i = 0; i < 15; i++) {
      const x = Phaser.Math.Between(0, 800);
      const y = Phaser.Math.Between(420, 580);
      ctx.beginPath();
      ctx.ellipse(x, y, Phaser.Math.Between(10, 25), Phaser.Math.Between(6, 12), 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Snow caps
    ctx.fillStyle = 'rgba(220, 220, 240, 0.3)';
    ctx.beginPath();
    ctx.moveTo(430, 80);
    ctx.lineTo(450, 80);
    ctx.lineTo(470, 110);
    ctx.lineTo(430, 110);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(730, 150);
    ctx.lineTo(750, 150);
    ctx.lineTo(770, 175);
    ctx.lineTo(730, 175);
    ctx.closePath();
    ctx.fill();

    this.addVignette(ctx, 800, 600, 0.35);
    c.refresh();
  }

  generateBg_night() {
    const c = this.textures.createCanvas('bg_night', 800, 600);
    const ctx = c.getContext();

    // Night sky
    let g = ctx.createLinearGradient(0, 0, 0, 600);
    g.addColorStop(0, '#050510');
    g.addColorStop(0.4, '#0A0A20');
    g.addColorStop(1, '#0D0D15');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 600);

    // Stars
    for (let i = 0; i < 80; i++) {
      ctx.fillStyle = `rgba(255, 255, 255, ${Phaser.Math.FloatBetween(0.3, 0.9)})`;
      const s = Phaser.Math.FloatBetween(0.5, 2);
      ctx.beginPath();
      ctx.arc(Phaser.Math.Between(0, 800), Phaser.Math.Between(0, 400), s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Moon
    const mx = 600, my = 100;
    const moonGlow = ctx.createRadialGradient(mx, my, 0, mx, my, 120);
    moonGlow.addColorStop(0, 'rgba(200, 210, 240, 0.2)');
    moonGlow.addColorStop(1, 'rgba(200, 210, 240, 0)');
    ctx.fillStyle = moonGlow;
    ctx.fillRect(mx - 120, my - 120, 240, 240);
    ctx.fillStyle = '#C8D0E8';
    ctx.beginPath();
    ctx.arc(mx, my, 35, 0, Math.PI * 2);
    ctx.fill();

    // Silhouette trees
    ctx.fillStyle = '#050508';
    for (let i = 0; i < 10; i++) {
      const x = i * 90;
      const h = Phaser.Math.Between(120, 200);
      ctx.fillRect(x + 35, 600 - h, 12, h);
      ctx.beginPath();
      ctx.moveTo(x + 10, 600 - h + 20);
      ctx.lineTo(x + 41, 600 - h - 50);
      ctx.lineTo(x + 72, 600 - h + 20);
      ctx.closePath();
      ctx.fill();
    }

    // Ground
    ctx.fillStyle = '#0A0A10';
    ctx.fillRect(0, 520, 800, 80);

    this.addVignette(ctx, 800, 600, 0.4);
    c.refresh();
  }

  // ── Character Portraits ──
  generateCharacterPortraits() {
    this.generatePortrait_mira();
    this.generatePortrait_thorne();
    this.generatePortrait_whisper();
    this.generatePortrait_alder();
    this.generatePortrait_raven();
    this.generatePortrait_oracle();
  }

  generatePortrait_mira() {
    const c = this.textures.createCanvas('char_mira', 180, 260);
    const ctx = c.getContext();
    this.drawPortraitBase(ctx, '#5BA4A4', '#3A7A7A');

    // Flowing hair
    ctx.fillStyle = '#3A7A7A';
    ctx.beginPath();
    ctx.moveTo(65, 55);
    ctx.quadraticCurveTo(40, 80, 35, 130);
    ctx.quadraticCurveTo(30, 160, 50, 180);
    ctx.lineTo(60, 150);
    ctx.quadraticCurveTo(50, 100, 65, 70);
    ctx.closePath();
    ctx.fill();
    // Hair right
    ctx.beginPath();
    ctx.moveTo(115, 55);
    ctx.quadraticCurveTo(140, 80, 145, 140);
    ctx.quadraticCurveTo(148, 170, 130, 200);
    ctx.lineTo(125, 165);
    ctx.quadraticCurveTo(130, 100, 115, 70);
    ctx.closePath();
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(78, 82, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(102, 82, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2A5A5A';
    ctx.beginPath();
    ctx.arc(78, 82, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(102, 82, 3, 0, Math.PI * 2);
    ctx.fill();

    // Warm smile
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(90, 95, 10, 0.1, Math.PI - 0.1);
    ctx.stroke();

    // Herb pouch
    ctx.fillStyle = '#4A8040';
    ctx.beginPath();
    ctx.ellipse(130, 200, 15, 12, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2A5020';
    ctx.lineWidth = 1;
    ctx.stroke();
    // Herbs sticking out
    ctx.strokeStyle = '#6AA060';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(125, 192); ctx.lineTo(120, 178); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(130, 190); ctx.lineTo(132, 175); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(135, 192); ctx.lineTo(140, 180); ctx.stroke();

    c.refresh();
  }

  generatePortrait_thorne() {
    const c = this.textures.createCanvas('char_thorne', 180, 260);
    const ctx = c.getContext();
    this.drawPortraitBase(ctx, '#4A6B8A', '#3A5570', true);

    // Broad shoulders - armor plates
    ctx.fillStyle = '#5A7B9A';
    ctx.fillRect(40, 130, 30, 10);
    ctx.fillRect(110, 130, 30, 10);

    // Helmet/short hair
    ctx.fillStyle = '#3A4550';
    ctx.beginPath();
    ctx.arc(90, 55, 42, Math.PI, 0);
    ctx.fill();

    // Stern eyes
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(73, 79, 12, 6);
    ctx.fillRect(97, 79, 12, 6);
    ctx.fillStyle = '#2A4560';
    ctx.fillRect(77, 80, 5, 5);
    ctx.fillRect(101, 80, 5, 5);
    // Strong brows
    ctx.strokeStyle = '#2A3A4A';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(70, 76); ctx.lineTo(88, 74); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(94, 74); ctx.lineTo(112, 76); ctx.stroke();

    // Firm mouth
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(80, 100); ctx.lineTo(100, 100); ctx.stroke();

    // Sun crest on chest
    ctx.fillStyle = '#D4A844';
    ctx.beginPath();
    ctx.arc(90, 185, 12, 0, Math.PI * 2);
    ctx.fill();
    // Sun rays
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.strokeStyle = '#D4A844';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(90 + Math.cos(a) * 14, 185 + Math.sin(a) * 14);
      ctx.lineTo(90 + Math.cos(a) * 20, 185 + Math.sin(a) * 20);
      ctx.stroke();
    }

    c.refresh();
  }

  generatePortrait_whisper() {
    const c = this.textures.createCanvas('char_whisper', 180, 260);
    const ctx = c.getContext();

    // Ethereal base - no standard body, more ghostly
    ctx.save();
    // Cloak body
    const g = ctx.createLinearGradient(90, 50, 90, 260);
    g.addColorStop(0, '#A0A0B8');
    g.addColorStop(0.5, '#808098');
    g.addColorStop(1, 'rgba(128, 128, 152, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(60, 60);
    ctx.quadraticCurveTo(45, 150, 35, 260);
    ctx.lineTo(145, 260);
    ctx.quadraticCurveTo(135, 150, 120, 60);
    ctx.closePath();
    ctx.fill();

    // Hood
    ctx.fillStyle = '#8888A0';
    ctx.beginPath();
    ctx.moveTo(55, 70);
    ctx.quadraticCurveTo(90, 20, 125, 70);
    ctx.quadraticCurveTo(90, 50, 55, 70);
    ctx.closePath();
    ctx.fill();

    // Face shadow
    ctx.fillStyle = '#2A2A3A';
    ctx.beginPath();
    ctx.ellipse(90, 80, 25, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes glow
    const eyeGlow = ctx.createRadialGradient(78, 78, 0, 78, 78, 8);
    eyeGlow.addColorStop(0, '#A0A0B8');
    eyeGlow.addColorStop(1, 'rgba(160, 160, 184, 0)');
    ctx.fillStyle = eyeGlow;
    ctx.fillRect(70, 70, 16, 16);

    const eyeGlow2 = ctx.createRadialGradient(102, 78, 0, 102, 78, 8);
    eyeGlow2.addColorStop(0, '#A0A0B8');
    eyeGlow2.addColorStop(1, 'rgba(160, 160, 184, 0)');
    ctx.fillStyle = eyeGlow2;
    ctx.fillRect(94, 70, 16, 16);

    // Moon emblem
    ctx.strokeStyle = '#C0C0D0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(90, 160, 10, 0.3, Math.PI * 2 - 0.3);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(95, 160, 7, 0.5, Math.PI * 2 - 0.5);
    ctx.stroke();

    ctx.restore();
    c.refresh();
  }

  generatePortrait_alder() {
    const c = this.textures.createCanvas('char_alder', 180, 260);
    const ctx = c.getContext();
    this.drawPortraitBase(ctx, '#D4A844', '#AA8830');

    // Crown
    ctx.fillStyle = '#D4A844';
    ctx.fillRect(65, 38, 50, 8);
    const points = [70, 80, 90, 100, 110];
    points.forEach(x => {
      ctx.beginPath();
      ctx.moveTo(x - 5, 38);
      ctx.lineTo(x, 25);
      ctx.lineTo(x + 5, 38);
      ctx.closePath();
      ctx.fill();
    });
    // Gems
    ctx.fillStyle = '#CC2244';
    ctx.beginPath(); ctx.arc(90, 35, 3, 0, Math.PI * 2); ctx.fill();

    // Noble features
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(78, 82, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(102, 82, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8A6A20';
    ctx.beginPath(); ctx.arc(78, 82, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(102, 82, 3, 0, Math.PI * 2); ctx.fill();

    // Cape
    ctx.fillStyle = '#8B1A2B';
    ctx.beginPath();
    ctx.moveTo(45, 140);
    ctx.quadraticCurveTo(30, 200, 35, 260);
    ctx.lineTo(50, 260);
    ctx.lineTo(55, 150);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(135, 140);
    ctx.quadraticCurveTo(150, 200, 145, 260);
    ctx.lineTo(130, 260);
    ctx.lineTo(125, 150);
    ctx.closePath();
    ctx.fill();

    c.refresh();
  }

  generatePortrait_raven() {
    const c = this.textures.createCanvas('char_raven', 180, 260);
    const ctx = c.getContext();

    // Hooded cloak figure
    const g = ctx.createLinearGradient(90, 30, 90, 260);
    g.addColorStop(0, '#6B3FA0');
    g.addColorStop(1, '#3A2060');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(50, 50);
    ctx.quadraticCurveTo(30, 150, 25, 260);
    ctx.lineTo(155, 260);
    ctx.quadraticCurveTo(150, 150, 130, 50);
    ctx.closePath();
    ctx.fill();

    // Hood
    ctx.fillStyle = '#5A3090';
    ctx.beginPath();
    ctx.moveTo(50, 60);
    ctx.quadraticCurveTo(90, 15, 130, 60);
    ctx.quadraticCurveTo(110, 45, 90, 42);
    ctx.quadraticCurveTo(70, 45, 50, 60);
    ctx.closePath();
    ctx.fill();

    // Head/face
    ctx.fillStyle = '#8B6CC0';
    ctx.beginPath();
    ctx.ellipse(90, 80, 28, 32, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sharp eyes
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(72, 80); ctx.lineTo(84, 77); ctx.lineTo(84, 83); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(108, 80); ctx.lineTo(96, 77); ctx.lineTo(96, 83); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3A1060';
    ctx.beginPath(); ctx.arc(80, 80, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(100, 80, 2.5, 0, Math.PI * 2); ctx.fill();

    // Confident smirk
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(82, 98);
    ctx.quadraticCurveTo(90, 103, 102, 96);
    ctx.stroke();

    c.refresh();
  }

  generatePortrait_oracle() {
    const c = this.textures.createCanvas('char_oracle', 180, 260);
    const ctx = c.getContext();

    // Hunched robed figure
    const g = ctx.createLinearGradient(90, 40, 90, 260);
    g.addColorStop(0, '#3D8B8B');
    g.addColorStop(1, '#1A4A4A');
    ctx.fillStyle = g;
    // Slightly offset for hunched posture
    ctx.beginPath();
    ctx.moveTo(65, 55);
    ctx.quadraticCurveTo(35, 150, 30, 260);
    ctx.lineTo(150, 260);
    ctx.quadraticCurveTo(140, 150, 115, 55);
    ctx.closePath();
    ctx.fill();

    // Head
    ctx.fillStyle = '#4AAA9A';
    ctx.beginPath();
    ctx.ellipse(90, 72, 25, 28, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Multiple eyes!
    const eyes = [
      [75, 65], [105, 65], // Normal pair
      [90, 60],            // Third eye (forehead)
      [78, 78], [102, 78], // Lower pair
    ];
    eyes.forEach(([x, y]) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(x, y, 5, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1A4040';
      ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
    });

    // Staff
    ctx.strokeStyle = '#6ABABA';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(140, 40);
    ctx.lineTo(135, 260);
    ctx.stroke();
    // Staff orb
    const orbGlow = ctx.createRadialGradient(140, 35, 0, 140, 35, 15);
    orbGlow.addColorStop(0, '#AAFFEE');
    orbGlow.addColorStop(0.5, '#3D8B8B');
    orbGlow.addColorStop(1, 'rgba(61, 139, 139, 0)');
    ctx.fillStyle = orbGlow;
    ctx.beginPath(); ctx.arc(140, 35, 15, 0, Math.PI * 2); ctx.fill();

    c.refresh();
  }

  drawPortraitBase(ctx, mainColor, darkColor, broad = false) {
    // Head
    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.ellipse(90, 75, 30, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Neck
    ctx.fillRect(80, 105, 20, 20);

    // Body/torso
    const sw = broad ? 55 : 45;
    ctx.fillStyle = darkColor || mainColor;
    ctx.beginPath();
    ctx.moveTo(90 - sw, 260);
    ctx.lineTo(90 - sw + 10, 125);
    ctx.lineTo(90 + sw - 10, 125);
    ctx.lineTo(90 + sw, 260);
    ctx.closePath();
    ctx.fill();

    // Shoulders
    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.ellipse(90 - sw + 15, 135, 18, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(90 + sw - 15, 135, 18, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ── UI Textures ──
  generateUITextures() {
    // Dialog panel background
    let c = this.textures.createCanvas('ui_dialog_panel', 800, 180);
    let ctx = c.getContext();
    const g = ctx.createLinearGradient(0, 0, 0, 180);
    g.addColorStop(0, 'rgba(20, 12, 8, 0.85)');
    g.addColorStop(1, 'rgba(20, 12, 8, 0.95)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 800, 180);
    // Gold top border
    ctx.fillStyle = 'rgba(212, 168, 68, 0.4)';
    ctx.fillRect(0, 0, 800, 2);
    // Decorative line
    ctx.fillStyle = 'rgba(212, 168, 68, 0.15)';
    ctx.fillRect(50, 8, 700, 1);
    c.refresh();

    // Choice card
    c = this.textures.createCanvas('ui_choice_card', 700, 60);
    ctx = c.getContext();
    ctx.fillStyle = 'rgba(44, 24, 16, 0.9)';
    this.roundRect(ctx, 0, 0, 700, 60, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 168, 68, 0.5)';
    ctx.lineWidth = 1.5;
    this.roundRect(ctx, 0, 0, 700, 60, 10);
    ctx.stroke();
    c.refresh();

    // Choice card hover
    c = this.textures.createCanvas('ui_choice_card_hover', 700, 60);
    ctx = c.getContext();
    ctx.fillStyle = 'rgba(139, 26, 43, 0.9)';
    this.roundRect(ctx, 0, 0, 700, 60, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 168, 68, 0.9)';
    ctx.lineWidth = 2;
    this.roundRect(ctx, 0, 0, 700, 60, 10);
    ctx.stroke();
    c.refresh();

    // Fate panel
    c = this.textures.createCanvas('ui_fate_panel', 600, 80);
    ctx = c.getContext();
    const fg = ctx.createLinearGradient(0, 0, 600, 0);
    fg.addColorStop(0, 'rgba(139, 26, 43, 0)');
    fg.addColorStop(0.2, 'rgba(139, 26, 43, 0.8)');
    fg.addColorStop(0.5, 'rgba(139, 26, 43, 1)');
    fg.addColorStop(0.8, 'rgba(139, 26, 43, 0.8)');
    fg.addColorStop(1, 'rgba(139, 26, 43, 0)');
    ctx.fillStyle = fg;
    ctx.fillRect(0, 0, 600, 80);
    // Gold borders
    ctx.fillStyle = 'rgba(212, 168, 68, 0.6)';
    ctx.fillRect(50, 0, 500, 2);
    ctx.fillRect(50, 78, 500, 2);
    c.refresh();

    // Button
    c = this.textures.createCanvas('ui_button', 280, 55);
    ctx = c.getContext();
    ctx.fillStyle = '#8B1A2B';
    this.roundRect(ctx, 0, 0, 280, 55, 8);
    ctx.fill();
    ctx.strokeStyle = '#D4A844';
    ctx.lineWidth = 2;
    this.roundRect(ctx, 0, 0, 280, 55, 8);
    ctx.stroke();
    c.refresh();

    // Panel for profile/other
    c = this.textures.createCanvas('ui_panel', 400, 300);
    ctx = c.getContext();
    ctx.fillStyle = 'rgba(44, 24, 16, 0.85)';
    this.roundRect(ctx, 0, 0, 400, 300, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 168, 68, 0.4)';
    ctx.lineWidth = 2;
    this.roundRect(ctx, 0, 0, 400, 300, 12);
    ctx.stroke();
    c.refresh();
  }

  // ── Helpers ──
  addVignette(ctx, w, h, strength) {
    const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.7);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, `rgba(0,0,0,${strength})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }
}
