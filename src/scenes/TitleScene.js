import { C, CH } from '../config/colors';

export default class TitleScene extends Phaser.Scene {
  constructor() { super('TitleScene'); }

  create() {
    this.cameras.main.setBackgroundColor(C.walnut);
    this.cameras.main.fadeIn(800);

    this.buildBackground();
    this.buildParticles();
    this.buildTitle();
    this.buildButtons();
    this.buildUserInfo();
  }

  buildBackground() {
    // Warm gradient bg using graphics
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x2C1810, 0x2C1810, 0x1A1008, 0x1A1008, 1);
    bg.fillRect(0, 0, 800, 600);
    bg.setDepth(0);

    // Decorative book pages in background
    for (let i = 0; i < 6; i++) {
      const page = this.add.graphics();
      page.fillStyle(0xE8D5B7, 0.04);
      const x = Phaser.Math.Between(50, 750);
      const y = Phaser.Math.Between(50, 550);
      const w = Phaser.Math.Between(40, 80);
      const h = Phaser.Math.Between(50, 100);
      page.fillRect(-w / 2, -h / 2, w, h);
      page.setPosition(x, y);
      page.setDepth(1);
      page.setRotation(Phaser.Math.FloatBetween(-0.3, 0.3));

      this.tweens.add({
        targets: page,
        y: y - Phaser.Math.Between(20, 60),
        rotation: page.rotation + Phaser.Math.FloatBetween(-0.2, 0.2),
        alpha: 0,
        duration: Phaser.Math.Between(4000, 8000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
        delay: Phaser.Math.Between(0, 3000),
      });
    }

    // Warm glow at center
    const glow = this.add.graphics();
    glow.fillStyle(0xD4A844, 0.06);
    glow.fillCircle(400, 250, 250);
    glow.setDepth(1);
    this.tweens.add({
      targets: glow,
      alpha: 0.4,
      duration: 3000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  buildParticles() {
    // Floating golden particles
    if (this.textures.exists('particle_sparkle')) {
      this.add.particles(400, 300, 'particle_sparkle', {
        x: { min: 0, max: 800 },
        y: { min: 0, max: 600 },
        lifespan: 4000,
        speed: { min: 5, max: 20 },
        scale: { start: 0.5, end: 0 },
        alpha: { start: 0.6, end: 0 },
        blendMode: 'ADD',
        frequency: 300,
        quantity: 1,
      }).setDepth(2);
    }

    // Floating page particles
    if (this.textures.exists('particle_page')) {
      this.add.particles(400, -20, 'particle_page', {
        x: { min: 50, max: 750 },
        lifespan: 8000,
        speedY: { min: 10, max: 30 },
        speedX: { min: -15, max: 15 },
        scale: { start: 0.6, end: 0.3 },
        alpha: { start: 0.3, end: 0 },
        rotate: { min: -180, max: 180 },
        frequency: 1500,
        quantity: 1,
      }).setDepth(2);
    }
  }

  buildTitle() {
    // Decorative line above
    const lineAbove = this.add.graphics();
    lineAbove.fillStyle(C.gold, 0.5);
    lineAbove.fillRect(250, 140, 300, 1);
    lineAbove.setDepth(10);

    // Small diamond ornament
    const diamond = this.add.graphics();
    diamond.fillStyle(C.gold, 0.7);
    diamond.fillTriangle(395, 130, 400, 122, 405, 130);
    diamond.fillTriangle(395, 135, 400, 143, 405, 135);
    diamond.setDepth(10);

    // Main title
    this.titleText = this.add.text(400, 195, 'FABLES', {
      fontFamily: 'Georgia, "Times New Roman", serif',
      fontSize: '72px',
      color: CH.gold,
      fontStyle: 'bold',
      stroke: '#2C1810',
      strokeThickness: 4,
      shadow: {
        offsetX: 2,
        offsetY: 2,
        color: '#000000',
        blur: 8,
        fill: true,
      },
    }).setOrigin(0.5).setDepth(10);

    // Subtitle
    this.subtitleText = this.add.text(400, 260, 'Your friends write your fate', {
      fontFamily: 'Georgia, "Times New Roman", serif',
      fontSize: '20px',
      color: CH.cream,
      fontStyle: 'italic',
      alpha: 0.8,
    }).setOrigin(0.5).setDepth(10);

    // Decorative line below
    const lineBelow = this.add.graphics();
    lineBelow.fillStyle(C.gold, 0.5);
    lineBelow.fillRect(250, 285, 300, 1);
    lineBelow.setDepth(10);

    // Animate title glow
    this.tweens.add({
      targets: this.titleText,
      alpha: 0.85,
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  buildButtons() {
    const hasSave = !!localStorage.getItem('fables_save');

    // Begin button
    this.createButton(400, hasSave ? 370 : 390, 'Begin Your Story', () => {
      localStorage.removeItem('fables_save');
      this.startGame();
    });

    // Continue button (if save exists)
    if (hasSave) {
      this.createButton(400, 440, 'Continue', () => {
        this.startGame(true);
      });
    }

    // Profile button (small)
    const profileBtn = this.add.text(400, hasSave ? 510 : 470, '📖  Your Profile', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: CH.cream,
      fontStyle: 'italic',
    }).setOrigin(0.5).setDepth(10).setAlpha(0.6);
    profileBtn.setInteractive({ useHandCursor: true });
    profileBtn.on('pointerover', () => profileBtn.setAlpha(1));
    profileBtn.on('pointerout', () => profileBtn.setAlpha(0.6));
    profileBtn.on('pointerdown', () => {
      this.scene.start('ProfileScene');
    });
  }

  createButton(x, y, text, callback) {
    const container = this.add.container(x, y).setDepth(10);

    // Button background
    const bg = this.add.graphics();
    bg.fillStyle(C.burgundy, 1);
    bg.fillRoundedRect(-140, -27, 280, 54, 8);
    bg.lineStyle(2, C.gold, 0.7);
    bg.strokeRoundedRect(-140, -27, 280, 54, 8);
    container.add(bg);

    // Button text
    const label = this.add.text(0, 0, text, {
      fontFamily: 'Georgia, serif',
      fontSize: '22px',
      color: CH.cream,
    }).setOrigin(0.5);
    container.add(label);

    // Interactivity
    const hitArea = this.add.rectangle(0, 0, 280, 54, 0x000000, 0);
    container.add(hitArea);
    hitArea.setInteractive({ useHandCursor: true });

    hitArea.on('pointerover', () => {
      this.tweens.add({
        targets: container,
        scaleX: 1.05,
        scaleY: 1.05,
        duration: 150,
        ease: 'Back.easeOut',
      });
      label.setColor(CH.gold);
    });
    hitArea.on('pointerout', () => {
      this.tweens.add({
        targets: container,
        scaleX: 1,
        scaleY: 1,
        duration: 150,
      });
      label.setColor(CH.cream);
    });
    hitArea.on('pointerdown', () => {
      if (window.Telegram?.WebApp?.HapticFeedback) {
        window.Telegram.WebApp.HapticFeedback.impactOccurred('light');
      }
      this.tweens.add({
        targets: container,
        scaleX: 0.95,
        scaleY: 0.95,
        duration: 80,
        yoyo: true,
        onComplete: callback,
      });
    });

    // Gentle pulse
    this.tweens.add({
      targets: container,
      scaleX: 1.02,
      scaleY: 1.02,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    return container;
  }

  buildUserInfo() {
    const tg = window.Telegram?.WebApp;
    const name = tg?.initDataUnsafe?.user?.first_name || 'Traveler';

    this.add.text(400, 560, `Welcome, ${name}`, {
      fontFamily: 'Georgia, serif',
      fontSize: '14px',
      color: CH.gold,
      fontStyle: 'italic',
    }).setOrigin(0.5).setDepth(10).setAlpha(0.5);
  }

  startGame(loadSave = false) {
    this.cameras.main.fadeOut(600, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('StoryScene', { loadSave });
    });
  }
}
