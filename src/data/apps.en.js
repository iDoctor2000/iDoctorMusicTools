// apps.en.js — Traducción al inglés del CONTENIDO (apps, públicos, ecosistema).
//
// El español de src/data/apps.js es la fuente de verdad (slugs, ids, iconos,
// capturas). Aquí solo viven los textos en inglés, clave = slug. Lo que falte
// aquí cae al español, así una app nueva nunca rompe la versión inglesa.
//
// PORQUÉ: las apps están en es/en/fr/de y la web solo hablaba español; el
// mercado anglófono de "capo transpose", "BeatBuddy patterns" o "backing
// tracks iPad" es varias veces el español. `src/data/catalog.js` fusiona.

export const appsEn = {
  tuner: {
    tagline: "Precise tuning in a universe of frequencies.",
    description:
      "iDoctor TunerPro is a multi-instrument tuner for musicians who want accuracy, simplicity and zero distractions. It tunes 13 instruments — guitar, 12-string guitar, 4- and 5-string bass, ukulele, guitalele, mandolin, violin, Cuban tres, requinto, bandurria and 4- and 5-string banjo — in standard or alternative tunings (Drop D, half step down, Open G, Open D, DADGAD…). Four tuning modes and a fret-by-fret capo: pick the fret and the tuner recalculates every string, so you tune the instrument exactly as you are going to play it. The microphone only analyses frequencies: nothing is recorded or leaves your iPhone. No ads, no subscription and no in-app purchases: pay once and it's yours.",
    features: [
      "13 instruments: from guitar and bass to Cuban tres, bandurria and banjo",
      "Alternative tunings: Drop D, half step down, Open G, Open D, DADGAD…",
      "Fret-by-fret capo: the tuner recalculates every string from fret 1 to 12",
      "Four modes: colour digital gauge, cents meter, analogue needle and by ear",
      "Smooth indicators that glide to the note instead of jumping",
      "In English, Spanish, French and German",
      "Audio is never recorded or sent: only frequencies are analysed",
      "No ads, no subscription and no in-app purchases",
    ],
    audience: "Guitarists, bassists, singers, teachers, live musicians and students.",
  },
  metronome: {
    tagline: "The pulse of the galaxy, in the palm of your hand.",
    description:
      "iDoctor Metronome Pro is a professional metronome for musicians who need precision, control and a powerful visual interface, with a native Apple Watch app: the tempo goes on your wrist, no phone needed. Made for practising, rehearsing, studying complex rhythms and playing live with a rock-solid tempo.",
    features: [
      "Native Apple Watch app, even with your iPhone far away",
      "Tap tempo on iPhone and on the watch, with haptic confirmation",
      "Wide BPM range, configurable time signatures and subdivisions",
      "Distinct sounds for accent, beat and subdivision",
      "Synchronised visual LEDs and a clearly marked downbeat",
      "Musical tempo presets",
      "In 7 languages: English, Spanish, French, German, Italian, Hindi and Chinese",
      "Dark interface, readable on stage",
    ],
    audience: "Drummers, guitarists, bassists, pianists, teachers, students and bands.",
  },
  "beatbuddy-assistant": {
    tagline: "The rhythm radar for your BeatBuddy.",
    description:
      "iDoctor Beatbuddy Assistant analyses any song and tells you exactly which pattern of your BeatBuddy 2 pedal to use to play it live. It detects BPM, groove and time signature on the iPhone itself in seconds, compares against the 267 patterns in the pedal's catalogue and, if you connect your Claude key, AI refines the recommendation with musical judgement and live-performance tips. No more trying patterns blindly mid-rehearsal: pick the song, and the pedal already knows what to play.",
    features: [
      "BPM, groove and feel analysis on your iPhone (no servers, no waiting)",
      "Hi-hat detection in eighths or sixteenths, swing and ternary metre",
      "Ranked BeatBuddy 2 catalogue patterns with an explained score",
      "Exact MIDI numbers (MSB · LSB · PC) to dial the pattern on the pedal",
      "AI refinement (Claude) with your own key: real genre and live tips",
      "Re-analyse with AI without reopening the audio file",
      "History with search, sorting and automatic iCloud backup",
      "Available in Spanish, English, French and German",
      "Professional dark interface designed for the stage",
    ],
    audience:
      "Musicians who play live with the BeatBuddy pedal: singer-songwriters, duos, one-man bands and bands without a drummer.",
  },
  capo: {
    tagline: "Transpose songs as if you were moving stars.",
    description:
      "iDoctor Capo Pro solves a problem from every rehearsal in seconds: the song is in an awkward key, or the singer needs it lower or higher. It transposes chords by semitones, works out which fret to put the capo on so you can play with open shapes, and suggests the most comfortable way to play it, on guitar or ukulele. Type the progression (for example G – D – Em – C), choose the key and copy the result. Works offline, with no sign-up and no ads.",
    features: [
      "Instant chord transposition by semitones",
      "Capo calculator: which fret to use so you can play open shapes",
      "Finds the most comfortable way to play the song",
      "Guitar mode and ukulele mode",
      "Converts whole progressions and copies the result",
      "Works offline, with no sign-up and no ads",
      "In English, Spanish, Chinese, Hindi and Arabic",
    ],
    audience: "Guitarists, singers, songwriters, teachers and cover musicians.",
  },
  musicband: {
    tagline: "Your band's command centre.",
    description:
      "iDoctor MusicBand is the command centre for live shows, on iPad, iPhone and Mac: repertoire, setlists, gig and rehearsal calendar, and the whole band inside with their own access. On stage, Show Mode puts lyrics and chords full screen, with autoscroll, transposition, capo and Apple Pencil annotations; multitrack backing goes out on independent channels — music to the PA, click and spoken cues to the in-ears — from the band's own cloud. Drive your rig with MIDI presets, TouchMIDI, the BeatBuddy, AirTurn pedals, Flic 2 buttons or your Apple Watch. And two things nothing else does: the Musician Portal, a web page where every member of the band checks their gigs, rehearsals, setlists and lyrics even without an iPhone; and the Interactive Concert, with the audience voting by QR for the next song at the gig, or for the setlist days before from a link on your social media. The app is a free download and the Pro features are a subscription, with a 14-day free trial.",
    subscription: {
      intro:
        "iDoctor MusicBand Pro is a free download: sign up, create your band and get going. The Pro features (Show Mode, stems, MIDI, AI…) are a subscription, with a 14-day free trial.",
      plans: [
        { name: "Monthly", price: "€3.99/month" },
        { name: "Yearly", price: "€44.99/year", note: "14-day free trial" },
      ],
      points: [
        "The subscription renews automatically unless you cancel it at least 24 hours before the current period ends.",
        "Payment is charged to your Apple account when you confirm the purchase, and renewals are charged within the 24 hours before each period ends.",
        "You can manage or cancel it whenever you like in your Apple ID settings; if you cancel, you keep access until the period you already paid for runs out.",
        "One subscription per band: the musicians you add sign in with their own name and password — they do not each pay their own.",
        "If the subscription lapses you lose nothing: your songs, setlists and gigs are still there to consult; reactivate it to edit them again.",
        "Prices shown for Spain. In your country the App Store shows the equivalent in your currency.",
      ],
      eulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
      eulaLabel: "Terms of Use (EULA)",
      privacyPath: "privacy/",
      privacyLabel: "Privacy policy",
    },
    features: [
      "Musician Portal: your band reads gigs, setlists and lyrics on the web, no iPhone needed",
      "Interactive Concert: the audience votes by QR at the gig, or days before from a link",
      "Invite your band with a link or a QR code: each musician with their own access",
      "Setlists with real duration, breaks, blocks and chained songs",
      "On iPad, iPhone and Mac, in English, Spanish, French and German",
      "PRO: Show Mode with lyrics, chords, autoscroll, transposition and capo",
      "PRO: multitrack backing with click and cues to the in-ears, in the band's cloud",
      "PRO: MIDI, TouchMIDI and BeatBuddy, with AirTurn pedals, Flic 2 or your Apple Watch",
    ],
    audience: "Bands, cover bands, orchestras, live musicians and musical directors.",
    links: [
      {
        label: "Open the Musician Portal",
        href: "https://idoctormusicband.web.app/musicos/",
        description: "The web page where your band checks gigs, rehearsals, setlists and lyrics. Sign in with the name and password your manager gave you, or with your Google account.",
      },
    ],
    note:
      "Just want to try it? iDoctor MusicBand is a free download and lets you build your repertoire, your setlists and your calendar without paying anything.",
  },
  livestems: {
    tagline: "Mission control for your live show.",
    description:
      "iDoctor Live Stems turns your iPad or iPhone into a stage multitrack player for bands that play with backing tracks. Up to 6 perfectly synchronised stems, a console-style mixer and USB-C multichannel routing: click and cues to the band's in-ears, the backing to the audience. Record your own voice cues in sync with each song and edit them in a built-in audio editor.",
    features: [
      "Up to 6 sample-accurate synchronised stems",
      "Console-style mixer with faders, VU meters and independent outputs",
      "Real USB-C multichannel routing (click only to the in-ears)",
      "Cue track recorded by you, with a full audio editor",
      "Section markers, A-B loop and on-screen lyrics",
      "Real-time pitch and tempo, remembered per song",
      "Setlists, chained medleys and MIDI foot controller",
      "Preflight: check stems, channels and battery before going on",
      "Dark stage design, on iPad, iPhone and Mac",
    ],
    audience:
      "Bands with backing tracks, solo singers with sequences, cover bands, keyboardist-musical directors and live sound techs.",
  },
  "vocal-warmup": {
    tagline: "Warm up your voice before you sing, guided at the piano.",
    description:
      "Your voice needs warming up before you sing, just like your muscles before a run. iDoctor Vocal WarmUp guides your warm-up with piano and microphone, with exercises adapted to your range, in 5, 10 or 15 minutes. Pick your voice type or let the app estimate it with a two-note test, and watch your waveform on the built-in oscilloscope in real time: when the note is clean and steady, the wave holds still. No subscription, no ads, works offline.",
    features: [
      "Three guided routines: quick (5 min), full (10 min) and intensive (15 min)",
      "Up to 8 classic exercises: sustained notes, scales, arpeggios, fifths and octaves",
      "The piano rises by semitones, working your whole range progressively",
      "Exercises adapted to your range: soprano, mezzo, contralto, tenor, baritone or bass",
      "Two-note test that estimates your vocal profile as guidance",
      "Real-time oscilloscope to train stability and pitch",
      "No subscription, no ads, no in-app purchases",
      "Works offline; the microphone is processed on your device only",
    ],
    audience:
      "Singers, backing vocalists, voice teachers, voice actors, presenters, guitarists who sing and anyone who uses their voice.",
    note: "The voice-type estimate is guidance only: it does not replace the judgement of a singing teacher.",
  },
};

export const ecosystemPointsEn = [
  "Tune with precision",
  "Practise with perfect tempo",
  "Transpose songs with a capo",
  "Organise repertoires and gigs",
  "Prepare rehearsals",
  "Help singers find their range and tessitura",
  "Play live with synced stems and click to the in-ears",
];

export const audiencesEn = [
  { label: "Guitarists", text: "Transposition, capo, tuning and control to play with confidence." },
  { label: "Bassists", text: "Frequency precision and a solid pulse to hold the band together." },
  { label: "Singers", text: "Tools to find a comfortable, inspiring vocal zone." },
  { label: "Drummers", text: "Clear tempo, visible accents and rhythm practice with intent." },
  { label: "Bands", text: "Setlists, rehearsals and gigs organised from one panel." },
  {
    label: "Bands with backing tracks",
    text: "Synced stems, click to the in-ears and recorded cues: the show, under control.",
  },
  { label: "Music teachers", text: "Direct resources to explain tuning, tempo and key." },
  { label: "Students", text: "Clean apps to practise better, without noise or distractions." },
  { label: "Live musicians", text: "Dark design, quick reading and clear decisions on stage." },
  { label: "Songwriters", text: "Music technology at the service of inspiration and creation." },
];

export const roadmapExtraEn = "New tools for musicians";
