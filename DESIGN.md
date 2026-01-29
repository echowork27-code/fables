# Fables — Social Story RPG for Telegram
## "Your friends write your fate"

---

## 🎯 One-Line Pitch
An interactive story game inside Telegram where your choices shape the narrative — and your friends' votes change your destiny.

---

## 🧠 Core Concept

**Think:** Episode/Choices meets Bandersnatch meets Telegram social.

Players read through beautifully presented story chapters with branching decisions. At critical "Fate Points," the decision isn't yours alone — it gets sent to your friends (or a Telegram group) as a poll. The majority vote determines your path.

This creates:
- **Emotional investment** — you care about the outcome
- **Social virality** — friends MUST open the app to vote
- **Retention** — weekly chapters = serialized TV show habit
- **FOMO** — miss a vote and your friend's story goes sideways

---

## 📱 User Flow

### First Open
1. Telegram Mini App opens → atmospheric title screen
2. "Choose Your First Story" → genre selection (Fantasy, Mystery, Romance)
3. Brief character creation (name, avatar style, personality trait)
4. Chapter 1 begins immediately

### Core Loop (Daily/Weekly)
```
Read Chapter → Make Choices → Hit Fate Point → Share to Friends
    ↑                                              ↓
    ← ← ← Wait for Votes → Story Branches → ← ← ←
                    ↓
         Friends open app to vote (viral loop)
```

### Session Flow
1. Open app → "Chapter 3 is ready!" or "2 friends need your vote"
2. Read story panels (text + character art + mood backgrounds)
3. Make personal choices at decision points
4. At Fate Points → poll sent to chosen friends / group
5. While waiting → read side stories, check friend stories, vote on others
6. Notification when votes are in → story continues

---

## 📖 Story Engine

### Structure
- **Saga** — A complete story (e.g., "The Crystal Throne") — 10-20 chapters
- **Chapter** — One session (~5-10 minutes read) — released weekly
- **Scene** — A narrative beat with text, characters, mood
- **Choice** — Player decision (2-4 options)
- **Fate Point** — Social decision (poll sent to friends)
- **Branch** — Story fork based on choices/votes

### Choice Types
| Type | Description | Mechanic |
|------|-------------|----------|
| **Personal** | Only you decide | Instant, shapes personality |
| **Fate Point** | Friends vote | Poll to 3-5 friends, 24h timer |
| **Group Fate** | Telegram group votes | Poll in a group chat, majority wins |
| **Timed** | Decide in 30 seconds | Pressure choice, no going back |
| **Hidden** | Choice matters later | Seems minor, big consequences later |

### Branching Model
- Not fully branching (exponential explosion) 
- "Braided" narrative — branches reconverge but with different context/relationships
- Key variables tracked: relationships, reputation, items, alignment (light/dark)
- Same plot beats, different flavor text + character reactions based on history
- 3-4 major endings per saga

### First Saga: "The Crystal Throne" (Fantasy)
**Premise:** You wake up in a magical kingdom with no memory. A war is brewing between two royal houses. Both sides want you — because you carry a mark that could tip the balance.

**Characters:**
- **You** — The Marked One (amnesiac protagonist)
- **Prince Alder** — Noble but naive heir to House Solara (light kingdom)
- **Raven** — Charismatic rebel leader of House Umbra (shadow kingdom)
- **Mira** — Your guide, a street-smart herbalist with secrets
- **The Oracle** — Enigmatic seer who speaks in riddles
- **Captain Thorne** — Loyal knight, torn between duty and morality
- **Whisper** — A shapeshifter who serves whoever's winning

**Chapter 1 beats:**
1. Wake up in a forest clearing, a voice calling your name
2. Meet Mira, who's been looking for you
3. Reach a crossroads village — tension between the two houses
4. **Choice:** Help a House Solara merchant OR a House Umbra refugee
5. Discover the mark on your hand glowing
6. Both houses send messengers inviting you
7. **FATE POINT:** Friends vote — go with Solara or Umbra?
8. Cliffhanger: whoever you didn't choose sends soldiers after you

---

## 🎨 Visual Design

### Story Presentation
- Full-screen panels with atmospheric backgrounds
- Text appears with typewriter effect (tappable to skip)
- Character portraits slide in during dialogue (left/right positioning)
- Mood lighting changes (warm gold for safety, cold blue for danger, red for conflict)
- Particle effects: floating embers, rain, snow, magic sparkles
- Screen shake on dramatic moments
- Fade transitions between scenes

### Art Style (Procedural)
- Characters: Stylized silhouettes with colored accents (think Florence game)
- Backgrounds: Layered gradient scenes with simple geometric shapes
- UI: Clean, book-inspired (parchment textures, serif fonts, gold accents)
- Color palettes per mood:
  - Peaceful: warm yellows, soft greens, cream
  - Danger: deep reds, dark grays, amber
  - Mystery: deep purples, silver, midnight blue
  - Romance: soft pinks, rose gold, warm whites

### Character Visual System
- Each character has a signature color + silhouette shape
- Emotions shown through: color shifts, posture changes, particle effects
- Simple but memorable — like a book cover illustration

---

## 🔗 Social Mechanics

### Fate Points (Core Viral Loop)
1. Player hits a Fate Point in their story
2. Selects 3-5 friends (or a Telegram group) to vote
3. Friends receive a Telegram message: "🎭 Anna needs your vote! In 'The Crystal Throne', she must choose: Trust Prince Alder or Follow Raven into the shadows?"
4. Friends tap → mini app opens → they vote (even if they don't play the game)
5. After 24h or all votes in → story continues based on majority
6. Friends see the outcome → "Your vote sent Anna into the shadows... 😈"

### Friend Stories
- See a feed of friends' story progress
- "Anna just finished Chapter 5 — she chose the dark path"
- No spoilers — just tone/mood hints
- Compare story stats: "You and Anna made the same choice 70% of the time"

### Group Chapters (Special Events)
- Monthly group events: a chapter where an ENTIRE Telegram group reads together
- Everyone in the group makes choices, majority rules
- Creates group discussion and debate
- "The group chose to betray the Oracle! 47 voted betray, 23 voted trust"

### Leaderboard / Social Stats
- "Story Alignment" — light vs dark spectrum based on choices
- "Fate Influence" — how often your votes matched the winning side
- "Chapter Streak" — consecutive weeks reading
- "Social Reach" — how many people you've pulled into Fate votes

---

## 💰 Monetization

### Free Tier
- 1 free story saga at a time
- 1 chapter per week
- 3 Fate Points per chapter (basic)
- Standard character appearance

### Premium (Telegram Stars / TON)
1. **Early Access** — Read next chapter 3 days early (⭐ 50/chapter)
2. **Premium Choices** — Unlock a secret 3rd/4th option at key moments (⭐ 30)
3. **Rewind** — Redo one choice you regret (⭐ 20, limited)
4. **Character Skins** — Custom avatar styles, portrait frames (⭐ 10-100)
5. **Story Packs** — Unlock additional sagas (Romance, Thriller, Sci-Fi) (⭐ 200/saga)
6. **Fate Override** — Overrule the friend vote ONCE per saga (⭐ 100) — controversial but people WILL buy it
7. **Ad-free** — Remove any interstitial prompts (⭐ 500/month)

### Creator Economy (Phase 2)
- Let users WRITE and publish their own stories
- Story creation tool inside the app
- Revenue share on reads/purchases
- This makes the content scale infinitely
- Anna's content strategy background = perfect for curating quality

---

## 🛠 Technical Architecture

### Frontend (Telegram Mini App)
- **Phaser 3** for rich visual presentation (parallax, particles, transitions)
- **Scenes:**
  - TitleScene — Main menu, story selection
  - StoryScene — The reading/playing experience
  - ChoiceScene — Decision overlay with options
  - FateScene — Social voting screen
  - ProfileScene — Player stats, inventory, friends
  - FeedScene — Friend story activity
  - LibraryScene — Browse available stories

### Backend (Required for social features)
- **Cloudflare Workers** or **Supabase** — lightweight, free tier
- Story content served as JSON
- Player state: choices, progress, relationships
- Fate Point polls: create poll → notify friends → collect votes → resolve
- Friend graph: who voted for whom

### Data Model
```
Player {
  telegramId, name, avatar,
  activeStories: [{ sagaId, chapterProgress, choices[], variables{} }],
  friends: [telegramId],
  stats: { alignment, streaks, influence }
}

FatePoll {
  id, playerId, sagaId, chapterId, sceneId,
  question, options[],
  voters: [{ odId, vote, timestamp }],
  result, resolvedAt, expiresAt
}

Story/Saga {
  id, title, genre, coverArt,
  chapters: [{ id, scenes[], releaseDate }]
}

Scene {
  id, type: 'narration'|'dialogue'|'choice'|'fate',
  text, character, mood, background,
  choices?: [{ text, nextSceneId, effects{} }],
  fateConfig?: { question, options[], timeout }
}
```

### Telegram Bot Integration
- Bot sends chapter notifications: "📖 Chapter 4 of The Crystal Throne is live!"
- Bot sends Fate vote requests: "🎭 Your friend needs your vote!"
- Bot sends results: "The votes are in! See what happened..."
- Inline buttons for quick voting without opening the mini app

---

## 🚀 MVP Scope (Phase 1 — 2-3 weeks)

### Must Have
- [ ] Story presentation engine (text, characters, backgrounds, transitions)
- [ ] Choice system (personal choices, branching)
- [ ] Fate Point system (share to friends, collect votes)
- [ ] Chapter 1-3 of "The Crystal Throne"
- [ ] Player profile with choice history
- [ ] Basic character visuals (silhouettes with colors)
- [ ] Atmospheric backgrounds and mood system
- [ ] Save/load progress (localStorage + optional cloud)
- [ ] Telegram integration (name, haptics, notifications)

### Nice to Have (Phase 1.5)
- [ ] Friend story feed
- [ ] Character relationship tracking
- [ ] Sound effects / ambient audio
- [ ] Premium choices (Stars integration)
- [ ] Chapter 4-6 content

### Phase 2 (Month 2-3)
- [ ] Multiple sagas (Romance, Mystery genres)
- [ ] Group chapters for Telegram groups
- [ ] Story creator tool
- [ ] TON wallet integration
- [ ] Leaderboards and social stats

---

## 📊 Success Metrics
- **D1 Retention:** >40% (story cliffhanger should drive this)
- **D7 Retention:** >25% (weekly chapter cadence)
- **Viral Coefficient:** >1.2 (each player brings 1.2 new players via Fate votes)
- **Avg Session:** 5-10 minutes (one chapter)
- **Conversion:** 5-8% to any premium purchase

---

## 🎭 Why This Wins

1. **Content is king** — and Anna can write it
2. **Social by design** — not bolted-on social, the game IS social
3. **Low technical complexity** — text + choices + polls, not physics engines
4. **Infinite content** — creator economy in Phase 2
5. **Proven model** — Episode/Choices do $200M+, but Telegram has zero competition
6. **Telegram-native** — uses bot notifications, groups, inline buttons, Stars
7. **Weekly habit** — serialized content creates TV-show-level anticipation

---

*"In a world of tap-to-earn clones, be the story people can't stop talking about."*
