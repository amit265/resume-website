export const EXPOSURE_LADDER = [
  { stage: 1, label: "Voice Only", subtitle: "Private recordings" },
  { stage: 2, label: "Clean English VO", subtitle: "Studio sound & flow" },
  { stage: 3, label: "Faceless Reels", subtitle: "Screen & B-roll" },
  { stage: 4, label: "Hands & Side", subtitle: "Partial reveal" },
  { stage: 5, label: "3s Face Hook", subtitle: "Micro-camera bursts" },
  { stage: 6, label: "Talking Head", subtitle: "Calm 60s delivery" },
];

export const PRE_RECORD_RITUAL = [
  "Silence notifications & close your door so your brain knows nobody is watching.",
  "Sit or stand tall, roll shoulders back, drop jaw slightly.",
  "Do 3 slow breaths: inhale 4s (belly expands), exhale 6s (longer exhale calms nerves).",
  "Hum a gentle 'Vvvv' glide up and down for 10 seconds to loosen vocal cords.",
  "Drink one sip of room-temperature water (skip cold water or milk right before recording).",
  "Record a 15-second throwaway take ('Testing 1-2, this take goes in the trash') and delete it.",
];

export const HOOK_FORMULAS = [
  {
    id: "mistake",
    category: "Mistake Hook",
    template: "I wasted [X hours/months] doing [common habit] wrong—until I tried this one switch.",
    example: "I wasted two weeks debugging React Native lag—until I changed one FlatList prop.",
  },
  {
    id: "curiosity",
    category: "Quiet Curiosity",
    template: "Most people don’t realize [surprising fact] happens when you [simple action].",
    example: "Most people don’t realize your phone mic sounds 3x better if you stop talking straight into it.",
  },
  {
    id: "contrarian",
    category: "Calm Contrarian",
    template: "You don’t need [expensive/loud thing] to [desired result]. Here’s what actually works.",
    example: "You don’t need to be loud on camera to make Reels people actually watch to the end.",
  },
  {
    id: "mini-story",
    category: "Micro-Story",
    template: "Last [time], I tried [small experiment]. Here’s what happened in 30 seconds.",
    example: "Last week, I recorded 5 voiceovers inside my wardrobe. Here’s the before and after.",
  },
  {
    id: "step-promise",
    category: "Clear Promise",
    template: "Here is the exact [3-step / 60-second] setup I use to [solve specific problem].",
    example: "Here is the exact 3-step setup I use to film clean English Shorts with just a phone.",
  },
];

export const SCRIPT_TEMPLATE_REEL = `[0–3s HOOK — 1 punchy sentence, zero "Hey guys"]
Most introverts hate recording their voice—until they fix this one mindset shift.

[3–35s BODY — 3 short bullet ideas, speak like a calm voice note to 1 friend]
• Point 1: You're not imagining it. Your voice sounds weird because you normally hear it through your skull bones, not just air.
• Point 2: Pretend you're sending a WhatsApp audio note to one close friend, not performing for a crowd.
• Point 3: Do a 15-second throwaway take first and delete it. It breaks the red-light freeze instantly.

[35–45s LOOP / CTA — 1 calm sentence]
Try one throwaway take tonight—and save this for the next time you hit record.`;

export const GEAR_AND_TOOLS = [
  {
    tier: "Free / Zero Budget",
    items: [
      { name: "Phone Rear Camera (1x lens)", purpose: "Always sharper than selfie cam; lock AE/AF & shoot 9:16." },
      { name: "Window Daylight", purpose: "Face directly toward a window during daytime for soft, flattering light." },
      { name: "CapCut / VN Editor", purpose: "Fast mobile cutting, jump cuts, and clean auto-captions." },
      { name: "Adobe Podcast Enhance (Web)", purpose: "One-click AI cleanup to remove room echo & background hiss." },
      { name: "Audacity (Desktop)", purpose: "Free voiceover recording, noise reduction, and gentle compression." },
    ],
  },
  {
    tier: "Optional Smart Upgrades",
    items: [
      { name: "Wired Lavalier Mic (e.g., Boya BY-M1)", purpose: "Huge jump in English clarity over the phone's built-in mic." },
      { name: "Simple Phone Tripod (~₹400–₹800)", purpose: "Hands-free eye-level framing for stable Reels/Shorts." },
      { name: "Mini Wireless Clip Mic (Fifine / Hollyland / DJI)", purpose: "Cable-free freedom once you start filming standing or walking." },
      { name: "Small Key Light / Softbox", purpose: "Consistent evening lighting placed 45° to the side, slightly above eye level." },
    ],
  },
];

export const CONTENT_MODULES = [
  {
    id: 1,
    number: "01",
    phase: "Phase 1 • Zero Camera",
    title: "Breaking the Voice Barrier",
    tagline: "Desensitize 'red-light fever' and the cringe of hearing your own English voice—completely in private.",
    duration: "Self-paced • 7 practice tasks",
    comfortLevel: "Very Low Pressure (Private Audio Only)",
    goal: "Teach your nervous system that hitting Record and hearing your own voice playback is safe, normal, and boring—not a performance.",
    lessons: [
      {
        title: "Why you hate your recorded voice (Voice Confrontation Effect)",
        body: "When you speak, you hear your voice through two paths: air AND bone conduction through your skull, which adds warm low bass. A microphone only hears air. That's why playback sounds thinner or unfamiliar at first—not because your voice is bad, just because it's unfamiliar. Exposure rewires this in ~20–50 short listens.",
      },
      {
        title: "The Coffee-Date Rule (1 Person, Not a Crowd)",
        body: "Introverts freeze when imagining thousands of strangers judging them. Never speak to 'you guys' or 'everyone.' Picture one close, supportive friend sitting across a table and send them a calm 45-second English voice note.",
      },
      {
        title: "The Throwaway Take Ritual",
        body: "Your heart rate spikes right before the first take because your brain thinks the stage curtain just opened. Always press record, say nonsense or laugh for 15 seconds, and immediately delete it. Your real take becomes Take #2—much calmer.",
      },
      {
        title: "Posture & Diaphragmatic Breath",
        body: "Shyness pulls your shoulders up and tightens your throat, making your voice sound higher and rushed. Drop your shoulders, breathe low into your belly (4s in, 6s out), and speak from a relaxed chest.",
      },
    ],
    tasks: [
      {
        id: "m1-t1",
        title: "15-Second Throwaway Take",
        time: "2 min",
        instruction: "Open your phone Voice Recorder. Hit record, say 'This take is going straight to the trash, testing 1-2-3, the fan is humming,' then delete it immediately. Notice how the tension drops.",
      },
      {
        id: "m1-t2",
        title: "Passive Exposure Read (Chores Test)",
        time: "5 min",
        instruction: "Read any calm English article paragraph for 60 seconds into Voice Recorder. Put on headphones and listen back while folding clothes, making tea, or walking. Do NOT critique it—treat it like a stranger's podcast.",
      },
      {
        id: "m1-t3",
        title: "The 'V' Humming Warmup",
        time: "3 min",
        instruction: "Lightly touch upper teeth to lower lip and hum a 'Vvvv' gliding from low pitch to high and back down 5 times. Record 20 seconds before and after—notice the extra warmth and ease.",
      },
      {
        id: "m1-t4",
        title: "Voice Note to One Imaginary Friend",
        time: "5 min",
        instruction: "Pick a simple topic you genuinely like (an app, movie, book, or coding tip). Record a 45-second English explanation as if texting a close friend. No script, no pressure.",
      },
      {
        id: "m1-t5",
        title: "Slow-Motion Pacing Drill",
        time: "4 min",
        instruction: "Read 5 short English sentences at 70% of your normal speed, inserting a full 1-second silent pause at every period. Notice how calm, clear, and authoritative pauses feel.",
      },
      {
        id: "m1-t6",
        title: "3-Day Mini Voice Diary (Private)",
        time: "3 min/day",
        instruction: "For 3 separate sessions, record 60 seconds describing one thing you learned or built today in simple English. Save them in a private folder called 'Vault'—never upload them.",
      },
      {
        id: "m1-t7",
        title: "Neutral Listener Playback",
        time: "5 min",
        instruction: "Pick your least-favorite take from above and listen with one objective question: 'Can I understand every word clearly?' Write 1 thing that already sounds good in your module notes below.",
      },
    ],
    proTip: "Never try to fix your voice in the same session you record it. Separate 'Creator Mode' (recording) from 'Editor Mode' (listening back 10 minutes later or the next day).",
  },
  {
    id: 2,
    number: "02",
    phase: "Phase 2 • Studio Voice",
    title: "Clean Audio & Natural Spoken English",
    tagline: "Turn quiet room recordings into crisp, warm English voiceovers without sounding robotic.",
    duration: "Self-paced • 7 practice tasks",
    comfortLevel: "Low Pressure (Audio Only)",
    goal: "Eliminate echo, filler words, and 'textbook reading' tone so your English voice sounds natural, clear, and effortless on Instagram Reels & YouTube Shorts.",
    lessons: [
      {
        title: "Acoustics Beat Expensive Microphones",
        body: "Bare walls bounce sound waves back into your mic (hallway echo). Recording facing a curtain, bed, bookshelf, or standing inside an open clothes wardrobe absorbs echo instantly—for free. Turn off ceiling fans while recording a 45-second take.",
      },
      {
        title: "The Grocery-List Scripting Method",
        body: "Word-for-word scripts make shy speakers sound stiff like a school presentation. Instead, write 3–5 tiny bullet points (2–5 words each) plus your opening hook sentence. Talk naturally from bullet to bullet.",
      },
      {
        title: "Mic Distance & Off-Axis Angle",
        body: "Keep your phone or mic about 6–8 inches (one hand-span) away and slightly angled to the side of your mouth (45°). Talking slightly past the mic prevents harsh 'P' and 'B' wind pops (plosives).",
      },
      {
        title: "Simple Post-Processing Warmth",
        body: "Completely dry raw phone audio sounds harsh to your own ears. Running it through Adobe Podcast Enhance (low strength, ~35–50%) or adding gentle compression + EQ in Audacity gives instant broadcast warmth.",
      },
    ],
    tasks: [
      {
        id: "m2-t1",
        title: "Echo A/B Room Test",
        time: "5 min",
        instruction: "Record the exact same 15-second English sentence (1) in the middle of an empty room, and (2) facing open curtains/clothes/bedding with the fan off. Listen with headphones to hear your best 'free studio' spot.",
      },
      {
        id: "m2-t2",
        title: "Mic Angle & Pop Test",
        time: "4 min",
        instruction: "Say 'People build better products slowly' directly into the mic, then 45° off-axis at 1 hand-span away. Lock in the angle with zero air pops.",
      },
      {
        id: "m2-t3",
        title: "Scripted vs. Grocery-List Test",
        time: "8 min",
        instruction: "Explain a 30-second tip twice: first reading every word verbatim, then using only 3 tiny bullet points. Compare which version sounds more alive and natural.",
      },
      {
        id: "m2-t4",
        title: "Filler-Word Audit",
        time: "5 min",
        instruction: "Record 60 seconds unscripted about your favorite app or project. Count every 'um', 'uh', 'like', 'basically', or 'actually'. Re-record and replace each filler with a calm silent pause.",
      },
      {
        id: "m2-t5",
        title: "The +20% Energy Calibration",
        time: "5 min",
        instruction: "Record one 30-second hook at normal relaxed energy, then re-record it smiling slightly with 20% more energy (imagine you're genuinely excited to share a shortcut). Compare playback—it won't sound loud, it'll sound engaging.",
      },
      {
        id: "m2-t6",
        title: "1-Click Audio Polish Pass",
        time: "7 min",
        instruction: "Take your best 30–45s raw voiceover and run it through Adobe Podcast Enhance (or Audacity Normalize + Compressor). Save the before/after so you hear how pro your voice can sound.",
      },
      {
        id: "m2-t7",
        title: "Read-Aloud Enunciation Drill",
        time: "5 min",
        instruction: "Record 4 punchy English sentences crisp enough that someone watching on a noisy train with phone speakers could catch every consonant cleanly.",
      },
    ],
    proTip: "Short, crisp English sentences beat complex vocabulary every time. If a word trips your tongue, swap it for a simpler word you use in daily life.",
  },
  {
    id: 3,
    number: "03",
    phase: "Phase 3 • Faceless Reels",
    title: "Faceless Short-Form Mastery (Screen & B-Roll)",
    tagline: "Ship real, watchable 30–60s English Reels & Shorts with zero face on camera.",
    duration: "Self-paced • 7 practice tasks",
    comfortLevel: "Moderate (Publish Faceless First)",
    goal: "Master hooks, visual pacing, editing, and auto-captions—and publish your first real faceless Reel/Short to break the 'never posted' seal.",
    lessons: [
      {
        title: "The 3-Part Reels/Shorts Blueprint",
        body: "0–3s HOOK: Call out a problem, curiosity, or bold takeaway (skip 'Hey guys, welcome back'). 3–45s BODY: Deliver 1–3 crisp points with zero fluff. END: 1 calm CTA ('Save this for later') or loop back into sentence 1.",
      },
      {
        title: "Visual Pattern Interrupts (Every 3–4s)",
        body: "In faceless videos, viewers stay when the screen keeps moving slightly: zoom in on a button, switch screen clips, highlight a word, or cut to fresh B-roll every 3–4 seconds.",
      },
      {
        title: "9:16 Safe Zones & Captions",
        body: "Leave breathing room on the bottom ~25% and right ~15% of the vertical frame so Instagram/YouTube buttons and descriptions never cover your text. Use high-contrast, clean auto-captions (CapCut or VN).",
      },
      {
        title: "Private Dry-Run Publishing",
        body: "You can test the full workflow by saving drafts privately or uploading as 'Unlisted' on YouTube Shorts first. Publish publicly only when your brain sees how easy and low-stakes the process is.",
      },
    ],
    tasks: [
      {
        id: "m3-t1",
        title: "Build a 10-Hook Bank",
        time: "10 min",
        instruction: "Using the Hook Formulas below, write 10 short English hooks for topics you already know (tech, productivity, building apps, learning, habits).",
      },
      {
        id: "m3-t2",
        title: "Capture 30s of Clean Vertical Visuals",
        time: "6 min",
        instruction: "Record either a clean screen recording (phone/laptop demo) or 3 short B-roll clips (typing, scrolling an app, sketching on paper) in 9:16 vertical mode.",
      },
      {
        id: "m3-t3",
        title: "Sync Voiceover + Cut Dead Air",
        time: "12 min",
        instruction: "Import your 30–45s voiceover into CapCut or VN. Trim every awkward silence longer than 0.4s so the English rhythm flows smoothly without feeling rushed.",
      },
      {
        id: "m3-t4",
        title: "Add Clean Auto-Captions & Safe Margins",
        time: "8 min",
        instruction: "Generate English auto-captions, fix any misheard words, pick 1 readable font, and position them slightly below center—clear of the bottom UI buttons.",
      },
      {
        id: "m3-t5",
        title: "Add Subtle Background Music (-22dB)",
        time: "5 min",
        instruction: "Layer a soft, lo-fi or ambient instrumental track underneath your voiceover at low volume (around 5–10% or -22dB) so your voice stays front and center.",
      },
      {
        id: "m3-t6",
        title: "Export & Unlisted Dry Run",
        time: "5 min",
        instruction: "Export in 1080×1920 at 30fps. Upload to YouTube Shorts as 'Unlisted' or save to Instagram Drafts. Watch it once on your actual phone screen.",
      },
      {
        id: "m3-t7",
        title: "Milestone: Publish Faceless Reel #1",
        time: "10 min",
        instruction: "Post your very first 30–45s faceless English Reel or Short publicly. Close the app immediately after posting—do NOT refresh views for the first 2 hours.",
      },
    ],
    proTip: "Mute your video and watch it once start to finish. If you can understand the story just from the visuals + captions, you nailed short-form pacing.",
  },
  {
    id: 4,
    number: "04",
    phase: "Phase 4 • Partial Reveal",
    title: "Hands, Side Angle & Physical Presence",
    tagline: "Step gently into the frame without the pressure of direct eye contact.",
    duration: "Self-paced • 7 practice tasks",
    comfortLevel: "Gentle Exposure (No Face Eye-Contact Yet)",
    goal: "Train your brain to be comfortable seeing your hands, posture, and silhouette in vertical video before ever turning the lens straight at your face.",
    lessons: [
      {
        title: "The 'Talking Hands' Bridge",
        body: "Frame your phone vertically from the chest/shoulders down. Hold your phone, notebook, coffee mug, or gesture calmly while speaking. Viewers feel a real human connection while you stay completely relaxed.",
      },
      {
        title: "Over-the-Shoulder & Side Profile",
        body: "Place your phone behind and slightly to the side of your shoulder showing your laptop/desk and half your profile. It looks cinematic, calm, and thoughtful—classic introvert creator aesthetic.",
      },
      {
        title: "Your 'Content Uniform' Hack",
        body: "Decision fatigue feeds procrastination. Pick 1–2 solid-color t-shirts or hoodies that make you feel grounded and look clean on camera. Wear them for recording sessions so you never waste energy deciding what to wear.",
      },
      {
        title: "Build a Reusable B-Roll Library",
        body: "Spend 15 quiet minutes once filming yourself working, typing, walking, making coffee, and thinking by a window. Reuse those clips across 10 different English voiceover Reels.",
      },
    ],
    tasks: [
      {
        id: "m4-t1",
        title: "Pick Your Content Uniform",
        time: "3 min",
        instruction: "Choose 2 plain, comfortable outfits (no loud text or busy patterns) dedicated to recording sessions. Hang them ready to grab.",
      },
      {
        id: "m4-t2",
        title: "30s 'Talking Hands' Clip",
        time: "8 min",
        instruction: "Frame from chest down. Hold a notebook, phone, or pen and explain one quick 30-second tip in English while gesturing gently.",
      },
      {
        id: "m4-t3",
        title: "Over-the-Shoulder Focus Shot",
        time: "6 min",
        instruction: "Set your phone behind your shoulder for 15 seconds while coding, writing, or sketching. Use natural window light from the side.",
      },
      {
        id: "m4-t4",
        title: "Film 10 Reusable Aesthetic B-Roll Clips",
        time: "15 min",
        instruction: "Shoot ten 5-second vertical clips (no audio needed): opening laptop, typing close-up, pouring water/tea, jotting bullet notes, adjusting glasses, looking out a window, etc.",
      },
      {
        id: "m4-t5",
        title: "Silhouette / Low-Key Test",
        time: "5 min",
        instruction: "Film a calm 10-second side-profile shot against a bright window so you appear softly silhouetted. Notice how cinematic and safe it feels.",
      },
      {
        id: "m4-t6",
        title: "Assemble & Watch Twice Objectively",
        time: "12 min",
        instruction: "Edit a 35–45s English Reel combining your voiceover with your hands + B-roll clips. Watch once for the 'cringe pass', then a second time purely like an editor.",
      },
      {
        id: "m4-t7",
        title: "Milestone: Publish Partial-Reveal Reel #2",
        time: "5 min",
        instruction: "Publish your hands/over-the-shoulder Reel to Instagram Reels or YouTube Shorts. Reward yourself right after.",
      },
    ],
    proTip: "Slow, deliberate hand movements look 10x calmer and more confident on camera than fast, fidgety gestures. Pause your hands for a beat between sentences.",
  },
  {
    id: 5,
    number: "05",
    phase: "Phase 5 • Micro Face Hook",
    title: "Phone Setup, Lighting & The 3-Second Face Hook",
    tagline: "Look crisp on a phone camera and appear on screen for just 3 seconds at a time.",
    duration: "Self-paced • 7 practice tasks",
    comfortLevel: "Step-Up (Short 3–5s Face Bursts)",
    goal: "Remove all technical ugliness (grain, harsh shadows, bad angles) so when you see your face on screen, you actually think: 'Hey, that looks clean.'",
    lessons: [
      {
        title: "Smartphone Settings That Look Cinematic",
        body: "Always wipe your lens with a soft cloth first (huge difference!). Use the rear 1x lens (avoid 0.5x distortion), enable gridlines, place your eyes on the top third line, and tap-hold to turn on AE/AF Lock so brightness never flickers.",
      },
      {
        title: "Lighting = 80% of 'Pro' Quality",
        body: "Face directly toward a window (daytime) or place a diffused light 45° to one side, slightly above eye level. Turn off clashing yellow overhead ceiling lights. Never put the bright window behind your back.",
      },
      {
        title: "The Sticker Eye-Line Trick",
        body: "Staring at your own face on the phone screen makes you look downward and triggers self-consciousness. Stick a tiny colorful dot or sticky note right next to the camera lens and talk to THAT dot like a friend.",
      },
      {
        title: "The 3-Second Face Sandwich",
        body: "You don't need to hold a 60s talking head yet! Film just the opening 3-second hook on camera, cut immediately to faceless screen/B-roll for 35 seconds, and optionally return for a 3-second outro.",
      },
    ],
    tasks: [
      {
        id: "m5-t1",
        title: "Lens Wipe + AE/AF Lock Calibration",
        time: "5 min",
        instruction: "Wipe your phone lens, turn on camera gridlines, set to 1x 9:16 video, place camera at exact eye level, and practice holding your finger on your framing spot until 'AE/AF Lock' activates.",
      },
      {
        id: "m5-t2",
        title: "3-Angle Lighting Test",
        time: "8 min",
        instruction: "Record 5 silent seconds facing (1) overhead room light only, (2) window directly behind you, (3) window directly in front/45° to you. Pick winner #3 and bookmark that exact spot.",
      },
      {
        id: "m5-t3",
        title: "The Lens-Buddy Sticker Drill",
        time: "5 min",
        instruction: "Place a tiny sticky arrow or dot right next to your phone lens. Record 20 seconds looking ONLY at the dot while smiling gently and speaking 2 English sentences. Do NOT glance at your screen.",
      },
      {
        id: "m5-t4",
        title: "10x Micro-Take Reset (Private)",
        time: "6 min",
        instruction: "Hit record, look at the lens, nod once, say a single 3-second hook, pause, and repeat the same line 5–10 times without stopping the recording. Pick the single calmest take.",
      },
      {
        id: "m5-t5",
        title: "Film a 3-Second Face Hook Sandwich",
        time: "12 min",
        instruction: "Film ONLY the first 3–5 seconds of a Reel with your face (hook) + a 3-second closing smile/CTA. Fill the entire middle 30–40 seconds with your screen recording or B-roll.",
      },
      {
        id: "m5-t6",
        title: "Mute & Mirror Check",
        time: "4 min",
        instruction: "Watch your 3-second face clip once with sound OFF. Check posture, eye-line, and framing. Notice how calm you actually look compared to how nervous you felt.",
      },
      {
        id: "m5-t7",
        title: "Milestone: Publish Micro-Face Reel #3",
        time: "5 min",
        instruction: "Publish your 3-second Face Hook Sandwich Reel! You just officially put your face and English voice on social media on your own calm terms.",
      },
    ],
    proTip: "Put your phone slightly higher than eye level (just 1–2 inches) or dead level—never pointing up from below your chin.",
  },
  {
    id: 6,
    number: "06",
    phase: "Phase 6 • Calm Talking Head",
    title: "Talking-Head Flow & Sustainable Creator System",
    tagline: "Record full 30–90s English talking-head Reels smoothly using jump cuts and zero perfectionism.",
    duration: "Self-paced • 8 practice tasks",
    comfortLevel: "Full Confidence (Calm, Authentic Style)",
    goal: "Film engaging talking-head Reels/Shorts effortlessly in 20 minutes per video by speaking one sentence at a time and editing cleanly.",
    lessons: [
      {
        title: "Sentence-by-Sentence (Jump-Cut Magic)",
        body: "Almost no creator nails a 60-second Reel in one perfect take. Say 1 sentence, pause, look down at your bullet note, look back at the lens, say sentence 2. Cut the pauses in editing—jump cuts are the native rhythm of Shorts and Reels.",
      },
      {
        title: "Teleprompter Training Wheels",
        body: "If your mind goes blank, use CapCut's built-in teleprompter or BigVu set right near the top lens. Slow the scroll speed to match your calm English pace, and add brief blank lines where you want natural breaths.",
      },
      {
        title: "The 2-Watch Rule (Kill Self-Criticism)",
        body: "Watch every recorded talking-head video exactly twice before deciding anything: Watch #1 absorbs the shock of seeing yourself ('cringe buffer'). Watch #2 uses Editor Eyes ONLY ('trim pause at 0:08, punch zoom at 0:15').",
      },
      {
        title: "Introvert-Friendly Batching",
        body: "Getting camera-ready takes mental energy for introverts. Batch in calm sprints: write 3 tiny bullet scripts in one sitting, record all 3 wearing the same uniform in 25 minutes, then edit peacefully on headphones another day.",
      },
    ],
    tasks: [
      {
        id: "m6-t1",
        title: "One-Sentence-at-a-Time 30s Reel",
        time: "10 min",
        instruction: "Write 5 short English sentences. Record them all in ONE continuous video file, pausing silently for 2 seconds between sentences to glance at your notes. Redo any stumble twice right away.",
      },
      {
        id: "m6-t2",
        title: "Teleprompter vs. Bullet-Point Shootout",
        time: "10 min",
        instruction: "Record the same 30s topic once using CapCut's teleprompter and once from 3 tiny bullet notes. Keep whichever style feels looser and shows more natural eye movement.",
      },
      {
        id: "m6-t3",
        title: "Jump-Cut + Subtle Punch-Zoom Edit",
        time: "12 min",
        instruction: "Slice out every glance-down and silence. Add a tiny 105–110% zoom cut every 1–2 sentences on key takeaways to keep viewer retention high.",
      },
      {
        id: "m6-t4",
        title: "The 2-Watch Objective Review",
        time: "5 min",
        instruction: "Watch your talking-head edit once purely to get past discomfort, then a second time noting ONLY 1 concrete improvement for next time (e.g., brighter light, slower hook, fewer pauses).",
      },
      {
        id: "m6-t5",
        title: "Full 60s English Explainer Draft",
        time: "15 min",
        instruction: "Record a 45–60s talking-head explainer blending 70% face-to-camera and 30% supporting B-roll/screen overlays for visual variety.",
      },
      {
        id: "m6-t6",
        title: "First Calm Batch Session (3 Scripts)",
        time: "25 min",
        instruction: "Record 3 short videos back-to-back in one quiet 25-minute block using your Content Uniform and Pre-Record Ritual. Feel how much easier Take #3 is than Take #1.",
      },
      {
        id: "m6-t7",
        title: "Milestone: Publish Full Talking-Head Reel #4",
        time: "5 min",
        instruction: "Ship your first calm talking-head English Reel or Short publicly. You officially went from shy voice-only to on-camera creator!",
      },
      {
        id: "m6-t8",
        title: "Design Your Low-Pressure Monthly Cadence",
        time: "10 min",
        instruction: "Pick a sustainable schedule you won't burn out on (e.g., 1–2 Reels/week: mix faceless + talking head). Write your next 4 topics in the module notes below.",
      },
    ],
    proTip: "Confidence does NOT show up before you press record—it shows up after your 10th imperfect upload. Keep your tone calm, honest, and helpful: quiet authority stands out in a noisy feed.",
  },
];
