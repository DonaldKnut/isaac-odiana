export const brandLogo =
  "https://res.cloudinary.com/duhpqf0ax/image/upload/v1795557531/Isaac_Odiana_Luxury_Gold_Wordmark_i8tcn1.png";

export const brandMonogram =
  "https://res.cloudinary.com/duhpqf0ax/image/upload/v1795558047/Metallic_Gold_IO_Monogram_Logo_uj6bha.png";

export const socialLinks = {
  instagram: "https://www.instagram.com/isaac_odiana/",
  youtube: "https://www.youtube.com/@isaac_odiana",
  spotify: "https://open.spotify.com/artist/48J6YUoJvlJnw2idOlcvda",
  shakaraDonEnd: "https://snd.click/pkcz",
  classicReel: "https://www.instagram.com/reel/DdV9h2AIQyC/",
  agendjazz: "https://agendjazz.fr/concerts-artiste/isaac-odiana/",
  jazzucrist: "https://www.jazzucrist.com/artist/isaac-odiana",
  lylo: "https://lylo.fr/artiste/isaac-odiana-batterie",
  drumSession1:
    "https://www.instagram.com/reel/DWPDz0iCE_H/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  session2:
    "https://www.instagram.com/reel/DZZ6ynoofrg/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
  session3:
    "https://www.instagram.com/reel/DSSoMDlCINe/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
} as const;

/** External entity URLs for Person / Organization sameAs (Knowledge Graph). */
export const socialProfiles = [
  socialLinks.instagram,
  socialLinks.youtube,
  socialLinks.spotify,
  socialLinks.agendjazz,
  socialLinks.jazzucrist,
  socialLinks.lylo,
] as const;

/** Upcoming mixtape sleeve — front / back. */
export const mixtapeArt = {
  front:
    "https://res.cloudinary.com/ddgzzjp4x/image/upload/v1796866967/fin_g9rytz.jpg",
  back:
    "https://res.cloudinary.com/ddgzzjp4x/image/upload/v1796866967/fnow_tljrfn.jpg",
} as const;

export const mixtapeCoverSlides = [mixtapeArt.front, mixtapeArt.back] as const;

/** Official portrait set (2026). */
export const isaacPortraits = {
  about:
    "https://res.cloudinary.com/ddgzzjp4x/image/upload/v1796866967/isaaas_s81dbx.jpg",
  stage:
    "https://res.cloudinary.com/ddgzzjp4x/image/upload/v1796866967/isaac_harn2q.jpg",
  session:
    "https://res.cloudinary.com/ddgzzjp4x/image/upload/v1796866967/isak_lp8nmo.jpg",
  studio:
    "https://res.cloudinary.com/ddgzzjp4x/image/upload/v1796866967/isaack_w06seq.jpg",
  france:
    "https://res.cloudinary.com/ddgzzjp4x/image/upload/v1796866967/france_uretlk.jpg",
  closeup:
    "https://res.cloudinary.com/ddgzzjp4x/image/upload/v1796866967/__hfcndu.jpg",
} as const;

export const isaacMedia = {
  videos: {
    joySpring:
      "https://res.cloudinary.com/dajpllbyu/video/upload/v1795788197/JOY_SPRING_._afro_jazz_musician_drums_guitar._zeekingz_pro_%EF%B8%8F_iyl8jn.mp4",
    soundcheck:
      "https://res.cloudinary.com/dajpllbyu/video/upload/v1795788187/Psalm_122_.I_was_glad_when_they_said_unto_me_Let_us_go_into_the_house_of_the_LORD.Soundcheck_jkqzjc.mp4",
    shakaraEp:
      "https://res.cloudinary.com/dajpllbyu/video/upload/v1795788186/%EF%B8%8F_New_music_from_my_upcoming_EP_SHAKARA_DON_END_will_be_available_soon_on_all_streaming_platf_kkfgya.mp4",
    residency:
      "https://res.cloudinary.com/dajpllbyu/video/upload/v1795788184/Kicking_off_5_days_Residency_this_weekend_with_blackmany.music_trio_Live_show_next_Wednesday_2_x5lbav.mp4",
    stories:
      "https://res.cloudinary.com/dajpllbyu/video/upload/v1795788183/Instagram_isaac_odiana_stories_all_tbqdin.mp4",
    nardis:
      "https://res.cloudinary.com/dajpllbyu/video/upload/v1795788183/NARDIS_With_my_brother_brice_essomba_Salon_demesy_coiffure_Full_video_on_YouTube_Isaac_O_psgja5.mp4",
    valence1:
      "https://res.cloudinary.com/dajpllbyu/video/upload/v1795788182/Nothing_beats_Nature_._Thank_you_people_of_Valence_%EF%B8%8F._nature_life_travel_musician_1_cybhol.mp4",
    valence2:
      "https://res.cloudinary.com/dajpllbyu/video/upload/v1795788182/Nothing_beats_Nature_._Thank_you_people_of_Valence_%EF%B8%8F._nature_life_travel_musician_hdnchn.mp4",
  },
  images: {
    valencePortrait:
      "https://res.cloudinary.com/dajpllbyu/image/upload/v1795788185/Nothing_beats_Nature_._Thank_you_people_of_Valence_%EF%B8%8F._nature_life_travel_musician_jod7fj.jpg",
    /** Kept for REBORN / archive contexts — not used for SHAKARA. */
    reborn1:
      "https://res.cloudinary.com/dajpllbyu/image/upload/v1795788182/REBORN_disponible_now_sur_toutes_les_plateformes_de_t%C3%A9l%C3%A9chargement_%EF%B8%8FMerci_%C3%A0_toute_l_%C3%A9quipe_1_flujeg.jpg",
    reborn2:
      "https://res.cloudinary.com/dajpllbyu/image/upload/v1795788181/REBORN_disponible_now_sur_toutes_les_plateformes_de_t%C3%A9l%C3%A9chargement_%EF%B8%8FMerci_%C3%A0_toute_l_%C3%A9quipe_2_tijauq.jpg",
    reborn3:
      "https://res.cloudinary.com/dajpllbyu/image/upload/v1795788181/REBORN_disponible_now_sur_toutes_les_plateformes_de_t%C3%A9l%C3%A9chargement_%EF%B8%8FMerci_%C3%A0_toute_l_%C3%A9quipe_3_iyi9mh.jpg",
    reborn4:
      "https://res.cloudinary.com/dajpllbyu/image/upload/v1795788181/REBORN_disponible_now_sur_toutes_les_plateformes_de_t%C3%A9l%C3%A9chargement_%EF%B8%8FMerci_%C3%A0_toute_l_%C3%A9quipe_4_dqnhxr.jpg",
    ...isaacPortraits,
  },
} as const;

/** Demo preview clips until Cloudinary samples are uploaded in admin. */
export const demoSamples = {
  midnight:
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  brass:
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  beats:
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  keys:
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  reels:
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  space:
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
} as const;

/**
 * Site-wide media map — new portraits lead; archival stills stay available.
 */
export const studioMedia = {
  logo: brandLogo,
  monogram: brandMonogram,
  jazzStage: isaacPortraits.stage,
  vinyl: isaacMedia.images.reborn4,
  studio: isaacPortraits.studio,
  headphones: isaacPortraits.closeup,
  writing: isaacPortraits.session,
  mentorship: isaacPortraits.france,
  nightCity: isaacPortraits.stage,
  mic: isaacPortraits.closeup,
  piano: isaacMedia.images.reborn2,
  drums: isaacPortraits.session,
  portrait: isaacPortraits.about,
  gift: isaacPortraits.france,
  gallery: [
    isaacPortraits.about,
    isaacPortraits.stage,
    isaacPortraits.session,
    isaacPortraits.studio,
    isaacPortraits.france,
    isaacPortraits.closeup,
    isaacMedia.images.valencePortrait,
  ],
};

export const sessionCovers: Record<string, string> = {
  "one-to-one-craft": studioMedia.portrait,
  "jazz-vocals-lab": studioMedia.jazzStage,
  "beats-arrangement": studioMedia.drums,
};

export type MusicWork = {
  id: string;
  title: string;
  kind: string;
  image: string;
  span?: string;
  year: string;
  emphasis: string;
  description: string;
  highlights: string[];
};

export const musicPortfolio: MusicWork[] = [
  {
    id: "midnight-standards",
    title: "Midnight Standards",
    kind: "Single",
    image: studioMedia.jazzStage,
    span: "lg:col-span-2 lg:row-span-2",
    year: "2025",
    emphasis: "A late-hour jazz single built on restraint and glow.",
    description:
      "Midnight Standards is a polished single release — intimate brass phrasing over a quiet pulse. It sits at the centre of Isaac’s current listening room: elegant, nocturnal, and precise.",
    highlights: [
      "Lead single from the night cycle",
      "Jazz-forward vocal / instrumental colour",
      "Ideal entry point for new listeners",
    ],
  },
  {
    id: "brass-after-dark",
    title: "Brass After Dark",
    kind: "Live set",
    image: studioMedia.nightCity,
    span: "",
    year: "2024",
    emphasis: "Stage heat, crowd breath, and brass that refuses to sit still.",
    description:
      "A captured live set where improvisation meets arrangement. Brass After Dark is about presence — the room, the risk, and the finish that only happens in front of people.",
    highlights: [
      "Documented live performance",
      "Extended improvisational passages",
      "High-energy closer material",
    ],
  },
  {
    id: "pocket-studies",
    title: "Pocket Studies",
    kind: "Beats",
    image: studioMedia.drums,
    span: "",
    year: "2025",
    emphasis: "Beat architecture — pocket first, ornament second.",
    description:
      "Pocket Studies is a beat-focused body of work: drums, space, and arrangement decisions that teach as much as they move. Built for producers, listeners, and session students alike.",
    highlights: [
      "Rhythm-led sketches and finished loops",
      "Arrangement lessons in feel",
      "Bridge between beats and jazz phrasing",
    ],
  },
  {
    id: "keys-and-smoke",
    title: "Keys & Smoke",
    kind: "Visual",
    image: studioMedia.piano,
    span: "lg:col-span-2",
    year: "2024",
    emphasis: "A visual essay on keys, haze, and quiet drama.",
    description:
      "Keys & Smoke is a photographic / visual chapter — piano silhouettes, low light, and the atmosphere around the instrument. It frames the music without saying a word.",
    highlights: [
      "Editorial stills and mood frames",
      "Piano as subject and symbol",
      "Pairs with late-night listening",
    ],
  },
  {
    id: "studio-reels",
    title: "Studio Reels",
    kind: "Process",
    image: studioMedia.studio,
    span: "",
    year: "2025",
    emphasis: "Behind the glass — process over polish.",
    description:
      "Studio Reels shows the craft mid-flight: takes, revisions, headphone checks, and the unglamorous hours that make the release feel inevitable.",
    highlights: [
      "Process documentation",
      "Session snapshots",
      "Useful for mentoring narratives",
    ],
  },
  {
    id: "ear-for-space",
    title: "Ear for Space",
    kind: "Gallery",
    image: studioMedia.portrait,
    span: "",
    year: "2023",
    emphasis: "Listening as design — space, silence, and attention.",
    description:
      "Ear for Space is a gallery of listening itself: headphones, rooms, and the discipline of leaving air in the mix. A quieter work with lasting instructional value.",
    highlights: [
      "Curated gallery series",
      "Focus on silence and dynamics",
      "Complements tutoring themes",
    ],
  },
];
