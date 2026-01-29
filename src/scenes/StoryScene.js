import { C, CH, CHAR_COLORS, MOODS } from '../config/colors';
import { chapter1 } from '../story/chapter1';

export default class StoryScene extends Phaser.Scene {
  constructor() { super('StoryScene'); }

  init(data) {
    this.loadSave = data?.loadSave || false;
  }

  create() {
    this.W = 800;
    this.H = 600;

    // State
    this.currentSceneId = null;
    this.storyData = chapter1;
    this.variables = { alignment: 0, choices: [], fateResult: null };
    this.isTyping = false;
    this.waitingForInput = false;
    this.typewriterTimer = null;
    this.fullText = '';
    this.charIndex = 0;
    this.currentMood = 'neutral';
    this.currentBgKey = null;
    this.activeCharLeft = null;
    this.activeCharRight = null;

    // ── Layers ──
    // Background
    this.bgImage = this.add.image(400, 300, 'bg_black').setDepth(0);
    this.bgImageNext = this.add.image(400, 300, 'bg_black').setDepth(0).setAlpha(0);

    // Mood overlay
    this.moodOverlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0).setDepth(5);

    // Character containers
    this.charLeftContainer = this.add.container(0, 0).setDepth(10).setAlpha(0);
    this.charRightContainer = this.add.container(0, 0).setDepth(10).setAlpha(0);

    // Particles container (depth 8)
    this.particleEmitter = null;

    // Dialog panel
    this.createDialogPanel();

    // Choice container
    this.choiceContainer = this.add.container(0, 0).setDepth(40).setVisible(false);

    // Fate overlay
    this.fateContainer = this.add.container(0, 0).setDepth(50).setVisible(false);

    // Chapter title container
    this.chapterTitleContainer = this.add.container(0, 0).setDepth(45).setVisible(false);

    // Transition overlay
    this.transitionRect = this.add.rectangle(400, 300, 800, 600, 0x000000, 1).setDepth(100);

    // Input handling
    this.input.on('pointerdown', () => this.onTap());

    // Load or start
    if (this.loadSave) {
      this.loadProgress();
    } else {
      this.startChapter();
    }
  }

  // ── Dialog Panel ──
  createDialogPanel() {
    this.dialogContainer = this.add.container(0, this.H).setDepth(30);

    // Panel background
    if (this.textures.exists('ui_dialog_panel')) {
      this.dialogBg = this.add.image(400, 510, 'ui_dialog_panel').setOrigin(0.5, 0.5);
    } else {
      this.dialogBg = this.add.rectangle(400, 510, 800, 180, 0x140C08, 0.9);
    }
    this.dialogContainer.add(this.dialogBg);

    // Character name
    this.nameText = this.add.text(120, 435, '', {
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
      color: CH.gold,
      fontStyle: 'bold',
    });
    this.dialogContainer.add(this.nameText);

    // Dialog text
    this.dialogText = this.add.text(120, 462, '', {
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
      color: CH.cream,
      wordWrap: { width: 580 },
      lineSpacing: 6,
    });
    this.dialogContainer.add(this.dialogText);

    // Tap indicator
    this.tapIndicator = this.add.text(730, 575, '▼', {
      fontFamily: 'serif',
      fontSize: '16px',
      color: CH.gold,
    }).setOrigin(0.5).setAlpha(0);
    this.dialogContainer.add(this.tapIndicator);
    this.tweens.add({
      targets: this.tapIndicator,
      y: 580,
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Portrait frame (left side)
    this.portraitImage = this.add.image(60, 510, 'bg_black').setDisplaySize(80, 110)
      .setOrigin(0.5).setAlpha(0);
    this.dialogContainer.add(this.portraitImage);

    this.dialogContainer.setVisible(false);
  }

  // ── Start Chapter ──
  startChapter() {
    this.transitionRect.setAlpha(1);
    this.time.delayedCall(500, () => {
      this.processScene(this.storyData.start);
    });
  }

  // ── Scene Dispatcher ──
  processScene(sceneId) {
    if (!sceneId) {
      this.endChapter();
      return;
    }
    const scene = this.storyData.scenes[sceneId];
    if (!scene) {
      console.warn('Scene not found:', sceneId);
      this.endChapter();
      return;
    }
    this.currentSceneId = sceneId;

    // Process visual changes first
    const delay = this.processVisualChanges(scene);

    // Then dispatch to content handler
    this.time.delayedCall(delay, () => {
      switch (scene.type) {
        case 'chapter_title': this.handleChapterTitle(scene); break;
        case 'narration':     this.handleNarration(scene); break;
        case 'dialogue':      this.handleDialogue(scene); break;
        case 'thought':       this.handleThought(scene); break;
        case 'choice':        this.handleChoice(scene); break;
        case 'fate':          this.handleFatePoint(scene); break;
        case 'transition':    this.handleTransition(scene); break;
        case 'end':           this.endChapter(); break;
        default:              this.advanceStory(scene.next); break;
      }
    });
  }

  processVisualChanges(scene) {
    let delay = 0;

    // Background change
    if (scene.background && scene.background !== this.currentBgKey) {
      this.changeBackground(scene.background);
      delay = Math.max(delay, 600);
    }

    // Mood change
    if (scene.mood && scene.mood !== this.currentMood) {
      this.changeMood(scene.mood);
      delay = Math.max(delay, 300);
    }

    // Character enter
    if (scene.enter) {
      const enters = Array.isArray(scene.enter) ? scene.enter : [scene.enter];
      enters.forEach(e => this.enterCharacter(e.char, e.side));
      delay = Math.max(delay, 400);
    }

    // Character exit
    if (scene.exit) {
      const exits = Array.isArray(scene.exit) ? scene.exit : [scene.exit];
      exits.forEach(e => {
        if (typeof e === 'string') this.exitCharacter(e);
        else this.exitCharacter(e.side);
      });
      delay = Math.max(delay, 400);
    }

    if (scene.exitAll) {
      this.exitAllCharacters();
      delay = Math.max(delay, 400);
    }

    return delay;
  }

  // ── Content Handlers ──

  handleChapterTitle(scene) {
    this.dialogContainer.setVisible(false);
    this.chapterTitleContainer.removeAll(true);
    this.chapterTitleContainer.setVisible(true).setAlpha(0);

    // Decorative line
    const line1 = this.add.graphics();
    line1.fillStyle(C.gold, 0.6);
    line1.fillRect(200, 260, 400, 1);
    this.chapterTitleContainer.add(line1);

    // Chapter number
    const chNum = this.add.text(400, 275, scene.title || 'Chapter 1', {
      fontFamily: 'Georgia, serif',
      fontSize: '24px',
      color: CH.gold,
      fontStyle: 'italic',
    }).setOrigin(0.5);
    this.chapterTitleContainer.add(chNum);

    // Chapter name
    const chName = this.add.text(400, 310, scene.subtitle || '', {
      fontFamily: 'Georgia, serif',
      fontSize: '40px',
      color: CH.cream,
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 2,
    }).setOrigin(0.5);
    this.chapterTitleContainer.add(chName);

    // Decorative line below
    const line2 = this.add.graphics();
    line2.fillStyle(C.gold, 0.6);
    line2.fillRect(200, 345, 400, 1);
    this.chapterTitleContainer.add(line2);

    // Fade in
    this.tweens.add({
      targets: this.chapterTitleContainer,
      alpha: 1,
      duration: 1000,
      ease: 'Sine.easeIn',
    });

    // Also fade out transition overlay
    this.tweens.add({
      targets: this.transitionRect,
      alpha: 0,
      duration: 1500,
    });

    // Auto-advance after display
    this.time.delayedCall(3500, () => {
      this.tweens.add({
        targets: this.chapterTitleContainer,
        alpha: 0,
        duration: 800,
        onComplete: () => {
          this.chapterTitleContainer.setVisible(false);
          this.advanceStory(scene.next);
        },
      });
    });
  }

  handleNarration(scene) {
    this.showDialogPanel(false);
    this.nameText.setText('');
    this.portraitImage.setAlpha(0);

    // Style narration text
    this.dialogText.setStyle({
      fontFamily: 'Georgia, serif',
      fontSize: '19px',
      color: CH.cream,
      fontStyle: 'italic',
      wordWrap: { width: 620 },
      lineSpacing: 8,
      align: 'center',
    });
    this.dialogText.setPosition(90, 460);

    this.startTypewriter(scene.text, () => {
      this.waitingForInput = true;
      this.showTapIndicator();
      this.pendingNext = scene.next;
    });
  }

  handleDialogue(scene) {
    this.showDialogPanel(true);

    const charInfo = CHAR_COLORS[scene.character] || { hex: CH.cream, name: scene.character };
    this.nameText.setText(charInfo.name);
    this.nameText.setColor(charInfo.hex);

    // Show portrait
    const texKey = `char_${scene.character}`;
    if (this.textures.exists(texKey)) {
      this.portraitImage.setTexture(texKey).setAlpha(1).setDisplaySize(80, 110);
    } else {
      this.portraitImage.setAlpha(0);
    }

    // Style dialogue text
    this.dialogText.setStyle({
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
      color: '#FFFFFF',
      fontStyle: 'normal',
      wordWrap: { width: 580 },
      lineSpacing: 6,
      align: 'left',
    });
    this.dialogText.setPosition(120, 462);

    this.startTypewriter(scene.text, () => {
      this.waitingForInput = true;
      this.showTapIndicator();
      this.pendingNext = scene.next;
    });
  }

  handleThought(scene) {
    this.showDialogPanel(false);
    this.nameText.setText('');
    this.portraitImage.setAlpha(0);

    this.dialogText.setStyle({
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
      color: '#B8A88A',
      fontStyle: 'italic',
      wordWrap: { width: 620 },
      lineSpacing: 8,
      align: 'center',
    });
    this.dialogText.setPosition(90, 465);

    this.startTypewriter(scene.text, () => {
      this.waitingForInput = true;
      this.showTapIndicator();
      this.pendingNext = scene.next;
    });
  }

  handleChoice(scene) {
    this.dialogContainer.setVisible(false);
    this.hideTapIndicator();
    this.waitingForInput = false;
    this.isTyping = false;

    // Show prompt if exists
    if (scene.prompt) {
      const prompt = this.add.text(400, 320, scene.prompt, {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        color: CH.cream,
        fontStyle: 'italic',
      }).setOrigin(0.5).setDepth(40).setAlpha(0);
      this.tweens.add({ targets: prompt, alpha: 1, duration: 400 });
      this.time.delayedCall(6000, () => {
        if (prompt.active) this.tweens.add({ targets: prompt, alpha: 0, duration: 300, onComplete: () => prompt.destroy() });
      });
    }

    this.showChoices(scene.choices);
  }

  handleFatePoint(scene) {
    this.dialogContainer.setVisible(false);
    this.hideTapIndicator();
    this.waitingForInput = false;
    this.isTyping = false;
    this.showFateOverlay(scene);
  }

  handleTransition(scene) {
    // Just visual changes, auto-advance
    const fadeDuration = scene.fadeDuration || 800;

    if (scene.fadeOut) {
      this.tweens.add({
        targets: this.transitionRect,
        alpha: 1,
        duration: fadeDuration / 2,
        onComplete: () => {
          this.tweens.add({
            targets: this.transitionRect,
            alpha: 0,
            duration: fadeDuration / 2,
            onComplete: () => this.advanceStory(scene.next),
          });
        },
      });
    } else {
      this.tweens.add({
        targets: this.transitionRect,
        alpha: 0,
        duration: fadeDuration,
        onComplete: () => this.advanceStory(scene.next),
      });
    }
  }

  // ── Visual Systems ──

  changeBackground(bgKey) {
    const texKey = `bg_${bgKey}`;
    if (!this.textures.exists(texKey)) return;

    this.currentBgKey = bgKey;

    // Crossfade
    this.bgImageNext.setTexture(texKey).setAlpha(0).setDepth(0);
    this.tweens.add({
      targets: this.bgImageNext,
      alpha: 1,
      duration: 800,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        this.bgImage.setTexture(texKey);
        this.bgImageNext.setAlpha(0);
      },
    });
  }

  changeMood(mood) {
    this.currentMood = mood;
    const moodData = MOODS[mood] || MOODS.neutral;

    this.tweens.add({
      targets: this.moodOverlay,
      alpha: 0,
      duration: 300,
      onComplete: () => {
        this.moodOverlay.setFillStyle(moodData.tint, moodData.alpha);
        this.tweens.add({
          targets: this.moodOverlay,
          alpha: 1,
          duration: 500,
        });
      },
    });

    // Update particles
    this.updateParticles(moodData.particles);
  }

  updateParticles(type) {
    if (this.particleEmitter) {
      this.particleEmitter.destroy();
      this.particleEmitter = null;
    }
    if (!type) return;

    const texKey = `particle_${type}`;
    if (!this.textures.exists(texKey)) return;

    let config;
    switch (type) {
      case 'firefly':
        config = {
          x: { min: 0, max: 800 },
          y: { min: 100, max: 500 },
          lifespan: 4000,
          speed: { min: 5, max: 20 },
          scale: { start: 0.6, end: 0 },
          alpha: { start: 0.5, end: 0 },
          blendMode: 'ADD',
          frequency: 500,
          quantity: 1,
        };
        break;
      case 'ember':
        config = {
          x: { min: 0, max: 800 },
          y: { min: 500, max: 600 },
          lifespan: 3000,
          speedY: { min: -60, max: -20 },
          speedX: { min: -20, max: 20 },
          scale: { start: 0.5, end: 0 },
          alpha: { start: 0.7, end: 0 },
          blendMode: 'ADD',
          frequency: 200,
          quantity: 1,
        };
        break;
      case 'snow':
        config = {
          x: { min: 0, max: 800 },
          y: -10,
          lifespan: 6000,
          speedY: { min: 20, max: 50 },
          speedX: { min: -10, max: 10 },
          scale: { start: 0.5, end: 0.2 },
          alpha: { start: 0.6, end: 0 },
          frequency: 300,
          quantity: 1,
        };
        break;
      case 'sparkle':
        config = {
          x: { min: 0, max: 800 },
          y: { min: 0, max: 600 },
          lifespan: 2000,
          speed: { min: 5, max: 30 },
          scale: { start: 0.4, end: 0 },
          alpha: { start: 0.6, end: 0 },
          blendMode: 'ADD',
          frequency: 800,
          quantity: 1,
        };
        break;
    }

    if (config) {
      this.particleEmitter = this.add.particles(0, 0, texKey, config).setDepth(8);
    }
  }

  enterCharacter(charKey, side) {
    const texKey = `char_${charKey}`;
    if (!this.textures.exists(texKey)) return;

    const container = side === 'left' ? this.charLeftContainer : this.charRightContainer;
    const startX = side === 'left' ? -100 : 900;
    const endX = side === 'left' ? 100 : 700;
    const yPos = 240;

    container.removeAll(true);
    const portrait = this.add.image(0, 0, texKey).setDisplaySize(160, 230);
    container.add(portrait);
    container.setPosition(startX, yPos);
    container.setAlpha(1);

    if (side === 'left') this.activeCharLeft = charKey;
    else this.activeCharRight = charKey;

    this.tweens.add({
      targets: container,
      x: endX,
      duration: 500,
      ease: 'Back.easeOut',
    });
  }

  exitCharacter(side) {
    const container = side === 'left' ? this.charLeftContainer : this.charRightContainer;
    const endX = side === 'left' ? -100 : 900;

    this.tweens.add({
      targets: container,
      x: endX,
      alpha: 0,
      duration: 400,
      ease: 'Sine.easeIn',
      onComplete: () => {
        if (side === 'left') this.activeCharLeft = null;
        else this.activeCharRight = null;
      },
    });
  }

  exitAllCharacters() {
    if (this.activeCharLeft) this.exitCharacter('left');
    if (this.activeCharRight) this.exitCharacter('right');
  }

  // ── Text System ──

  showDialogPanel(withPortrait) {
    this.dialogContainer.setVisible(true);
    if (!withPortrait) {
      this.portraitImage.setAlpha(0);
      this.nameText.setText('');
    }
  }

  startTypewriter(text, onComplete) {
    this.isTyping = true;
    this.fullText = text;
    this.charIndex = 0;
    this.dialogText.setText('');
    this.hideTapIndicator();
    this.typewriterCallback = onComplete;

    if (this.typewriterTimer) this.typewriterTimer.remove();
    this.typewriterTimer = this.time.addEvent({
      delay: 28,
      callback: () => {
        if (this.charIndex < this.fullText.length) {
          this.charIndex++;
          this.dialogText.setText(this.fullText.substring(0, this.charIndex));
        } else {
          this.completeTypewriter();
        }
      },
      repeat: this.fullText.length - 1,
    });
  }

  completeTypewriter() {
    this.isTyping = false;
    if (this.typewriterTimer) {
      this.typewriterTimer.remove();
      this.typewriterTimer = null;
    }
    this.dialogText.setText(this.fullText);
    if (this.typewriterCallback) {
      this.typewriterCallback();
      this.typewriterCallback = null;
    }
  }

  showTapIndicator() {
    this.tapIndicator.setAlpha(0.7);
  }

  hideTapIndicator() {
    this.tapIndicator.setAlpha(0);
  }

  // ── Choice System ──

  showChoices(choices) {
    this.choiceContainer.removeAll(true);
    this.choiceContainer.setVisible(true);

    const startY = 600 - (choices.length * 70 + 20);

    choices.forEach((choice, i) => {
      const card = this.add.container(400, startY + i * 70);
      card.setAlpha(0);
      card.setScale(0.9);

      // Card bg
      const bg = this.add.graphics();
      bg.fillStyle(C.walnut, 0.9);
      bg.fillRoundedRect(-340, -27, 680, 54, 10);
      bg.lineStyle(1.5, C.gold, 0.5);
      bg.strokeRoundedRect(-340, -27, 680, 54, 10);
      card.add(bg);

      // Choice text
      const text = this.add.text(0, 0, choice.text, {
        fontFamily: 'Georgia, serif',
        fontSize: '17px',
        color: CH.cream,
        wordWrap: { width: 620 },
      }).setOrigin(0.5);
      card.add(text);

      // Hit area
      const hit = this.add.rectangle(0, 0, 680, 54, 0x000000, 0);
      card.add(hit);
      hit.setInteractive({ useHandCursor: true });

      hit.on('pointerover', () => {
        bg.clear();
        bg.fillStyle(C.burgundy, 0.9);
        bg.fillRoundedRect(-340, -27, 680, 54, 10);
        bg.lineStyle(2, C.gold, 0.9);
        bg.strokeRoundedRect(-340, -27, 680, 54, 10);
        text.setColor(CH.gold);
      });
      hit.on('pointerout', () => {
        bg.clear();
        bg.fillStyle(C.walnut, 0.9);
        bg.fillRoundedRect(-340, -27, 680, 54, 10);
        bg.lineStyle(1.5, C.gold, 0.5);
        bg.strokeRoundedRect(-340, -27, 680, 54, 10);
        text.setColor(CH.cream);
      });
      hit.on('pointerdown', () => {
        if (window.Telegram?.WebApp?.HapticFeedback) {
          window.Telegram.WebApp.HapticFeedback.impactOccurred('medium');
        }
        this.onChoiceSelected(choice, card, i);
      });

      this.choiceContainer.add(card);

      // Stagger animate in
      this.tweens.add({
        targets: card,
        alpha: 1,
        scaleX: 1,
        scaleY: 1,
        duration: 400,
        delay: i * 150,
        ease: 'Back.easeOut',
      });
    });
  }

  onChoiceSelected(choice, selectedCard, selectedIndex) {
    // Apply effects
    if (choice.effects) {
      Object.entries(choice.effects).forEach(([key, val]) => {
        if (typeof val === 'number') {
          this.variables[key] = (this.variables[key] || 0) + val;
        } else {
          this.variables[key] = val;
        }
      });
    }

    // Record choice
    this.variables.choices.push({
      sceneId: this.currentSceneId,
      choice: choice.text,
      goto: choice.goto,
    });

    // Animate: glow selected, fade others
    const cards = this.choiceContainer.list;
    cards.forEach((card, i) => {
      if (i === selectedIndex) {
        this.tweens.add({
          targets: card,
          scaleX: 1.05,
          scaleY: 1.05,
          duration: 300,
          ease: 'Back.easeOut',
        });
      } else {
        this.tweens.add({
          targets: card,
          alpha: 0,
          duration: 300,
        });
      }
    });

    // Continue story after brief pause
    this.time.delayedCall(800, () => {
      this.tweens.add({
        targets: cards,
        alpha: 0,
        duration: 300,
        onComplete: () => {
          this.choiceContainer.removeAll(true);
          this.choiceContainer.setVisible(false);
          this.saveProgress();
          this.advanceStory(choice.goto);
        },
      });
    });
  }

  // ── Fate Point System ──

  showFateOverlay(scene) {
    this.fateContainer.removeAll(true);
    this.fateContainer.setVisible(true).setAlpha(0);

    // Dark overlay
    const dark = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.85);
    this.fateContainer.add(dark);

    // Dramatic "FATE POINT" title
    const fateTitle = this.add.text(400, 120, '🎭  FATE POINT', {
      fontFamily: 'Georgia, serif',
      fontSize: '42px',
      color: CH.gold,
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 3,
    }).setOrigin(0.5);
    this.fateContainer.add(fateTitle);

    // Subtitle
    const fateSub = this.add.text(400, 170, 'Your fate is in their hands...', {
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
      color: CH.rose,
      fontStyle: 'italic',
    }).setOrigin(0.5);
    this.fateContainer.add(fateSub);

    // Question
    const question = this.add.text(400, 220, scene.question || scene.text, {
      fontFamily: 'Georgia, serif',
      fontSize: '20px',
      color: CH.cream,
      wordWrap: { width: 600 },
      align: 'center',
    }).setOrigin(0.5);
    this.fateContainer.add(question);

    // Decorative lines
    const line = this.add.graphics();
    line.fillStyle(C.gold, 0.4);
    line.fillRect(150, 250, 500, 1);
    this.fateContainer.add(line);

    // Option cards
    const options = scene.options || [];
    options.forEach((opt, i) => {
      const y = 290 + i * 80;
      const card = this.add.container(400, y);

      const bg = this.add.graphics();
      bg.fillStyle(i === 0 ? 0x3D6B4F : 0x1A1A2E, 0.8);
      bg.fillRoundedRect(-280, -30, 560, 60, 10);
      bg.lineStyle(2, C.gold, 0.6);
      bg.strokeRoundedRect(-280, -30, 560, 60, 10);
      card.add(bg);

      const label = this.add.text(0, 0, opt.text, {
        fontFamily: 'Georgia, serif',
        fontSize: '18px',
        color: CH.cream,
        wordWrap: { width: 500 },
      }).setOrigin(0.5);
      card.add(label);

      this.fateContainer.add(card);
    });

    // "Send to Friends" button
    const sendBtn = this.add.container(400, 480);
    const sendBg = this.add.graphics();
    sendBg.fillStyle(C.burgundy, 1);
    sendBg.fillRoundedRect(-130, -22, 260, 44, 8);
    sendBg.lineStyle(2, C.gold, 0.8);
    sendBg.strokeRoundedRect(-130, -22, 260, 44, 8);
    sendBtn.add(sendBg);
    const sendText = this.add.text(0, 0, '📨  Send to Friends', {
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
      color: CH.gold,
      fontStyle: 'bold',
    }).setOrigin(0.5);
    sendBtn.add(sendText);
    const sendHit = this.add.rectangle(0, 0, 260, 44, 0, 0);
    sendBtn.add(sendHit);
    sendHit.setInteractive({ useHandCursor: true });
    sendHit.on('pointerdown', () => {
      // Try Telegram share
      const tg = window.Telegram?.WebApp;
      if (tg) {
        try {
          const msg = `🎭 FATE POINT in Fables!\n\n${scene.question || scene.text}\n\nVote on my fate!`;
          tg.switchInlineQuery?.(msg) || tg.openTelegramLink?.(`https://t.me/share/url?text=${encodeURIComponent(msg)}`);
        } catch (e) { /* fallback to simulated */ }
      }
      // Start simulated vote
      this.simulateFateVote(scene);
    });
    this.fateContainer.add(sendBtn);

    // Fade in dramatically
    this.tweens.add({
      targets: this.fateContainer,
      alpha: 1,
      duration: 1000,
      ease: 'Sine.easeIn',
    });

    // Pulse the title
    this.tweens.add({
      targets: fateTitle,
      scaleX: 1.05,
      scaleY: 1.05,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  simulateFateVote(scene) {
    const options = scene.options || [];
    // Remove the send button and show voting timer
    this.fateContainer.list.forEach(item => {
      if (item.type === 'Container' && item.y > 450) item.setVisible(false);
    });

    // Voting timer
    const timerText = this.add.text(400, 480, 'Votes coming in...', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: CH.cream,
      fontStyle: 'italic',
    }).setOrigin(0.5);
    this.fateContainer.add(timerText);

    // Timer bar
    const barBg = this.add.graphics();
    barBg.fillStyle(0x1A1A2E, 1);
    barBg.fillRoundedRect(200, 510, 400, 10, 5);
    this.fateContainer.add(barBg);

    const barFill = this.add.graphics();
    this.fateContainer.add(barFill);

    let progress = 0;
    const timer = this.time.addEvent({
      delay: 50,
      repeat: 60,
      callback: () => {
        progress += 1 / 60;
        barFill.clear();
        barFill.fillStyle(C.gold, 1);
        barFill.fillRoundedRect(202, 512, 396 * Math.min(progress, 1), 6, 3);
        if (progress >= 0.3 && progress < 0.35) timerText.setText('3 votes in...');
        if (progress >= 0.6 && progress < 0.65) timerText.setText('5 votes in...');
        if (progress >= 0.9 && progress < 0.95) timerText.setText('Final votes...');
      },
    });

    // After "voting"
    this.time.delayedCall(3200, () => {
      timer.remove();

      // Generate weighted random result
      const weights = scene.weights || options.map(() => 1);
      const totalW = weights.reduce((a, b) => a + b, 0);
      let r = Math.random() * totalW;
      let winIndex = 0;
      for (let i = 0; i < weights.length; i++) {
        r -= weights[i];
        if (r <= 0) { winIndex = i; break; }
      }

      // Generate vote counts
      const totalVotes = Phaser.Math.Between(4, 7);
      const votes = options.map((_, i) => {
        if (i === winIndex) return Math.ceil(totalVotes * 0.6);
        return Math.floor(totalVotes * 0.4 / (options.length - 1));
      });

      // Show results
      this.showFateResults(scene, options, votes, winIndex);
    });
  }

  showFateResults(scene, options, votes, winIndex) {
    // Clear timer elements
    this.fateContainer.removeAll(true);

    // Background
    const dark = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.9);
    this.fateContainer.add(dark);

    const resultTitle = this.add.text(400, 140, 'THE FATES HAVE SPOKEN', {
      fontFamily: 'Georgia, serif',
      fontSize: '32px',
      color: CH.gold,
      fontStyle: 'bold',
    }).setOrigin(0.5);
    this.fateContainer.add(resultTitle);

    // Show each option with vote count
    options.forEach((opt, i) => {
      const y = 230 + i * 100;
      const isWinner = i === winIndex;

      const text = this.add.text(400, y, opt.text, {
        fontFamily: 'Georgia, serif',
        fontSize: isWinner ? '22px' : '18px',
        color: isWinner ? CH.gold : '#888888',
        fontStyle: isWinner ? 'bold' : 'normal',
      }).setOrigin(0.5).setAlpha(0);
      this.fateContainer.add(text);

      const voteText = this.add.text(400, y + 30, `${votes[i]} vote${votes[i] !== 1 ? 's' : ''}`, {
        fontFamily: 'Georgia, serif',
        fontSize: '16px',
        color: isWinner ? CH.cream : '#666666',
        fontStyle: 'italic',
      }).setOrigin(0.5).setAlpha(0);
      this.fateContainer.add(voteText);

      if (isWinner) {
        const crown = this.add.text(400, y - 25, '👑', {
          fontSize: '20px',
        }).setOrigin(0.5).setAlpha(0);
        this.fateContainer.add(crown);
        this.tweens.add({ targets: crown, alpha: 1, duration: 500, delay: 800 + i * 400 });
      }

      this.tweens.add({ targets: text, alpha: 1, duration: 500, delay: 500 + i * 400 });
      this.tweens.add({ targets: voteText, alpha: 1, duration: 500, delay: 700 + i * 400 });
    });

    // Continue button
    this.time.delayedCall(2500, () => {
      const contBtn = this.add.text(400, 480, 'Continue your story...', {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        color: CH.gold,
        fontStyle: 'italic',
      }).setOrigin(0.5).setAlpha(0).setInteractive({ useHandCursor: true });
      this.fateContainer.add(contBtn);

      this.tweens.add({ targets: contBtn, alpha: 1, duration: 500 });
      this.tweens.add({
        targets: contBtn, scaleX: 1.05, scaleY: 1.05,
        duration: 800, yoyo: true, repeat: -1,
      });

      contBtn.on('pointerdown', () => {
        // Store fate result
        this.variables.fateResult = options[winIndex].key || winIndex;
        this.variables.choices.push({
          sceneId: this.currentSceneId,
          choice: options[winIndex].text,
          goto: options[winIndex].goto,
          isFate: true,
        });

        // Fade out fate overlay
        this.tweens.add({
          targets: this.fateContainer,
          alpha: 0,
          duration: 600,
          onComplete: () => {
            this.fateContainer.removeAll(true);
            this.fateContainer.setVisible(false);
            this.saveProgress();
            this.advanceStory(options[winIndex].goto);
          },
        });
      });
    });
  }

  // ── Navigation ──

  onTap() {
    if (this.isTyping) {
      this.completeTypewriter();
      return;
    }
    if (this.waitingForInput) {
      this.waitingForInput = false;
      this.hideTapIndicator();
      this.advanceStory(this.pendingNext);
    }
  }

  advanceStory(nextId) {
    if (!nextId) {
      this.endChapter();
      return;
    }
    this.saveProgress();
    this.processScene(nextId);
  }

  endChapter() {
    this.dialogContainer.setVisible(false);
    this.exitAllCharacters();

    // Fade to black
    this.tweens.add({
      targets: this.transitionRect,
      alpha: 1,
      duration: 1500,
      onComplete: () => {
        this.time.delayedCall(2000, () => {
          this.cameras.main.fadeOut(1000);
          this.cameras.main.once('camerafadeoutcomplete', () => {
            this.scene.start('TitleScene');
          });
        });
      },
    });
  }

  // ── Save System ──

  saveProgress() {
    const save = {
      chapterId: this.storyData.id,
      sceneId: this.currentSceneId,
      variables: this.variables,
      timestamp: Date.now(),
    };
    try {
      localStorage.setItem('fables_save', JSON.stringify(save));
    } catch (e) { /* storage full */ }
  }

  loadProgress() {
    try {
      const raw = localStorage.getItem('fables_save');
      if (raw) {
        const save = JSON.parse(raw);
        this.variables = save.variables || this.variables;
        // Start from saved scene
        this.transitionRect.setAlpha(1);
        this.time.delayedCall(500, () => {
          this.processScene(save.sceneId || this.storyData.start);
        });
        return;
      }
    } catch (e) { /* corrupted save */ }
    this.startChapter();
  }
}
