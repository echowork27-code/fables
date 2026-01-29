import { C, CH } from '../config/colors';

export default class ProfileScene extends Phaser.Scene {
  constructor() { super('ProfileScene'); }

  create() {
    this.cameras.main.setBackgroundColor(C.walnut);
    this.cameras.main.fadeIn(500);

    // Background
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x2C1810, 0x2C1810, 0x1A1008, 0x1A1008, 1);
    bg.fillRect(0, 0, 800, 600);

    // Back button
    const backBtn = this.add.text(50, 30, '← Back', {
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
      color: CH.gold,
    }).setInteractive({ useHandCursor: true });
    backBtn.on('pointerdown', () => {
      this.cameras.main.fadeOut(400);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('TitleScene');
      });
    });

    // Title
    this.add.text(400, 50, '📖 Your Story', {
      fontFamily: 'Georgia, serif',
      fontSize: '32px',
      color: CH.gold,
      fontStyle: 'bold',
    }).setOrigin(0.5);

    // Load save data
    let save = null;
    try {
      const raw = localStorage.getItem('fables_save');
      if (raw) save = JSON.parse(raw);
    } catch (e) {}

    if (!save) {
      this.add.text(400, 300, 'No story yet.\nBegin your journey from the title screen.', {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        color: CH.cream,
        fontStyle: 'italic',
        align: 'center',
      }).setOrigin(0.5);
      return;
    }

    // Player card
    const tg = window.Telegram?.WebApp;
    const name = tg?.initDataUnsafe?.user?.first_name || 'The Marked One';

    // Avatar circle
    const avatar = this.add.graphics();
    avatar.fillStyle(C.burgundy, 1);
    avatar.fillCircle(400, 140, 40);
    avatar.lineStyle(2, C.gold, 0.8);
    avatar.strokeCircle(400, 140, 40);
    this.add.text(400, 140, name.charAt(0).toUpperCase(), {
      fontFamily: 'Georgia, serif',
      fontSize: '32px',
      color: CH.gold,
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(400, 195, name, {
      fontFamily: 'Georgia, serif',
      fontSize: '22px',
      color: CH.cream,
    }).setOrigin(0.5);

    this.add.text(400, 220, 'The Marked One', {
      fontFamily: 'Georgia, serif',
      fontSize: '14px',
      color: CH.gold,
      fontStyle: 'italic',
    }).setOrigin(0.5);

    // Divider
    const div = this.add.graphics();
    div.fillStyle(C.gold, 0.3);
    div.fillRect(200, 245, 400, 1);

    // Story progress
    const vars = save.variables || {};
    const choiceCount = (vars.choices || []).length;
    const alignment = vars.alignment || 0;

    this.add.text(400, 275, 'Chapter 1: Awakening', {
      fontFamily: 'Georgia, serif',
      fontSize: '20px',
      color: CH.cream,
    }).setOrigin(0.5);

    // Alignment meter
    this.add.text(400, 315, 'Alignment', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: CH.gold,
      fontStyle: 'italic',
    }).setOrigin(0.5);

    // Meter bar
    const meterBg = this.add.graphics();
    meterBg.fillStyle(0x1A1A2E, 1);
    meterBg.fillRoundedRect(200, 340, 400, 20, 10);
    meterBg.lineStyle(1, C.gold, 0.4);
    meterBg.strokeRoundedRect(200, 340, 400, 20, 10);

    // Alignment ranges from about -5 to +5
    const norm = Phaser.Math.Clamp((alignment + 5) / 10, 0, 1);
    const meterFill = this.add.graphics();
    if (alignment >= 0) {
      meterFill.fillStyle(0xD4A844, 1); // Light/gold
    } else {
      meterFill.fillStyle(0x6B3FA0, 1); // Dark/purple
    }
    meterFill.fillRoundedRect(202, 342, 396 * norm, 16, 8);

    // Labels
    this.add.text(200, 368, '🌑 Shadow', {
      fontFamily: 'Georgia, serif',
      fontSize: '12px',
      color: '#6B3FA0',
    });
    this.add.text(600, 368, 'Light ☀️', {
      fontFamily: 'Georgia, serif',
      fontSize: '12px',
      color: CH.gold,
    }).setOrigin(1, 0);

    // Stats
    this.add.text(400, 410, `Choices Made: ${choiceCount}`, {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: CH.cream,
    }).setOrigin(0.5);

    // Choice history
    if (choiceCount > 0) {
      this.add.text(400, 450, 'Your Story So Far', {
        fontFamily: 'Georgia, serif',
        fontSize: '18px',
        color: CH.gold,
        fontStyle: 'italic',
      }).setOrigin(0.5);

      const choices = vars.choices || [];
      const lastChoices = choices.slice(-3);
      lastChoices.forEach((c, i) => {
        const prefix = c.isFate ? '🎭 ' : '→ ';
        this.add.text(400, 480 + i * 25, `${prefix}${c.choice}`, {
          fontFamily: 'Georgia, serif',
          fontSize: '14px',
          color: c.isFate ? CH.rose : CH.cream,
          fontStyle: 'italic',
        }).setOrigin(0.5).setAlpha(0.8);
      });
    }
  }
}
