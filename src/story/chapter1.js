// ═══════════════════════════════════════════════════════
//  CHAPTER 1: THE CRYSTAL THRONE — AWAKENING
//  A complete playable chapter with branching paths
// ═══════════════════════════════════════════════════════

export const chapter1 = {
  id: 'chapter1',
  title: 'The Crystal Throne',
  subtitle: 'Awakening',
  start: 'title_card',

  scenes: {

    // ── CHAPTER TITLE ──
    'title_card': {
      type: 'chapter_title',
      title: 'Chapter 1',
      subtitle: 'Awakening',
      background: 'black',
      mood: 'mystery',
      next: 'opening_1',
    },

    // ── OPENING NARRATION ──
    'opening_1': {
      type: 'narration',
      background: 'black',
      mood: 'mystery',
      text: 'In the kingdom of Valdris, where magic flows like rivers and shadows whisper secrets, two great houses have warred for a thousand years.',
      next: 'opening_2',
    },
    'opening_2': {
      type: 'narration',
      text: 'House Solara, keepers of the Crystal Throne, wield the light that burns away falsehood.',
      next: 'opening_3',
    },
    'opening_3': {
      type: 'narration',
      text: 'House Umbra, masters of the Shadow Court, command the darkness that reveals what light cannot.',
      next: 'opening_4',
    },
    'opening_4': {
      type: 'narration',
      text: 'Between them lies a prophecy, ancient as the stones themselves:',
      next: 'opening_5',
    },
    'opening_5': {
      type: 'narration',
      text: '"The one who bears both sun and shadow shall end the Long War — or end the world."',
      next: 'opening_6',
    },
    'opening_6': {
      type: 'narration',
      text: 'Tonight, in a forgotten forest clearing, that prophecy stirs.',
      next: 'awaken_1',
    },

    // ── THE AWAKENING ──
    'awaken_1': {
      type: 'narration',
      background: 'forest',
      mood: 'peaceful',
      text: 'Your eyes open to a canopy of ancient oaks. Sunlight filters through the leaves like scattered gold.',
      next: 'awaken_2',
    },
    'awaken_2': {
      type: 'narration',
      text: 'Your head throbs. Your memory is... nothing. A void where your past should be.',
      next: 'awaken_3',
    },
    'awaken_3': {
      type: 'narration',
      text: 'You sit up slowly. Your clothes are torn, your body aches. Dried leaves cling to your skin. How long have you been here?',
      next: 'awaken_4',
    },
    'awaken_4': {
      type: 'narration',
      mood: 'magic',
      text: 'Then you see it.',
      next: 'awaken_5',
    },
    'awaken_5': {
      type: 'narration',
      text: 'On the back of your left hand, a mark pulses with pale light — a pattern like intertwined sun and crescent moon, woven together in lines of silver and gold.',
      next: 'awaken_6',
    },
    'awaken_6': {
      type: 'thought',
      text: 'It shouldn\'t be there. You know that much. Even without your memories, you know this mark is not... natural.',
      next: 'mira_1',
    },

    // ── MEET MIRA ──
    'mira_1': {
      type: 'narration',
      mood: 'peaceful',
      text: 'A rustling in the undergrowth. A young woman emerges, arms full of freshly picked herbs, eyes wide with relief.',
      enter: [{ char: 'mira', side: 'left' }],
      next: 'mira_2',
    },
    'mira_2': {
      type: 'dialogue',
      character: 'mira',
      text: 'Finally awake! Three days I\'ve been watching over you, and you choose NOW to open your eyes — when I\'m elbow-deep in moonwort.',
      next: 'mira_3',
    },
    'mira_3': {
      type: 'narration',
      text: 'She sets down her herbs with practiced care and approaches you, studying your face with sharp green eyes.',
      next: 'mira_4',
    },
    'mira_4': {
      type: 'dialogue',
      character: 'mira',
      text: 'Don\'t try to stand yet. You were in rough shape when I found you. Do you know your name?',
      next: 'mira_5',
    },
    'mira_5': {
      type: 'narration',
      text: 'You search your memory. Nothing. Not even a name. The void is complete, terrifying in its emptiness.',
      next: 'mira_6',
    },
    'mira_6': {
      type: 'dialogue',
      character: 'mira',
      text: 'That\'s alright. We\'ll figure it out. I\'m Mira. I\'m an herbalist — well, an herbalist who\'s apparently also a nurse now.',
      next: 'mira_7',
    },
    'mira_7': {
      type: 'narration',
      text: 'Her smile is warm, genuine. But her eyes keep darting to the trees around you, scanning for something unseen.',
      next: 'mark_1',
    },

    // ── THE MARK ──
    'mark_1': {
      type: 'dialogue',
      character: 'mira',
      text: 'Can you move? We should probably—',
      mood: 'magic',
      next: 'mark_2',
    },
    'mark_2': {
      type: 'narration',
      text: 'She stops mid-sentence. Her gaze locks onto your left hand. The mark pulses brighter, as if responding to her attention.',
      next: 'mark_3',
    },
    'mark_3': {
      type: 'dialogue',
      character: 'mira',
      text: 'Where did you get that?',
      next: 'mark_4',
    },
    'mark_4': {
      type: 'narration',
      text: 'Her warmth drains away. Her face goes pale beneath the freckles.',
      next: 'mark_5',
    },
    'mark_5': {
      type: 'dialogue',
      character: 'mira',
      mood: 'tense',
      text: 'That mark... That\'s the Dual Sigil. I\'ve only seen it in old texts, in stories I thought were fairy tales.',
      next: 'mark_6',
    },
    'mark_6': {
      type: 'dialogue',
      character: 'mira',
      text: 'We need to move. Now.',
      next: 'choice_mark',
    },

    // ── CHOICE 1: THE MARK ──
    'choice_mark': {
      type: 'choice',
      prompt: 'How do you respond?',
      choices: [
        {
          text: '"What is this mark? Tell me everything."',
          goto: 'mark_curious_1',
          effects: { alignment: 1 },
        },
        {
          text: '"I trust you. Let\'s go."',
          goto: 'mark_trust_1',
          effects: { alignment: 0 },
        },
        {
          text: '"I\'m not going anywhere until you explain."',
          goto: 'mark_stubborn_1',
          effects: { alignment: -1 },
        },
      ],
    },

    // Branch A: Curious
    'mark_curious_1': {
      type: 'dialogue',
      character: 'mira',
      text: 'I\'ll explain on the way. Right now, both houses have scouts in these woods, and if they see that mark—',
      next: 'mark_curious_2',
    },
    'mark_curious_2': {
      type: 'dialogue',
      character: 'mira',
      text: 'Just trust me. You do not want to be found. Not yet. Not until you understand what you are.',
      next: 'mark_curious_3',
    },
    'mark_curious_3': {
      type: 'narration',
      text: 'Something in her voice — an urgency that borders on fear — convinces you. You pull yourself up and follow.',
      next: 'road_1',
    },

    // Branch B: Trust
    'mark_trust_1': {
      type: 'narration',
      text: 'You take her offered hand and pull yourself to your feet. The forest spins for a moment, then steadies.',
      next: 'mark_trust_2',
    },
    'mark_trust_2': {
      type: 'dialogue',
      character: 'mira',
      text: 'Good instincts. Questions later, survival now.',
      next: 'mark_trust_3',
    },
    'mark_trust_3': {
      type: 'narration',
      text: 'She smiles — brief, grateful — and leads you through the trees with the sure steps of someone who knows every root and stone.',
      next: 'road_1',
    },

    // Branch C: Stubborn
    'mark_stubborn_1': {
      type: 'dialogue',
      character: 'mira',
      text: 'You want explanations? Fine.',
      next: 'mark_stubborn_2',
    },
    'mark_stubborn_2': {
      type: 'dialogue',
      character: 'mira',
      text: 'That mark means you\'re the most important person in Valdris right now. It also means everyone in Valdris wants you dead or in chains.',
      next: 'mark_stubborn_3',
    },
    'mark_stubborn_3': {
      type: 'narration',
      mood: 'danger',
      text: 'A distant horn sounds through the trees. Mira\'s head snaps toward it.',
      next: 'mark_stubborn_4',
    },
    'mark_stubborn_4': {
      type: 'dialogue',
      character: 'mira',
      text: 'NOW will you move?',
      next: 'mark_stubborn_5',
    },
    'mark_stubborn_5': {
      type: 'narration',
      mood: 'tense',
      text: 'You move.',
      next: 'road_1',
    },

    // ── THE ROAD ── (Merged path)
    'road_1': {
      type: 'narration',
      background: 'forest',
      mood: 'peaceful',
      text: 'The forest deepens around you as Mira leads you along a narrow, winding path. Shafts of golden light cut through the canopy overhead.',
      next: 'road_2',
    },
    'road_2': {
      type: 'dialogue',
      character: 'mira',
      text: 'Valdris has been split for a thousand years. Two houses, one kingdom, and a war that never quite ends.',
      next: 'road_3',
    },
    'road_3': {
      type: 'dialogue',
      character: 'mira',
      text: 'House Solara holds the northern lands — the Crystal Throne, the Light Citadel. They believe in order, purity, control. Their king is old and his son, Prince Alder, is eager to prove himself.',
      next: 'road_4',
    },
    'road_4': {
      type: 'narration',
      text: 'She pushes aside a low branch, holding it for you as you pass.',
      next: 'road_5',
    },
    'road_5': {
      type: 'dialogue',
      character: 'mira',
      text: 'House Umbra rules the south from the Shadow Court. They value freedom, secrecy, and power earned — not inherited. Their leader calls herself Raven. Nobody knows her real name.',
      next: 'road_6',
    },
    'road_6': {
      type: 'dialogue',
      character: 'mira',
      mood: 'magic',
      text: 'The mark on your hand — the Dual Sigil — it\'s from an ancient prophecy. "The one who bears both sun and shadow will end the Long War."',
      next: 'road_7',
    },
    'road_7': {
      type: 'dialogue',
      character: 'mira',
      text: 'Or end the world. Prophecies are annoyingly vague like that.',
      next: 'road_8',
    },
    'road_8': {
      type: 'narration',
      text: 'You look at the mark on your hand. It pulses steadily, like a second heartbeat. Warm. Alive.',
      next: 'road_9',
    },
    'road_9': {
      type: 'thought',
      text: 'End the war... or end the world. No pressure.',
      next: 'road_10',
    },
    'road_10': {
      type: 'narration',
      text: 'The trees begin to thin. Through the gaps, you can see rooftops, smoke rising from chimneys, the distant clatter of a village.',
      next: 'village_1',
    },

    // ── THE VILLAGE ──
    'village_1': {
      type: 'narration',
      background: 'village',
      mood: 'neutral',
      exit: ['left'],
      text: 'You emerge into Crossroads Village — a cluster of weathered stone buildings where the north-south road meets the eastern trade route.',
      next: 'village_2',
    },
    'village_2': {
      type: 'narration',
      text: 'The tension hits you like a wall.',
      next: 'village_3',
    },
    'village_3': {
      type: 'narration',
      mood: 'tense',
      text: 'On the left side of the main square, Solara soldiers in golden armor patrol with rigid discipline. Their banner — a blazing sun — hangs from the tavern awning.',
      next: 'village_4',
    },
    'village_4': {
      type: 'narration',
      text: 'On the right, Umbra scouts in dark cloaks watch from the shadows of an alley. Their emblem — a crescent moon — is scratched into the stone of the well.',
      next: 'village_5',
    },
    'village_5': {
      type: 'narration',
      text: 'Between them, ordinary people move quickly, heads down, avoiding eye contact with either side. A village holding its breath.',
      next: 'village_6',
    },
    'village_6': {
      type: 'dialogue',
      character: 'mira',
      enter: [{ char: 'mira', side: 'left' }],
      text: 'Keep your hand hidden. And try not to look so... conspicuous.',
      next: 'village_7',
    },
    'village_7': {
      type: 'thought',
      text: 'You tuck your marked hand into your sleeve and try to blend in. It\'s harder than it sounds when you don\'t know who you\'re supposed to be.',
      next: 'incident_1',
    },

    // ── THE INCIDENT ──
    'incident_1': {
      type: 'narration',
      mood: 'danger',
      text: 'A commotion erupts near the market stalls.',
      next: 'incident_2',
    },
    'incident_2': {
      type: 'narration',
      text: 'A broad Solara merchant — red-faced, thick-armed — has seized the wrist of a small child. An Umbra refugee, judging by the moon pendant around their neck.',
      next: 'incident_3',
    },
    'incident_3': {
      type: 'dialogue',
      character: 'mira',
      text: 'Oh no...',
      next: 'incident_4',
    },
    'incident_4': {
      type: 'narration',
      text: '"Caught you stealing, shadow-rat!" the merchant bellows, shaking the child by the arm. "I\'ll have your hand for this!"',
      next: 'incident_5',
    },
    'incident_5': {
      type: 'narration',
      text: 'The child cries out — small, terrified, no more than eight years old.',
      next: 'incident_6',
    },
    'incident_6': {
      type: 'narration',
      text: 'The Solara soldiers watch but don\'t intervene. The Umbra scouts tense in the shadows but stay back. Nobody moves.',
      next: 'incident_7',
    },
    'incident_7': {
      type: 'dialogue',
      character: 'mira',
      text: 'Don\'t.',
      next: 'incident_8',
    },
    'incident_8': {
      type: 'narration',
      text: 'Her hand tightens on your arm. But the child\'s eyes find yours across the square — wide, pleading, desperate.',
      next: 'choice_incident',
    },

    // ── CHOICE 2: THE INCIDENT ──
    'choice_incident': {
      type: 'choice',
      prompt: 'What do you do?',
      choices: [
        {
          text: 'Intervene — step forward and help the child',
          goto: 'incident_intervene_1',
          effects: { alignment: 2 },
        },
        {
          text: 'Stay hidden — it\'s not worth the risk',
          goto: 'incident_hidden_1',
          effects: { alignment: -1 },
        },
        {
          text: 'Ask Mira — "Should we help?"',
          goto: 'incident_ask_1',
          effects: { alignment: 1 },
        },
      ],
    },

    // Branch A: Intervene
    'incident_intervene_1': {
      type: 'narration',
      text: 'You pull free of Mira\'s grip and stride forward into the square.',
      next: 'incident_intervene_2',
    },
    'incident_intervene_2': {
      type: 'dialogue',
      character: 'mira',
      text: 'Wait—!',
      next: 'incident_intervene_3',
    },
    'incident_intervene_3': {
      type: 'narration',
      text: 'You step between the merchant and the child. Your voice comes out steadier than you feel.',
      next: 'incident_intervene_4',
    },
    'incident_intervene_4': {
      type: 'narration',
      text: '"Let the child go."',
      next: 'incident_intervene_5',
    },
    'incident_intervene_5': {
      type: 'narration',
      text: 'The merchant sneers. "And who are you to tell me—"',
      next: 'incident_intervene_6',
    },
    'incident_intervene_6': {
      type: 'narration',
      mood: 'magic',
      text: 'The mark on your hand blazes to life. Pure white light spills between your fingers, so bright it casts shadows from the market stalls.',
      next: 'incident_intervene_7',
    },
    'incident_intervene_7': {
      type: 'narration',
      text: 'The merchant stumbles backward, releasing the child. The child runs. Every eye in the square turns to you.',
      next: 'incident_intervene_8',
    },
    'incident_intervene_8': {
      type: 'narration',
      text: 'Silence. Then whispers, spreading like fire through dry grass.',
      next: 'consequences_1',
    },

    // Branch B: Stay Hidden
    'incident_hidden_1': {
      type: 'narration',
      text: 'You press yourself against the wall, heart pounding. Mira is right. You can\'t risk exposure. Not for this.',
      next: 'incident_hidden_2',
    },
    'incident_hidden_2': {
      type: 'narration',
      text: 'The merchant shakes the child roughly. An older woman — perhaps a grandmother — rushes forward from the crowd and throws a handful of coins at his feet.',
      next: 'incident_hidden_3',
    },
    'incident_hidden_3': {
      type: 'narration',
      text: '"Take it!" she cries. "Take the money and let the child go!"',
      next: 'incident_hidden_4',
    },
    'incident_hidden_4': {
      type: 'narration',
      text: 'The merchant snatches the coins, counts them, and shoves the child away with a grunt.',
      next: 'incident_hidden_5',
    },
    'incident_hidden_5': {
      type: 'narration',
      mood: 'magic',
      text: 'Your mark throbs beneath your sleeve. It feels... wrong. A deep, uncomfortable heat. Like it\'s judging you.',
      next: 'incident_hidden_6',
    },
    'incident_hidden_6': {
      type: 'narration',
      text: 'Mira watches you carefully but says nothing. Sometimes silence says enough.',
      next: 'consequences_1',
    },

    // Branch C: Ask Mira
    'incident_ask_1': {
      type: 'dialogue',
      character: 'mira',
      text: '...',
      next: 'incident_ask_2',
    },
    'incident_ask_2': {
      type: 'narration',
      text: 'You look at Mira. "Should we help?"',
      next: 'incident_ask_3',
    },
    'incident_ask_3': {
      type: 'dialogue',
      character: 'mira',
      text: 'If you use that mark, everyone will see. We\'ll be hunted before nightfall.',
      next: 'incident_ask_4',
    },
    'incident_ask_4': {
      type: 'narration',
      text: 'She pauses, watching the child struggle. Her jaw tightens.',
      next: 'incident_ask_5',
    },
    'incident_ask_5': {
      type: 'dialogue',
      character: 'mira',
      text: 'But... some things matter more than staying hidden.',
      next: 'incident_ask_6',
    },
    'incident_ask_6': {
      type: 'narration',
      text: 'She steps forward, pulling a small leather purse from her belt.',
      next: 'incident_ask_7',
    },
    'incident_ask_7': {
      type: 'dialogue',
      character: 'mira',
      text: 'Merchant! I\'ll pay the child\'s debt. Whatever they took — double.',
      next: 'incident_ask_8',
    },
    'incident_ask_8': {
      type: 'narration',
      text: 'She throws the purse. The merchant catches it, weighs it in his palm, and shoves the child away.',
      next: 'incident_ask_9',
    },
    'incident_ask_9': {
      type: 'narration',
      mood: 'magic',
      text: 'The mark on your hand pulses gently — warm, approving. Mira catches your eye.',
      next: 'incident_ask_10',
    },
    'incident_ask_10': {
      type: 'dialogue',
      character: 'mira',
      text: 'You asked. That means you cared enough to ask. That matters.',
      next: 'consequences_1',
    },

    // ── CONSEQUENCES ── (Merged path)
    'consequences_1': {
      type: 'narration',
      mood: 'magic',
      text: 'As you try to move through the square, the mark on your hand flares again — brighter this time, visible even through your sleeve.',
      next: 'consequences_2',
    },
    'consequences_2': {
      type: 'narration',
      text: 'This time, it\'s not just light. A deep, harmonic note resonates from it — like a bell struck inside your bones — and every voice in the square falls silent.',
      next: 'consequences_3',
    },
    'consequences_3': {
      type: 'narration',
      mood: 'danger',
      text: 'Every head turns.',
      next: 'consequences_4',
    },
    'consequences_4': {
      type: 'narration',
      text: 'The Solara soldiers reach for their swords. The Umbra scouts emerge from the shadows. All eyes are on you.',
      next: 'consequences_5',
    },
    'consequences_5': {
      type: 'dialogue',
      character: 'mira',
      text: 'Oh no. Oh no no no...',
      next: 'consequences_6',
    },
    'consequences_6': {
      type: 'narration',
      text: 'She seizes your wrist and pulls you into a narrow alley between two buildings. Your heart hammers against your ribs.',
      next: 'consequences_7',
    },
    'consequences_7': {
      type: 'dialogue',
      character: 'mira',
      text: 'They\'ve all seen it now. Both sides. This is exactly what I was afraid of.',
      next: 'messengers_1',
    },

    // ── TWO MESSENGERS ──
    'messengers_1': {
      type: 'narration',
      mood: 'tense',
      text: 'Before you can run, the alley is blocked.',
      exit: ['left'],
      next: 'messengers_2',
    },
    'messengers_2': {
      type: 'narration',
      text: 'From one end, a tall figure in gleaming armor steps into view. A crimson cape, a blazing sun crest on his breastplate. Stern face, honest eyes.',
      enter: [{ char: 'thorne', side: 'right' }],
      next: 'messengers_3',
    },
    'messengers_3': {
      type: 'dialogue',
      character: 'thorne',
      text: 'I am Captain Thorne of the Solara Guard. That mark on your hand — the Dual Sigil — it belongs to the Crystal Throne.',
      next: 'messengers_4',
    },
    'messengers_4': {
      type: 'narration',
      text: 'From the other end, a figure materializes from the darkness itself — slim, silver-cloaked, face hidden behind a pale mask.',
      enter: [{ char: 'whisper', side: 'left' }],
      next: 'messengers_5',
    },
    'messengers_5': {
      type: 'dialogue',
      character: 'whisper',
      text: 'And I am Whisper. The Shadow Court has waited centuries for the bearer of that Sigil.',
      next: 'messengers_6',
    },
    'messengers_6': {
      type: 'dialogue',
      character: 'thorne',
      text: 'Come with me to the Light Citadel. We can protect you. We can help you understand what you are.',
      next: 'messengers_7',
    },
    'messengers_7': {
      type: 'dialogue',
      character: 'whisper',
      text: 'Come with me to the Shadow Court. We can teach you to use your power. No chains, no cages — just truth.',
      next: 'messengers_8',
    },
    'messengers_8': {
      type: 'narration',
      text: 'They eye each other with barely contained hostility. The air between them crackles with unspoken threats.',
      next: 'messengers_9',
    },
    'messengers_9': {
      type: 'dialogue',
      character: 'mira',
      enter: [{ char: 'mira', side: 'left' }],
      exit: ['left'],
      text: 'This is your choice. I can\'t make this one for you.',
      next: 'messengers_10',
    },
    'messengers_10': {
      type: 'narration',
      text: 'She pauses, then looks up at you with something you haven\'t seen in her eyes before — hope, or maybe fear.',
      next: 'messengers_11',
    },
    'messengers_11': {
      type: 'dialogue',
      character: 'mira',
      text: 'Actually... maybe it shouldn\'t be just your choice.',
      next: 'fate_point',
    },

    // ── 🎭 FATE POINT ──
    'fate_point': {
      type: 'fate',
      mood: 'mystery',
      text: 'Both kingdoms want you. Your friends must decide your path.',
      question: 'Both kingdoms want you. Which path will fate choose?',
      options: [
        {
          text: '☀️  Go with House Solara — into the light',
          key: 'solara',
          goto: 'solara_1',
        },
        {
          text: '🌙  Go with House Umbra — into the shadows',
          key: 'umbra',
          goto: 'umbra_1',
        },
      ],
      weights: [1, 1],
    },

    // ── SOLARA PATH ──
    'solara_1': {
      type: 'narration',
      mood: 'warm',
      exit: ['left'],
      text: 'You turn to Captain Thorne.',
      next: 'solara_2',
    },
    'solara_2': {
      type: 'narration',
      text: '"I\'ll go with you."',
      next: 'solara_3',
    },
    'solara_3': {
      type: 'dialogue',
      character: 'thorne',
      text: 'You\'ve made the right choice. The Crystal Throne will protect you. On my honor as a knight of—',
      next: 'solara_4',
    },
    'solara_4': {
      type: 'narration',
      mood: 'danger',
      text: 'A crossbow bolt buries itself in the wall, inches from your head. Stone chips sting your face.',
      next: 'solara_5',
    },
    'solara_5': {
      type: 'narration',
      text: 'Umbra soldiers — a dozen at least — pour from the rooftops like shadows given form.',
      next: 'solara_6',
    },
    'solara_6': {
      type: 'dialogue',
      character: 'whisper',
      exit: ['left'],
      text: 'I\'m afraid leaving wasn\'t one of the options.',
      next: 'solara_7',
    },
    'solara_7': {
      type: 'narration',
      text: 'Thorne draws his sword in a single fluid motion. The blade catches the light and blazes like a second sun.',
      next: 'solara_8',
    },
    'solara_8': {
      type: 'dialogue',
      character: 'thorne',
      text: 'RUN! Get behind me — NOW!',
      next: 'cliffhanger_1',
    },

    // ── UMBRA PATH ──
    'umbra_1': {
      type: 'narration',
      mood: 'mystery',
      exit: ['right'],
      text: 'You turn to Whisper.',
      next: 'umbra_2',
    },
    'umbra_2': {
      type: 'narration',
      text: '"I\'ll go with you."',
      next: 'umbra_3',
    },
    'umbra_3': {
      type: 'dialogue',
      character: 'whisper',
      text: 'Wise choice. The shadows welcome—',
      next: 'umbra_4',
    },
    'umbra_4': {
      type: 'narration',
      mood: 'danger',
      text: 'The crash of armored boots. Solara soldiers flood the alley entrance, shields locked, swords drawn. A wall of golden steel.',
      next: 'umbra_5',
    },
    'umbra_5': {
      type: 'dialogue',
      character: 'thorne',
      exit: ['right'],
      text: 'The Dual Sigil belongs to the light! I won\'t let you take them into the darkness!',
      next: 'umbra_6',
    },
    'umbra_6': {
      type: 'narration',
      text: 'Whisper\'s form flickers — solid one moment, translucent the next — like smoke given shape.',
      next: 'umbra_7',
    },
    'umbra_7': {
      type: 'dialogue',
      character: 'whisper',
      text: 'Then you\'ll have to catch us. Hold on tight.',
      next: 'umbra_8',
    },
    'umbra_8': {
      type: 'narration',
      text: 'A hand — cold as moonlight — grips yours, and the world dissolves into shadow.',
      next: 'cliffhanger_1',
    },

    // ── CLIFFHANGER ── (Merged ending)
    'cliffhanger_1': {
      type: 'narration',
      background: 'night',
      mood: 'mystery',
      exitAll: true,
      text: 'As you flee through the chaos of Crossroads Village, the mark on your hand burns like a star caught beneath your skin.',
      next: 'cliffhanger_2',
    },
    'cliffhanger_2': {
      type: 'narration',
      text: 'Behind you, the sounds of battle — steel on steel, shouts and screams. Ahead, an unknown road stretching into darkness.',
      next: 'cliffhanger_3',
    },
    'cliffhanger_3': {
      type: 'narration',
      text: 'You don\'t know who you are. You don\'t know what this mark means. You don\'t know who to trust.',
      next: 'cliffhanger_4',
    },
    'cliffhanger_4': {
      type: 'narration',
      text: 'But one thing is certain:',
      next: 'cliffhanger_5',
    },
    'cliffhanger_5': {
      type: 'narration',
      mood: 'danger',
      text: 'They won\'t let you go that easily.',
      next: 'ending_1',
    },
    'ending_1': {
      type: 'narration',
      background: 'black',
      mood: 'mystery',
      text: '...',
      next: 'ending_2',
    },
    'ending_2': {
      type: 'narration',
      text: 'TO BE CONTINUED',
      next: 'ending_3',
    },
    'ending_3': {
      type: 'narration',
      text: 'Chapter 2: The Divide — Coming Soon',
      next: null,
    },
  },
};
