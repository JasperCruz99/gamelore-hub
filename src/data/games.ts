import type { Game } from "@/types";

export const games: Game[] = [
  {
    slug: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    tagline: "Neon ambition, corporate power, and one very loud city.",
    genres: ["Open-world RPG", "Action RPG", "First-person"],
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    releaseDate: "2020-12-10",
    releaseYear: 2020,
    platforms: ["PC", "PS5", "Xbox Series X|S", "PS4", "Xbox One"],
    modes: ["Single-player"],
    coverImage: "/images/games/cyberpunk-2077/cover.jpg",
    coverAlt: "Official cover art for Cyberpunk 2077",
    heroImage: "/images/games/cyberpunk-2077/hero.jpg",
    heroAlt:
      "Johnny Silverhand stands in front of Night City traffic and neon signs",
    screenshots: [
      {
        src: "/images/games/cyberpunk-2077/screenshot-01.jpg",
        alt: "Two characters sit in a car in Night City at night in Cyberpunk 2077",
      },
      {
        src: "/images/games/cyberpunk-2077/screenshot-02.jpg",
        alt: "V fires a pistol during a close-range firefight in a neon-lit corridor in Cyberpunk 2077",
      },
      {
        src: "/images/games/cyberpunk-2077/screenshot-03.jpg",
        alt: "A neon statue in Night City in Cyberpunk 2077",
      },
      {
        src: "/images/games/cyberpunk-2077/screenshot-04.jpg",
        alt: "A custom sports car parked in a Night City garage in Cyberpunk 2077",
      },
      {
        src: "/images/games/cyberpunk-2077/screenshot-05.jpg",
        alt: "Johnny Silverhand aims a pistol in Night City in Cyberpunk 2077",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © CD Projekt Red. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/",
    accent: "#38D9F5",
    description:
      "A first-person open-world RPG set in Night City, where builds, dialogue choices, and district-level stories shape the kind of mercenary you become.",
    overview: [
      "Cyberpunk 2077 drops players into Night City as V, a mercenary trying to build a reputation in a city run by corporations, gangs, and fixers. The game mixes first-person combat, stealth, hacking, dialogue choices, and a dense open world packed with side jobs.",
      "Its 2.0-era updates reworked major systems such as perks, cyberware, and police response, so older guides can be misleading. This hub focuses on durable principles: how to plan a build, how to approach encounters, and how to explore without wasting time.",
    ],
    funFact:
      "Night City's districts have distinct identities, from the neon commercial core of City Center to the industrial edges of Santo Domingo. Walking instead of driving is one of the fastest ways to notice how the city changes block by block.",
    tags: [
      "night city",
      "neon",
      "corpo",
      "open world",
      "first person",
      "choice driven",
      "cyberware",
    ],
    featured: true,
    popularity: 96,
    relatedGames: ["titanfall-2", "the-witcher-3", "nier-automata"],
  },
  {
    slug: "elden-ring",
    title: "Elden Ring",
    tagline: "A vast, ruined world that rewards curiosity and patience.",
    genres: ["Action RPG", "Dark fantasy", "Open world"],
    developer: "FromSoftware",
    publisher: "Bandai Namco Entertainment",
    releaseDate: "2022-02-25",
    releaseYear: 2022,
    platforms: ["PC", "PS5", "Xbox Series X|S", "PS4", "Xbox One"],
    modes: ["Single-player", "Online co-op and PvP"],
    coverImage: "/images/games/elden-ring/cover.jpg",
    coverAlt: "Official cover art for Elden Ring",
    heroImage: "/images/games/elden-ring/hero.jpg",
    heroAlt:
      "The Erdtree shines above the ruins of the Lands Between in Elden Ring",
    screenshots: [
      {
        src: "/images/games/elden-ring/screenshot-01.jpg",
        alt: "The Tree Sentinel rides across the golden fields of Limgrave in Elden Ring",
      },
      {
        src: "/images/games/elden-ring/screenshot-02.jpg",
        alt: "A Tarnished rides Torrent through the Lands Between in Elden Ring",
      },
      {
        src: "/images/games/elden-ring/screenshot-03.jpg",
        alt: "A heavily armored boss swings a massive weapon during an Elden Ring fight",
      },
      {
        src: "/images/games/elden-ring/screenshot-04.jpg",
        alt: "Stormveil Castle rises through mist in Elden Ring",
      },
      {
        src: "/images/games/elden-ring/screenshot-05.jpg",
        alt: "The Erdtree glows over the Lands Between in Elden Ring",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © FromSoftware / Bandai Namco Entertainment. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1245620/ELDEN_RING/",
    accent: "#F4B942",
    description:
      "FromSoftware's open-world action RPG combines deliberate combat, cryptic worldbuilding, and enormous freedom to explore the Lands Between in almost any direction.",
    overview: [
      "Elden Ring casts the player as a Tarnished, a wandering warrior drawn to the Lands Between in search of the Elden Ring. The game is built around challenging combat, build experimentation, and environmental storytelling rather than direct exposition.",
      "Its open field design means progress is rarely a straight line. If a boss feels impossible, the intended answer is often to explore elsewhere, find upgrades, and return with a better toolset. That flexibility is the heart of the game.",
    ],
    funFact:
      "FromSoftware worked with fantasy author George R. R. Martin on the game's mythos and world background. Much of that history is delivered indirectly through item descriptions, architecture, and ruins rather than a traditional narrative.",
    tags: [
      "soulslike",
      "dark fantasy",
      "open world",
      "bosses",
      "fromsoftware",
      "exploration",
      "builds",
    ],
    featured: true,
    popularity: 99,
    relatedGames: [
      "dark-souls-iii",
      "sekiro-shadows-die-twice",
      "hollow-knight",
    ],
  },
  {
    slug: "the-witcher-3",
    title: "The Witcher 3: Wild Hunt",
    tagline: "Monster hunting, difficult choices, and a world worth wandering.",
    genres: ["Open-world RPG", "Fantasy", "Action RPG"],
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    releaseDate: "2015-05-19",
    releaseYear: 2015,
    platforms: [
      "PC",
      "PS5",
      "Xbox Series X|S",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/the-witcher-3/cover.jpg",
    coverAlt: "Official cover art for The Witcher 3: Wild Hunt",
    heroImage: "/images/games/the-witcher-3/hero.jpg",
    heroAlt:
      "Geralt looks out over a snowy valley with a griffin in flight in The Witcher 3",
    screenshots: [
      {
        src: "/images/games/the-witcher-3/screenshot-01.jpg",
        alt: "Geralt walks through a crowded city street in The Witcher 3",
      },
      {
        src: "/images/games/the-witcher-3/screenshot-02.jpg",
        alt: "Geralt of Rivia in his witcher armor in The Witcher 3",
      },
      {
        src: "/images/games/the-witcher-3/screenshot-03.jpg",
        alt: "Geralt fights a monster wreathed in red energy in The Witcher 3",
      },
      {
        src: "/images/games/the-witcher-3/screenshot-04.jpg",
        alt: "Ciri uses her Elder Blood powers in The Witcher 3",
      },
      {
        src: "/images/games/the-witcher-3/screenshot-05.jpg",
        alt: "Geralt sails a small boat toward a distant tower in The Witcher 3",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © CD Projekt Red. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/",
    accent: "#43D17D",
    description:
      "A story-rich fantasy RPG following Geralt of Rivia across war-torn kingdoms, monster-infested wilds, and morally complicated questlines.",
    overview: [
      "The Witcher 3: Wild Hunt follows Geralt of Rivia as he searches for Ciri, a young woman with extraordinary power and a connection to the titular Wild Hunt. The main story spans several regions, each with its own politics, folklore, and local problems.",
      "What keeps players returning is the side content: contracts that play like short detective stories, characters with histories that predate the player's arrival, and choices that rarely offer a clean moral victory. The two major expansions add substantial new regions and questlines.",
    ],
    funFact:
      "The Blood and Wine expansion takes Geralt to Toussaint, a region intentionally designed with warmer color palettes and a more fairy-tale atmosphere than the war-torn mainland of Velen.",
    tags: [
      "fantasy",
      "open world",
      "story rich",
      "monster hunting",
      "geralt",
      "cd projekt red",
      "choices",
    ],
    featured: true,
    popularity: 97,
    relatedGames: [
      "kingdom-come-deliverance",
      "monster-hunter-world",
      "elden-ring",
    ],
  },
  {
    slug: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    tagline: "A party-based RPG where every argument has consequences.",
    genres: ["RPG", "Turn-based", "Party-based"],
    developer: "Larian Studios",
    publisher: "Larian Studios",
    releaseDate: "2023-08-03",
    releaseYear: 2023,
    platforms: ["PC", "macOS", "PS5", "Xbox Series X|S"],
    modes: ["Single-player", "Online co-op"],
    coverImage: "/images/games/baldurs-gate-3/cover.jpg",
    coverAlt: "Official cover art for Baldur's Gate 3",
    heroImage: "/images/games/baldurs-gate-3/hero.jpg",
    heroAlt:
      "The party looks out over a mountain valley in Baldur's Gate 3",
    screenshots: [
      {
        src: "/images/games/baldurs-gate-3/screenshot-01.jpg",
        alt: "The party enters the Lower City in Baldur's Gate 3",
      },
      {
        src: "/images/games/baldurs-gate-3/screenshot-02.jpg",
        alt: "The party fights a minotaur in the Underdark in Baldur's Gate 3",
      },
      {
        src: "/images/games/baldurs-gate-3/screenshot-03.jpg",
        alt: "A domed temple rises above the city in Baldur's Gate 3",
      },
      {
        src: "/images/games/baldurs-gate-3/screenshot-04.jpg",
        alt: "A wizard casts a spell in a dark chamber in Baldur's Gate 3",
      },
      {
        src: "/images/games/baldurs-gate-3/screenshot-05.jpg",
        alt: "Shadowheart holds a glowing artifact in Baldur's Gate 3",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Larian Studios. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/1086940/Baldurs_Gate_3/",
    accent: "#9B7BFF",
    description:
      "A turn-based Dungeons & Dragons-inspired RPG with deep companion relationships, tactical combat, and unusual freedom in how quests can be solved.",
    overview: [
      "Baldur's Gate 3 is a party-based RPG built around a modified version of the Dungeons & Dragons 5th Edition ruleset. Players create a character, gather a group of companions, and navigate a conflict that can be approached through conversation, stealth, environment manipulation, or direct combat.",
      "The game's reputation comes from its density of choice: classes and subclasses, race and background interactions, and quest solutions that account for spells, items, and prior dialogue. It is also playable in online co-op, which changes how dialogue and exploration work.",
    ],
    funFact:
      "Larian built many quests with multiple failure states that still move the story forward. A failed persuasion check is often a new branch rather than a dead end, which is why saving and reloading every conversation can make the game feel smaller.",
    tags: [
      "dnd",
      "turn based",
      "party",
      "crpg",
      "choices",
      "companions",
      "larian",
    ],
    featured: true,
    popularity: 98,
    relatedGames: ["it-takes-two", "xcom-2", "darkest-dungeon"],
  },
  {
    slug: "minecraft",
    title: "Minecraft",
    tagline: "A sandbox made of blocks, systems, and endless first nights.",
    genres: ["Sandbox", "Survival", "Crafting"],
    developer: "Mojang Studios",
    publisher: "Xbox Game Studios",
    releaseDate: "2011-11-18",
    releaseYear: 2011,
    platforms: [
      "PC (Java & Bedrock)",
      "Xbox",
      "PlayStation",
      "Nintendo Switch",
      "Mobile",
    ],
    modes: ["Single-player", "Multiplayer"],
    coverImage: "/images/games/minecraft/cover.jpg",
    coverAlt:
      "Official Minecraft key art with Steve, Alex, and other characters",
    heroImage: "/images/games/minecraft/hero.jpg",
    heroAlt: "Players cross a lake in boats in Minecraft",
    screenshots: [
      {
        src: "/images/games/minecraft/screenshot-01.jpg",
        alt: "Players cross a lake in boats in Minecraft",
      },
      {
        src: "/images/games/minecraft/screenshot-02.jpg",
        alt: "A tuff and copper build in Minecraft",
      },
      {
        src: "/images/games/minecraft/screenshot-03.jpg",
        alt: "A player faces a bogged in a mangrove swamp in Minecraft",
      },
      {
        src: "/images/games/minecraft/screenshot-04.jpg",
        alt: "A crafter and copper blocks in a Minecraft trial chamber",
      },
      {
        src: "/images/games/minecraft/screenshot-05.jpg",
        alt: "A player uses a mace in a Minecraft trial chamber",
      },
    ],
    imageCredit:
      "Official Minecraft key art and screenshots © Mojang Studios / Microsoft. Used for identification and commentary.",
    imageSourceUrl: "https://www.minecraft.net/en-us/article/key-art-update",
    accent: "#6FD08C",
    description:
      "A block-building survival sandbox where the same world can be a quiet creative canvas, a hard survival run, or a shared server project.",
    overview: [
      "Minecraft is a sandbox game built around placing and breaking blocks in procedurally generated worlds. Survival mode adds hunger, hostile mobs, crafting, mining, and progression toward dimensions like the Nether and the End; Creative mode removes those pressures and turns the game into a building tool.",
      "The PC release exists in two main editions: Java Edition, known for mods and technical redstone, and Bedrock Edition, known for cross-platform play. Commands, world settings, and some mechanics differ between them, so platform-specific instructions matter.",
    ],
    funFact:
      "Minecraft's world generation is driven by seeds, so a single string can reproduce the same terrain features in a new world. Two worlds with the same seed can still look different depending on the edition and version.",
    tags: [
      "sandbox",
      "survival",
      "crafting",
      "blocks",
      "multiplayer",
      "redstone",
      "java",
      "bedrock",
    ],
    featured: false,
    popularity: 100,
    relatedGames: ["valheim", "terraria", "project-zomboid"],
  },
  {
    slug: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    tagline: "A slow-burn western about loyalty, violence, and the end of an era.",
    genres: ["Action-adventure", "Open world", "Western"],
    developer: "Rockstar Games",
    publisher: "Rockstar Games",
    releaseDate: "2018-10-26",
    releaseYear: 2018,
    platforms: ["PC", "PS4", "Xbox One"],
    modes: ["Single-player", "Red Dead Online"],
    coverImage: "/images/games/red-dead-redemption-2/cover.jpg",
    coverAlt: "Official cover art for Red Dead Redemption 2",
    heroImage: "/images/games/red-dead-redemption-2/hero.jpg",
    heroAlt:
      "Arthur Morgan rides with the gang across a sunlit field in Red Dead Redemption 2",
    screenshots: [
      {
        src: "/images/games/red-dead-redemption-2/screenshot-01.jpg",
        alt: "Arthur Morgan rides with the gang at sunset in Red Dead Redemption 2",
      },
      {
        src: "/images/games/red-dead-redemption-2/screenshot-02.jpg",
        alt: "Arthur and another rider approach a snowy camp in Red Dead Redemption 2",
      },
      {
        src: "/images/games/red-dead-redemption-2/screenshot-03.jpg",
        alt: "The gang rows a boat through a misty swamp at night in Red Dead Redemption 2",
      },
      {
        src: "/images/games/red-dead-redemption-2/screenshot-04.jpg",
        alt: "Arthur Morgan draws a revolver during a close-range gunfight in Red Dead Redemption 2",
      },
      {
        src: "/images/games/red-dead-redemption-2/screenshot-05.jpg",
        alt: "A portrait of Arthur Morgan in Red Dead Redemption 2",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Rockstar Games. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/1174180/Red_Dead_Redemption_2/",
    accent: "#E06C4F",
    description:
      "Rockstar's detailed open-world western follows Arthur Morgan and the Van der Linde gang as their outlaw life becomes impossible to sustain.",
    overview: [
      "Red Dead Redemption 2 is a third-person open-world western set in 1899. Players control Arthur Morgan, a senior member of the Van der Linde gang, as the group flees law enforcement and tries to hold onto a way of life that is disappearing.",
      "Its design is intentionally deliberate: animations have weight, travel takes time, and the camp is a social space as much as a mechanic. Hunting, horse care, honor, and small interactions with strangers all feed into the tone of the story.",
    ],
    funFact:
      "The game's honor system changes dialogue, prices, and some cutscenes, but it is not a simple good-versus-evil meter. Actions are judged in context, and the story keeps asking whether redemption is something a person can earn.",
    tags: [
      "western",
      "open world",
      "story rich",
      "rockstar",
      "hunting",
      "honor",
      "arthur morgan",
    ],
    featured: false,
    popularity: 94,
    relatedGames: [
      "kingdom-come-deliverance",
      "grand-theft-auto-v",
      "resident-evil-4",
    ],
  },
  {
    slug: "starfield",
    title: "Starfield",
    tagline: "A galaxy of factions, frontiers, and very human problems.",
    genres: ["Open-world RPG", "Sci-fi", "Space"],
    developer: "Bethesda Game Studios",
    publisher: "Bethesda Softworks",
    releaseDate: "2023-09-06",
    releaseYear: 2023,
    platforms: ["PC", "Xbox Series X|S"],
    modes: ["Single-player"],
    coverImage: "/images/games/starfield/cover.jpg",
    coverAlt: "Official cover art for Starfield",
    heroImage: "/images/games/starfield/hero.jpg",
    heroAlt:
      "A starship rests on a rocky world beneath a ringed planet in Starfield",
    screenshots: [
      {
        src: "/images/games/starfield/screenshot-01.jpg",
        alt: "A pilot sits inside a spacecraft cockpit above a planet in Starfield",
      },
      {
        src: "/images/games/starfield/screenshot-02.jpg",
        alt: "A starship accelerates into a bright gravity jump in Starfield",
      },
      {
        src: "/images/games/starfield/screenshot-03.jpg",
        alt: "An astronaut stands on a rocky moon beneath a ringed planet in Starfield",
      },
      {
        src: "/images/games/starfield/screenshot-04.jpg",
        alt: "A futuristic city skyline rises beyond a landscaped park in Starfield",
      },
      {
        src: "/images/games/starfield/screenshot-05.jpg",
        alt: "A starship exchanges fire near a planet in Starfield",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Bethesda Game Studios / Bethesda Softworks. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1716740/Starfield/",
    accent: "#5B9BD5",
    description:
      "Bethesda's space RPG follows Constellation across the Settled Systems, mixing faction politics, ship building, surveying, and planetary exploration.",
    overview: [
      "Starfield is set in the Settled Systems, a cluster of colonized star systems where old political tensions, corporate interests, and independent settlers all compete for a future. Players create a character, join Constellation, and travel between handcrafted cities and procedurally generated worlds.",
      "Compared with Bethesda's fantasy games, Starfield leans harder into systems: ships, cargo, surveying, outposts, and crew. The opening hours are easiest if you follow the main thread long enough to unlock those tools, then decide which parts of the sandbox you actually want to live in.",
    ],
    funFact:
      "Starfield's ship builder treats a ship as a set of functional modules rather than a single vehicle. Reactors, grav drives, fuel tanks, cargo holds, and weapons all affect what the ship can do, so two ships of the same shape can behave very differently.",
    tags: [
      "space",
      "sci-fi",
      "bethesda",
      "exploration",
      "factions",
      "ships",
      "outposts",
    ],
    featured: true,
    popularity: 87,
    relatedGames: [
      "xcom-2",
      "mass-effect-legendary-edition",
      "the-elder-scrolls-v-skyrim",
    ],
  },
  {
    slug: "hogwarts-legacy",
    title: "Hogwarts Legacy",
    tagline:
      "A wizarding open world built around curiosity, classrooms, and forbidden corridors.",
    genres: ["Open-world RPG", "Fantasy", "Action-adventure"],
    developer: "Avalanche Software",
    publisher: "Warner Bros. Games",
    releaseDate: "2023-02-10",
    releaseYear: 2023,
    platforms: [
      "PC",
      "PS5",
      "Xbox Series X|S",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/hogwarts-legacy/cover.jpg",
    coverAlt: "Official cover art for Hogwarts Legacy",
    heroImage: "/images/games/hogwarts-legacy/hero.jpg",
    heroAlt:
      "A student and a hippogriff look toward Hogwarts castle across the lake in Hogwarts Legacy",
    screenshots: [
      {
        src: "/images/games/hogwarts-legacy/screenshot-01.jpg",
        alt: "Students gather on the Grand Staircase inside Hogwarts in Hogwarts Legacy",
      },
      {
        src: "/images/games/hogwarts-legacy/screenshot-02.jpg",
        alt: "The player rides a hippogriff above the lake near Hogwarts in Hogwarts Legacy",
      },
      {
        src: "/images/games/hogwarts-legacy/screenshot-03.jpg",
        alt: "A professor and student practice magic in the Hogwarts library in Hogwarts Legacy",
      },
      {
        src: "/images/games/hogwarts-legacy/screenshot-04.jpg",
        alt: "A wizard faces a giant spider in the Forbidden Forest in Hogwarts Legacy",
      },
      {
        src: "/images/games/hogwarts-legacy/screenshot-05.jpg",
        alt: "A wizard casts a spell at a troll in ancient ruins in Hogwarts Legacy",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Avalanche Software / Warner Bros. Games. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/990080/Hogwarts_Legacy/",
    accent: "#C9A24B",
    description:
      "An open-world action RPG set in the wizarding world of the late 1800s, with spell combat, school life, and a mystery beneath the Scottish Highlands.",
    overview: [
      "Hogwarts Legacy is an open-world action RPG set in the wizarding world of the late 1800s. Players begin as a new fifth-year student at Hogwarts, learn spells in classes, and gradually uncover a mystery that reaches beyond the castle grounds.",
      "Combat is built around combining spells rather than relying on a single favorite. Exploration rewards attention: optional classrooms, caves, and hamlets hide gear, puzzles, and small stories. The game's tone is generally lighter than the source films, but its world is designed for players who want to live inside the school as much as fight outside it.",
    ],
    funFact:
      "Hogwarts Legacy is set roughly a century before the Harry Potter books, which lets the game use familiar locations and families without putting the player in the middle of a story already told.",
    tags: [
      "hogwarts",
      "wizarding world",
      "magic",
      "open world",
      "spells",
      "school",
      "exploration",
    ],
    featured: true,
    popularity: 91,
    relatedGames: [
      "the-witcher-3",
      "baldurs-gate-3",
      "god-of-war",
    ],
  },
  {
    slug: "god-of-war",
    title: "God of War",
    tagline: "A father, a son, and a pantheon that will not let them pass.",
    genres: ["Action-adventure", "Hack and slash", "Mythology"],
    developer: "Santa Monica Studio",
    publisher: "PlayStation Publishing LLC",
    releaseDate: "2018-04-20",
    releaseYear: 2018,
    platforms: ["PC", "PS5", "PS4"],
    modes: ["Single-player"],
    coverImage: "/images/games/god-of-war/cover.jpg",
    coverAlt: "Official cover art for God of War",
    heroImage: "/images/games/god-of-war/hero.jpg",
    heroAlt:
      "Kratos and Atreus stand with the Leviathan Axe in a misty Norse landscape in God of War",
    screenshots: [
      {
        src: "/images/games/god-of-war/screenshot-01.jpg",
        alt: "Kratos stands in a misty forest with the Leviathan Axe in God of War",
      },
      {
        src: "/images/games/god-of-war/screenshot-02.jpg",
        alt: "Kratos faces the giant World Serpent in God of War",
      },
      {
        src: "/images/games/god-of-war/screenshot-03.jpg",
        alt: "Kratos battles a massive enemy in a ruined temple in God of War",
      },
      {
        src: "/images/games/god-of-war/screenshot-04.jpg",
        alt: "Kratos and Atreus track a deer through a forest in God of War",
      },
      {
        src: "/images/games/god-of-war/screenshot-05.jpg",
        alt: "Kratos and Atreus approach an ancient stone gate in God of War",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Santa Monica Studio / PlayStation Publishing LLC. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1593500/God_of_War/",
    accent: "#C95748",
    description:
      "A cinematic action-adventure that follows Kratos and Atreus through the Norse realms, mixing weighty combat, exploration, and a deeply personal story.",
    overview: [
      "God of War follows Kratos and his son Atreus through the Norse realms. The game pairs close, weighty combat with a quieter story about inheritance, grief, and the difficulty of being a parent.",
      "Exploration is structured around a central lake that opens into optional islands, realms, and combat challenges. The camera rarely cuts away, which keeps conversations and fights in the same continuous space. Upgrades are split between Kratos's weapons and armor and Atreus's abilities, so both characters remain part of the build.",
    ],
    funFact:
      "The game is famous for presenting most of its journey as one continuous camera shot. The effect is especially noticeable in transitions between exploration, conversation, and combat.",
    tags: [
      "norse",
      "kratos",
      "atreus",
      "action",
      "mythology",
      "father son",
      "playstation",
    ],
    featured: true,
    popularity: 93,
    relatedGames: [
      "batman-arkham-knight",
      "elden-ring",
      "sekiro-shadows-die-twice",
    ],
  },
  {
    slug: "sekiro-shadows-die-twice",
    title: "Sekiro: Shadows Die Twice",
    tagline:
      "Steel, posture, and a war-torn Japan that punishes hesitation.",
    genres: ["Action-adventure", "Soulslike", "Stealth"],
    developer: "FromSoftware",
    publisher: "Activision",
    releaseDate: "2019-03-22",
    releaseYear: 2019,
    platforms: ["PC", "PS4", "Xbox One"],
    modes: ["Single-player"],
    coverImage: "/images/games/sekiro-shadows-die-twice/cover.jpg",
    coverAlt: "Official cover art for Sekiro: Shadows Die Twice",
    heroImage: "/images/games/sekiro-shadows-die-twice/hero.jpg",
    heroAlt:
      "Sekiro stands with his sword before a burning temple in Sekiro: Shadows Die Twice",
    screenshots: [
      {
        src: "/images/games/sekiro-shadows-die-twice/screenshot-01.jpg",
        alt: "Sekiro grapples through the air above a burning temple in Sekiro: Shadows Die Twice",
      },
      {
        src: "/images/games/sekiro-shadows-die-twice/screenshot-02.jpg",
        alt: "Sekiro faces a spear-wielding samurai in the snow in Sekiro: Shadows Die Twice",
      },
      {
        src: "/images/games/sekiro-shadows-die-twice/screenshot-03.jpg",
        alt: "Sekiro clashes blades with an enemy in a storm of red leaves in Sekiro: Shadows Die Twice",
      },
      {
        src: "/images/games/sekiro-shadows-die-twice/screenshot-04.jpg",
        alt: "Sekiro stands on a temple rooftop above autumn trees in Sekiro: Shadows Die Twice",
      },
      {
        src: "/images/games/sekiro-shadows-die-twice/screenshot-05.jpg",
        alt: "Sekiro holds a glowing red item in a dark room in Sekiro: Shadows Die Twice",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © FromSoftware / Activision. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/814380/Sekiro_Shadows_Die_Twice/",
    accent: "#A94436",
    description:
      "FromSoftware's focused action game about posture, deflection, and a shinobi caught between loyalty and revenge in Sengoku-era Japan.",
    overview: [
      "Sekiro: Shadows Die Twice is a focused action game set in a fictionalized Sengoku-era Japan. Players control a shinobi known as Wolf, fighting through fortified castles, mountain temples, and sunken valleys while protecting a young lord.",
      "Combat is built around posture and deflection rather than stamina bars and dodge rolls. Enemies recover posture when they are healthy, so the most reliable path is often to attack, deflect the response, and keep the pressure on. Stealth, prosthetics, and shinobi tools provide alternatives, but the sword remains the core of every encounter.",
    ],
    funFact:
      "Sekiro's posture system means a fight can end without draining the last sliver of health. A well-timed deflection can break an enemy's guard and open the way to a deathblow.",
    tags: [
      "fromsoftware",
      "shinobi",
      "sengoku",
      "posture",
      "deflection",
      "boss fights",
      "stealth",
    ],
    featured: false,
    popularity: 90,
    relatedGames: [
      "batman-arkham-knight",
      "dark-souls-iii",
      "elden-ring",
    ],
  },
  {
    slug: "the-elder-scrolls-v-skyrim",
    title: "The Elder Scrolls V: Skyrim",
    tagline: "A province of dragons, factions, and a thousand unfinished quests.",
    genres: ["Open-world RPG", "Fantasy", "First-person"],
    developer: "Bethesda Game Studios",
    publisher: "Bethesda Softworks",
    releaseDate: "2011-11-11",
    releaseYear: 2011,
    platforms: [
      "PC",
      "PS5",
      "Xbox Series X|S",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/the-elder-scrolls-v-skyrim/cover.jpg",
    coverAlt: "Official cover art for The Elder Scrolls V: Skyrim",
    heroImage: "/images/games/the-elder-scrolls-v-skyrim/hero.jpg",
    heroAlt:
      "An armored warrior stands beside a dragon priest mask in The Elder Scrolls V: Skyrim",
    screenshots: [
      {
        src: "/images/games/the-elder-scrolls-v-skyrim/screenshot-01.jpg",
        alt: "Snow-covered ruins rise in the Skyrim wilderness",
      },
      {
        src: "/images/games/the-elder-scrolls-v-skyrim/screenshot-02.jpg",
        alt: "The tundra stretches toward distant ruins at sunset in Skyrim",
      },
      {
        src: "/images/games/the-elder-scrolls-v-skyrim/screenshot-03.jpg",
        alt: "A birch forest turns gold in The Elder Scrolls V: Skyrim",
      },
      {
        src: "/images/games/the-elder-scrolls-v-skyrim/screenshot-04.jpg",
        alt: "A warrior channels green magic during a dragon fight in Skyrim",
      },
      {
        src: "/images/games/the-elder-scrolls-v-skyrim/screenshot-05.jpg",
        alt: "A walled city rises above the tundra in Skyrim",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for The Elder Scrolls V: Skyrim Special Edition © Bethesda Game Studios / Bethesda Softworks. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/489830/The_Elder_Scrolls_V_Skyrim_Special_Edition/",
    accent: "#6F8F83",
    description:
      "Bethesda's enduring fantasy RPG about dragons, civil war, and the freedom to ignore the main quest for a hundred hours.",
    overview: [
      "Skyrim is an open-world fantasy RPG set in a cold northern province on the brink of civil war. Players create a character, escape a dragon attack, and become the Dragonborn, a figure with the power to absorb dragon souls and learn shouts.",
      "The main quest is only one thread. Guilds, daedric shrines, faction politics, and random caves all compete for attention. The game's lasting appeal comes from how many systems can be ignored or combined: smithing, enchanting, alchemy, stealth, magic, and the mod scene that grew around the PC release.",
    ],
    funFact:
      "Skyrim's Radiant quest system can generate repeatable tasks from templates, which is why some side quests feel endlessly available and slightly different from one character to the next.",
    tags: [
      "skyrim",
      "elder scrolls",
      "dragonborn",
      "mods",
      "open world",
      "bethesda",
      "fantasy",
    ],
    featured: true,
    popularity: 95,
    relatedGames: [
      "the-elder-scrolls-iv-oblivion",
      "fallout-4",
      "fallout-new-vegas",
    ],
  },
  {
    slug: "stardew-valley",
    title: "Stardew Valley",
    tagline: "A farm, a town, and the quiet discipline of a better season.",
    genres: ["Farming sim", "Life sim", "RPG"],
    developer: "ConcernedApe",
    publisher: "ConcernedApe",
    releaseDate: "2016-02-26",
    releaseYear: 2016,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
      "Mobile",
    ],
    modes: ["Single-player", "Online co-op"],
    coverImage: "/images/games/stardew-valley/cover.jpg",
    coverAlt: "Official cover art for Stardew Valley",
    heroImage: "/images/games/stardew-valley/hero.jpg",
    heroAlt: "Pixel-art farm, forest, and beach scenes from Stardew Valley",
    screenshots: [
      {
        src: "/images/games/stardew-valley/screenshot-01.jpg",
        alt: "A farm with crops, animals, and a farmhouse in Stardew Valley",
      },
      {
        src: "/images/games/stardew-valley/screenshot-02.jpg",
        alt: "The player explores a dark mine with ladders in Stardew Valley",
      },
      {
        src: "/images/games/stardew-valley/screenshot-03.jpg",
        alt: "Villagers gather in the Calico Desert in Stardew Valley",
      },
      {
        src: "/images/games/stardew-valley/screenshot-04.jpg",
        alt: "A storm lights up a forest farm at night in Stardew Valley",
      },
      {
        src: "/images/games/stardew-valley/screenshot-05.jpg",
        alt: "The Governor speaks at a beachside gathering in Stardew Valley",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © ConcernedApe. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/413150/Stardew_Valley/",
    accent: "#D9A441",
    description:
      "A farming and life sim about rebuilding an inherited farm, befriending a town, and choosing how much of each day to give away.",
    overview: [
      "Stardew Valley is a farming and life sim about inheriting a neglected farm in a small town. Days are built around energy, weather, seasons, and the choice of what to do before the light runs out.",
      "The game is not just about crops. Fishing, mining, foraging, cooking, relationships, the Community Center, and optional combat all feed into a year that can be as relaxed or as optimized as the player wants. Multiplayer lets up to four players share a farm, though the pacing changes when several people divide the chores.",
    ],
    funFact:
      "ConcernedApe designed, programmed, wrote, and composed most of Stardew Valley himself before release. The game's single-creator history is part of why its small-town routines feel so consistent.",
    tags: [
      "farming",
      "cozy",
      "pixel art",
      "relationships",
      "fishing",
      "community center",
      "indie",
    ],
    featured: false,
    popularity: 92,
    relatedGames: ["rimworld", "terraria", "the-sims-4"],
  },
  {
    slug: "hades",
    title: "Hades",
    tagline:
      "A family argument with swords, gods, and an extremely long staircase.",
    genres: ["Roguelike", "Action RPG", "Dungeon crawler"],
    developer: "Supergiant Games",
    publisher: "Supergiant Games",
    releaseDate: "2020-09-17",
    releaseYear: 2020,
    platforms: [
      "PC",
      "macOS",
      "Nintendo Switch",
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Xbox One",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/hades/cover.jpg",
    coverAlt: "Official cover art for Hades",
    heroImage: "/images/games/hades/hero.jpg",
    heroAlt:
      "Zagreus holds a glowing sword before the fiery landscape of the underworld in Hades",
    screenshots: [
      {
        src: "/images/games/hades/screenshot-01.jpg",
        alt: "Zagreus fights enemies in a green-lit chamber of the underworld in Hades",
      },
      {
        src: "/images/games/hades/screenshot-02.jpg",
        alt: "Zagreus speaks with Hades in the House of Hades in Hades",
      },
      {
        src: "/images/games/hades/screenshot-03.jpg",
        alt: "Zagreus battles through a fiery arena beneath a storm of embers in Hades",
      },
      {
        src: "/images/games/hades/screenshot-04.jpg",
        alt: "Zagreus crosses a green-lit chamber filled with glowing hazards in Hades",
      },
      {
        src: "/images/games/hades/screenshot-05.jpg",
        alt: "Zagreus approaches a red-lit doorway flanked by statues in Hades",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Supergiant Games. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1145360/Hades/",
    accent: "#E0623F",
    description:
      "A fast, narrative-driven roguelike about escaping the underworld, where every failed run makes Zagreus stronger and the House of Hades more complicated.",
    overview: [
      "Hades is a rogue-like dungeon crawler about Zagreus, the son of Hades, trying to fight his way out of the underworld. Each escape attempt is assembled from Olympian boons, a chosen weapon, and the upgrades Zagreus has earned across previous deaths.",
      "The story does not wait for a successful run. Characters in the House of Hades react to what happened, relationships develop between attempts, and new dialogue keeps the repeated structure from feeling static. The result is a game where failure is both a combat lesson and a narrative engine.",
    ],
    funFact:
      "Supergiant built the story around repetition: characters comment on how Zagreus died and what he accomplished, and the dialogue system is designed to stay coherent across dozens of runs.",
    tags: [
      "greek mythology",
      "roguelike",
      "zagreus",
      "supergiant games",
      "boons",
      "underworld",
      "replayable",
    ],
    featured: true,
    popularity: 93,
    relatedGames: ["binding-of-isaac-rebirth", "dead-cells", "slay-the-spire"],
  },
  {
    slug: "hollow-knight",
    title: "Hollow Knight",
    tagline:
      "A small knight, a fallen kingdom, and a map that keeps getting deeper.",
    genres: ["Metroidvania", "Action-adventure", "Indie"],
    developer: "Team Cherry",
    publisher: "Team Cherry",
    releaseDate: "2017-02-24",
    releaseYear: 2017,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "Nintendo Switch",
      "PS4",
      "Xbox One",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/hollow-knight/cover.jpg",
    coverAlt: "Official cover art for Hollow Knight",
    heroImage: "/images/games/hollow-knight/hero.jpg",
    heroAlt:
      "The Knight stands with a nail against a pale light in a dark cavern in Hollow Knight",
    screenshots: [
      {
        src: "/images/games/hollow-knight/screenshot-01.jpg",
        alt: "The Knight faces a large armored bug in a glowing cavern in Hollow Knight",
      },
      {
        src: "/images/games/hollow-knight/screenshot-02.jpg",
        alt: "The Knight stands on a stone bridge above a turquoise lake in Hollow Knight",
      },
      {
        src: "/images/games/hollow-knight/screenshot-03.jpg",
        alt: "The Knight approaches a tall red-lit shrine in a mist-filled cavern in Hollow Knight",
      },
      {
        src: "/images/games/hollow-knight/screenshot-04.jpg",
        alt: "The Knight stands before a brilliant crystal formation in Hollow Knight",
      },
      {
        src: "/images/games/hollow-knight/screenshot-05.jpg",
        alt: "The in-game map shows the Forgotten Crossroads and City of Tears in Hollow Knight",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Team Cherry. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/367520/Hollow_Knight/",
    accent: "#8EC9D8",
    description:
      "A hand-drawn metroidvania about a small knight descending through the ruined kingdom of Hallownest, where exploration, precise combat, and silence do most of the storytelling.",
    overview: [
      "Hollow Knight casts the player as a silent knight entering Hallownest, a subterranean kingdom whose tunnels, cities, and shrines are now overrun by hostile creatures. Progress depends on learning the map, finding movement abilities, and deciding when a fight is worth the risk.",
      "Combat is deliberate and readable: a short-range nail, spells, and charms that change how the knight approaches encounters. The game rarely explains its history directly. Item descriptions, architecture, and the few characters who still speak are the main sources of lore.",
    ],
    funFact:
      "The Knight never speaks. Almost everything about Hallownest is communicated through environmental details, item descriptions, and NPC dialogue, which is why the game's story supports so many interpretations.",
    tags: [
      "metroidvania",
      "hallownest",
      "indie",
      "exploration",
      "charms",
      "team cherry",
      "hand drawn",
    ],
    featured: true,
    popularity: 95,
    relatedGames: ["undertale", "dead-cells", "cuphead"],
  },
  {
    slug: "disco-elysium",
    title: "Disco Elysium",
    tagline:
      "A murder investigation conducted by the worst possible person for the job.",
    genres: ["CRPG", "Detective", "Narrative"],
    developer: "ZA/UM",
    publisher: "ZA/UM",
    releaseDate: "2019-10-15",
    releaseYear: 2019,
    platforms: [
      "PC",
      "macOS",
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Xbox One",
      "Nintendo Switch",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/disco-elysium/cover.jpg",
    coverAlt: "Official cover art for Disco Elysium - The Final Cut",
    heroImage: "/images/games/disco-elysium/hero.jpg",
    heroAlt:
      "An expressionist painting of Revachol's harbor and distant skyline in Disco Elysium",
    screenshots: [
      {
        src: "/images/games/disco-elysium/screenshot-01.jpg",
        alt: "Harry and Kim investigate a snow-covered courtyard in Disco Elysium",
      },
      {
        src: "/images/games/disco-elysium/screenshot-02.jpg",
        alt: "The character sheet shows Intellect, Psyche, Physique, and Motorics skills in Disco Elysium",
      },
      {
        src: "/images/games/disco-elysium/screenshot-03.jpg",
        alt: "The inventory screen shows Harry's clothes and a Samaran conical hat in Disco Elysium",
      },
      {
        src: "/images/games/disco-elysium/screenshot-04.jpg",
        alt: "The Thought Cabinet screen shows the HoboCop thought in Disco Elysium",
      },
      {
        src: "/images/games/disco-elysium/screenshot-05.jpg",
        alt: "A skill check succeeds during a conversation in Disco Elysium",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © ZA/UM. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/632470/Disco_Elysium_The_Final_Cut/",
    accent: "#D98A5C",
    description:
      "A detective RPG with no combat and an argumentative narrator, where skills, politics, and failure shape an investigation in the ruined city of Revachol.",
    overview: [
      "Disco Elysium begins with a detective waking up with no memory of who he is or why he is in the district of Martinaise. The investigation is the spine of the game, but the real work is deciding what kind of person the detective is willing to become.",
      "Disco Elysium replaces a conventional combat system with skill checks, dialogue, and internal voices. Intellect, Psyche, Physique, and Motorics shape what the detective notices and how he responds. Failure is not a dead end; it often opens a stranger and more revealing path.",
    ],
    funFact:
      "Disco Elysium grew out of a tabletop campaign and a novel set in the same world. That history shows in the game's dense political vocabulary and its willingness to let conversations wander far from the case.",
    tags: [
      "revachol",
      "detective",
      "crpg",
      "skills",
      "politics",
      "za/um",
      "no combat",
    ],
    featured: true,
    popularity: 90,
    relatedGames: ["dishonored-2", "outer-wilds", "la-noire"],
  },
  {
    slug: "fallout-new-vegas",
    title: "Fallout: New Vegas",
    tagline:
      "A courier, a chip, and a desert full of people with plans for the future.",
    genres: ["Open-world RPG", "Post-apocalyptic", "First-person"],
    developer: "Obsidian Entertainment",
    publisher: "Bethesda Softworks",
    releaseDate: "2010-10-19",
    releaseYear: 2010,
    platforms: ["PC", "PS3", "Xbox 360"],
    modes: ["Single-player"],
    coverImage: "/images/games/fallout-new-vegas/cover.jpg",
    coverAlt: "Official cover art for Fallout: New Vegas",
    heroImage: "/images/games/fallout-new-vegas/hero.jpg",
    heroAlt:
      "A courier walks toward the lights of New Vegas across the Mojave Wasteland in Fallout: New Vegas",
    screenshots: [
      {
        src: "/images/games/fallout-new-vegas/screenshot-01.jpg",
        alt: "A heavily armored raider aims a weapon in the Mojave Wasteland in Fallout: New Vegas",
      },
      {
        src: "/images/games/fallout-new-vegas/screenshot-02.jpg",
        alt: "The player and a companion fight through a fiery ambush in Fallout: New Vegas",
      },
      {
        src: "/images/games/fallout-new-vegas/screenshot-03.jpg",
        alt: "A weathered desert town street stretches under a cloudy sky in Fallout: New Vegas",
      },
      {
        src: "/images/games/fallout-new-vegas/screenshot-04.jpg",
        alt: "An NCR trooper fires at floating robots in the Mojave Wasteland in Fallout: New Vegas",
      },
      {
        src: "/images/games/fallout-new-vegas/screenshot-05.jpg",
        alt: "The companion command wheel appears during exploration in Fallout: New Vegas",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Obsidian Entertainment / Bethesda Softworks. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/22380/Fallout_New_Vegas/",
    accent: "#C98B3E",
    description:
      "Obsidian's post-apocalyptic RPG sets a courier loose in the Mojave, where faction loyalty, old-world technology, and personal grudges decide the future of New Vegas.",
    overview: [
      "Fallout: New Vegas begins with a courier being shot and left for dead. The search for answers leads into a power struggle over the Mojave: the New California Republic, Caesar's Legion, the mysterious Mr. House, and the people who want no ruler at all.",
      "Its reputation system and skill checks make the world feel political in a way few open-world games manage. Speech, medicine, repair, and even clothing can change how a conversation unfolds. The main story is substantial, but the side quests are where the game's arguments about power and survival become concrete.",
    ],
    funFact:
      "New Vegas was built on Fallout 3's engine under a short production schedule, yet its faction reputation system and ammo-crafting options gave the game a distinctly different identity from its predecessor.",
    tags: [
      "mojave",
      "ncr",
      "caesar's legion",
      "mr house",
      "obsidian",
      "post apocalyptic",
      "factions",
    ],
    featured: true,
    popularity: 96,
    relatedGames: [
      "fallout-4",
      "mass-effect-legendary-edition",
      "starfield",
    ],
  },
  {
    slug: "nier-automata",
    title: "NieR:Automata",
    tagline:
      "Androids, machines, and the stories they tell themselves about being alive.",
    genres: ["Action RPG", "Sci-fi", "Hack and slash"],
    developer: "PlatinumGames",
    publisher: "Square Enix",
    releaseDate: "2017-03-17",
    releaseYear: 2017,
    platforms: ["PC", "PS4", "Xbox One", "Nintendo Switch"],
    modes: ["Single-player"],
    coverImage: "/images/games/nier-automata/cover.jpg",
    coverAlt: "Official cover art for NieR:Automata",
    heroImage: "/images/games/nier-automata/hero.jpg",
    heroAlt:
      "2B, 9S, and A2 stand among machine lifeforms in an overgrown ruined city in NieR:Automata",
    screenshots: [
      {
        src: "/images/games/nier-automata/screenshot-01.jpg",
        alt: "2B and 9S fight a machine in an overgrown city in NieR:Automata",
      },
      {
        src: "/images/games/nier-automata/screenshot-02.jpg",
        alt: "2B stands with her sword in a ruined, overgrown city in NieR:Automata",
      },
      {
        src: "/images/games/nier-automata/screenshot-03.jpg",
        alt: "2B faces a towering multi-legged machine in NieR:Automata",
      },
      {
        src: "/images/games/nier-automata/screenshot-04.jpg",
        alt: "2B speaks with a small machine in a dark industrial area in NieR:Automata",
      },
      {
        src: "/images/games/nier-automata/screenshot-05.jpg",
        alt: "2B and 9S look out over an overgrown city from a cliff in NieR:Automata",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © PlatinumGames / Square Enix. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/524220/NieRAutomata/",
    accent: "#A9B8B3",
    description:
      "A stylish action RPG about androids, machines, and the stories people build to survive a ruined world.",
    overview: [
      "NieR:Automata follows 2B, 9S, and A2 through a war between androids and machine lifeforms. The combat is fast and expressive, built around weapon sets, dodging, and plug-in chips that let players tune everything from attack power to automatic assistance.",
      "The story is structured around multiple routes. Finishing one route does not mean the game is over, and the later perspectives change how earlier events read. The game uses its interface, camera, and even its credits to make those themes part of the experience rather than just the dialogue.",
    ],
    funFact:
      "The game's multiple routes are not bonus content tacked onto one ending. They are the main narrative structure, and later routes deliberately revisit familiar places with a different point of view.",
    tags: [
      "androids",
      "machines",
      "multiple endings",
      "platinumgames",
      "yoko taro",
      "sci-fi",
      "action rpg",
    ],
    featured: false,
    popularity: 92,
    relatedGames: ["persona-5-royal", "bioshock-remastered", "cyberpunk-2077"],
  },
  {
    slug: "resident-evil-4",
    title: "Resident Evil 4",
    tagline:
      "A rescue mission that turns into a fight for every bullet and every inch of ground.",
    genres: ["Survival horror", "Third-person shooter", "Action"],
    developer: "CAPCOM",
    publisher: "CAPCOM",
    releaseDate: "2023-03-24",
    releaseYear: 2023,
    platforms: [
      "PC",
      "macOS",
      "PS5",
      "Xbox Series X|S",
      "PS4",
      "iOS",
    ],
    modes: ["Single-player", "PS VR2"],
    coverImage: "/images/games/resident-evil-4/cover.jpg",
    coverAlt: "Official cover art for Resident Evil 4",
    heroImage: "/images/games/resident-evil-4/hero.jpg",
    heroAlt:
      "Leon Kennedy stands in a dark, misty forest in Resident Evil 4",
    screenshots: [
      {
        src: "/images/games/resident-evil-4/screenshot-01.jpg",
        alt: "Leon stands in a foggy forest beside a wooden grave marker in Resident Evil 4",
      },
      {
        src: "/images/games/resident-evil-4/screenshot-02.jpg",
        alt: "Leon approaches a weathered house in the rain in Resident Evil 4",
      },
      {
        src: "/images/games/resident-evil-4/screenshot-03.jpg",
        alt: "Leon confronts a bloodied villager in a dark room in Resident Evil 4",
      },
      {
        src: "/images/games/resident-evil-4/screenshot-04.jpg",
        alt: "A burning village tower rises beyond a gate in Resident Evil 4",
      },
      {
        src: "/images/games/resident-evil-4/screenshot-05.jpg",
        alt: "Leon looks through a rain-streaked window in Resident Evil 4",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © CAPCOM. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/2050650/Resident_Evil_4/",
    accent: "#B4473D",
    description:
      "A remake of the survival-horror landmark that tightens the original's mix of resource pressure, precise shooting, and panicked close-quarters escapes.",
    overview: [
      "Resident Evil 4 follows Leon S. Kennedy to a rural European village on a rescue mission. The village is hostile from the first minute, and the game's tension comes from managing space, ammo, healing items, and the knife while enemies keep closing in.",
      "The 2023 remake keeps the original's over-the-shoulder framing but reworks movement, crafting, knife durability, and side requests. Combat rewards staggering enemies with precise shots and following up with melee, while the attaché case turns inventory space into a small puzzle of its own.",
    ],
    funFact:
      "The original Resident Evil 4 helped popularize the over-the-shoulder third-person camera in action games. The remake keeps that tight framing while giving Leon more freedom to move and parry.",
    tags: [
      "survival horror",
      "leon kennedy",
      "plagas",
      "capcom",
      "remake",
      "third person",
      "resource management",
    ],
    featured: false,
    popularity: 94,
    relatedGames: [
      "red-dead-redemption-2",
      "god-of-war",
      "fallout-new-vegas",
    ],
  },
  {
    slug: "grand-theft-auto-iv",
    title: "Grand Theft Auto IV",
    tagline:
      "A cold welcome to Liberty City, where every favor has a price.",
    genres: ["Open-world action-adventure", "Crime", "Third-person"],
    developer: "Rockstar North / Rockstar Toronto",
    publisher: "Rockstar Games",
    releaseDate: "2008-04-29",
    releaseYear: 2008,
    platforms: ["PC", "PS3", "Xbox 360"],
    modes: ["Single-player"],
    coverImage: "/images/games/grand-theft-auto-iv/cover.jpg",
    coverAlt:
      "Official cover art for Grand Theft Auto IV and Episodes from Liberty City",
    heroImage: "/images/games/grand-theft-auto-iv/hero.jpg",
    heroAlt:
      "A classic car is parked by the river at sunset in Liberty City in Grand Theft Auto IV",
    screenshots: [
      {
        src: "/images/games/grand-theft-auto-iv/screenshot-01.jpg",
        alt: "A car crashes through a Liberty City street as glass shatters in Grand Theft Auto IV",
      },
      {
        src: "/images/games/grand-theft-auto-iv/screenshot-02.jpg",
        alt: "A classic car is parked by the river at sunset in Liberty City in Grand Theft Auto IV",
      },
      {
        src: "/images/games/grand-theft-auto-iv/screenshot-03.jpg",
        alt: "A man in a suit holds a shotgun in a dark room in Grand Theft Auto IV",
      },
      {
        src: "/images/games/grand-theft-auto-iv/screenshot-04.jpg",
        alt: "Niko Bellic stands in front of the 69th Street Diner in Liberty City in Grand Theft Auto IV",
      },
      {
        src: "/images/games/grand-theft-auto-iv/screenshot-05.jpg",
        alt: "A police car drives past the Live Central club in Liberty City in Grand Theft Auto IV",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Grand Theft Auto IV: The Complete Edition © Rockstar Games. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/12210/Grand_Theft_Auto_IV/",
    accent: "#8B9A7A",
    description:
      "Rockstar's Liberty City crime saga follows Niko Bellic, an immigrant chasing a better life and finding old debts, new enemies, and a city that rarely offers clean choices.",
    overview: [
      "Grand Theft Auto IV follows Niko Bellic, a veteran from Eastern Europe who arrives in Liberty City after his cousin Roman promises opportunity. What he finds is a dense, gray metropolis of immigrants, criminals, and people trying to survive the gap between the American dream and the rent.",
      "The driving and shooting are heavier than in later GTA games, and the story is more intimate than the series' usual crime epic. The Complete Edition includes The Lost and Damned and The Ballad of Gay Tony, two expansions that revisit Liberty City from very different criminal circles.",
    ],
    funFact:
      "Rockstar built Liberty City as a detailed parody of New York City, with its own radio stations, television, and internet. The expansions reuse the same map but change the protagonist, tone, and criminal perspective.",
    tags: [
      "liberty city",
      "niko bellic",
      "rockstar",
      "crime",
      "open world",
      "episodes from liberty city",
      "2008",
    ],
    featured: true,
    popularity: 94,
    relatedGames: [
      "grand-theft-auto-v",
      "la-noire",
      "red-dead-redemption-2",
    ],
  },
  {
    slug: "grand-theft-auto-v",
    title: "Grand Theft Auto V",
    tagline:
      "Three criminals, one city, and a plan that keeps getting more expensive.",
    genres: ["Open-world action-adventure", "Crime", "Third-person"],
    developer: "Rockstar North",
    publisher: "Rockstar Games",
    releaseDate: "2013-09-17",
    releaseYear: 2013,
    platforms: [
      "PC",
      "PS5",
      "Xbox Series X|S",
      "PS4",
      "Xbox One",
      "PS3",
      "Xbox 360",
    ],
    modes: ["Single-player", "GTA Online"],
    coverImage: "/images/games/grand-theft-auto-v/cover.jpg",
    coverAlt: "Official cover art for Grand Theft Auto V",
    heroImage: "/images/games/grand-theft-auto-v/hero.jpg",
    heroAlt:
      "Two women stand outside a Vinewood motel at sunset in Grand Theft Auto V",
    screenshots: [
      {
        src: "/images/games/grand-theft-auto-v/screenshot-01.jpg",
        alt: "Trevor stands outside the Sunset Horses motel as a truck burns behind him in Grand Theft Auto V",
      },
      {
        src: "/images/games/grand-theft-auto-v/screenshot-02.jpg",
        alt: "Franklin holds a rifle while standing on an industrial catwalk in Grand Theft Auto V",
      },
      {
        src: "/images/games/grand-theft-auto-v/screenshot-03.jpg",
        alt: "Michael and Trevor stand behind a wooden fence in a dim room in Grand Theft Auto V",
      },
      {
        src: "/images/games/grand-theft-auto-v/screenshot-04.jpg",
        alt: "A black muscle car waits at a neon-lit Los Santos intersection in Grand Theft Auto V",
      },
      {
        src: "/images/games/grand-theft-auto-v/screenshot-05.jpg",
        alt: "Pedestrians walk along a Hollywood-style boulevard at night in Grand Theft Auto V",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Rockstar Games. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/271590/Grand_Theft_Auto_V/",
    accent: "#6AB04C",
    description:
      "Rockstar's Los Santos crime epic follows Michael, Franklin, and Trevor through heists, betrayal, and a city that sells its own mythology.",
    overview: [
      "Grand Theft Auto V follows three criminals in and around Los Santos: Michael, a retired robber with a family he cannot control; Franklin, an ambitious driver looking for a way out; and Trevor, a violent opportunist who refuses to pretend the city is civilized. Their stories collide through a series of heists.",
      "The game's switching system lets missions move between the three protagonists, and the open world stretches from the city's celebrity districts to the desert and small towns of Blaine County. GTA Online turns the same map into a shared criminal sandbox with its own economy and progression.",
    ],
    funFact:
      "The game's three-protagonist structure is built into mission design. Switching characters mid-mission can show what the other two are doing, and some heists require the player to manage all three roles.",
    tags: [
      "los santos",
      "michael",
      "franklin",
      "trevor",
      "rockstar",
      "heists",
      "gta online",
    ],
    featured: true,
    popularity: 99,
    relatedGames: [
      "batman-arkham-knight",
      "grand-theft-auto-iv",
      "red-dead-redemption-2",
    ],
  },
  {
    slug: "la-noire",
    title: "L.A. Noire",
    tagline:
      "A city of postwar glamour, buried secrets, and a detective who notices too much.",
    genres: ["Detective", "Action-adventure", "Open world"],
    developer: "Team Bondi / Rockstar Leeds",
    publisher: "Rockstar Games",
    releaseDate: "2011-05-17",
    releaseYear: 2011,
    platforms: [
      "PC",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
      "PS3",
      "Xbox 360",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/la-noire/cover.jpg",
    coverAlt: "Official cover art for L.A. Noire",
    heroImage: "/images/games/la-noire/hero.jpg",
    heroAlt:
      "A detective and a police officer stand beneath a crashed car at night in L.A. Noire",
    screenshots: [
      {
        src: "/images/games/la-noire/screenshot-01.jpg",
        alt: "Cole Phelps questions a man at a debris-filled crime scene in L.A. Noire",
      },
      {
        src: "/images/games/la-noire/screenshot-02.jpg",
        alt: "Cole Phelps sits at a desk during a police briefing in L.A. Noire",
      },
      {
        src: "/images/games/la-noire/screenshot-03.jpg",
        alt: "A man stands beside a bullet-scarred brick wall in L.A. Noire",
      },
      {
        src: "/images/games/la-noire/screenshot-04.jpg",
        alt: "Two detectives look toward an explosion in a Los Angeles neighborhood in L.A. Noire",
      },
      {
        src: "/images/games/la-noire/screenshot-05.jpg",
        alt: "Cole Phelps approaches a crashed vehicle at night in L.A. Noire",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Team Bondi / Rockstar Games. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/110800/LA_Noire/",
    accent: "#C69B68",
    description:
      "A detective drama set in 1947 Los Angeles, built around crime scenes, interrogations, and the uneasy relationship between the police and the city they protect.",
    overview: [
      "L.A. Noire follows Cole Phelps, a war veteran and LAPD detective working his way through the department's divisions. Each case begins with a crime scene, moves through interviews and evidence, and ends with an accusation that depends on what the player noticed.",
      "The game's signature technology captures actors' facial performances, which makes interrogation a matter of reading expressions as well as comparing testimony to evidence. Between cases, the open city offers side investigations, collectibles, and a portrait of postwar Los Angeles that is more critical than nostalgic.",
    ],
    funFact:
      "L.A. Noire's facial animation was captured with actors filmed from multiple angles at once. The technology was expensive and distinctive, and it remains one of the game's defining features.",
    tags: [
      "los angeles",
      "1947",
      "cole phelps",
      "interrogation",
      "rockstar",
      "detective",
      "noir",
    ],
    featured: true,
    popularity: 88,
    relatedGames: [
      "grand-theft-auto-iv",
      "disco-elysium",
      "red-dead-redemption-2",
    ],
  },
  {
    slug: "yakuza-0",
    title: "Yakuza 0",
    tagline:
      "Two men, one city, and a fortune that turns every loyalty into a negotiation.",
    genres: ["Action-adventure", "Beat 'em up", "Crime drama"],
    developer: "Ryu Ga Gotoku Studio",
    publisher: "SEGA",
    releaseDate: "2015-03-12",
    releaseYear: 2015,
    platforms: ["PC", "PS4", "PS3", "Xbox One"],
    modes: ["Single-player"],
    coverImage: "/images/games/yakuza-0/cover.jpg",
    coverAlt: "Official cover art for Yakuza 0",
    heroImage: "/images/games/yakuza-0/hero.jpg",
    heroAlt:
      "Kazuma Kiryu and Goro Majima stand against a red dragon backdrop in Yakuza 0",
    screenshots: [
      {
        src: "/images/games/yakuza-0/screenshot-01.jpg",
        alt: "Two men with large back tattoos stand in a crowded Tokyo street in Yakuza 0",
      },
      {
        src: "/images/games/yakuza-0/screenshot-02.jpg",
        alt: "A man aims a pistol from a taxi in Yakuza 0",
      },
      {
        src: "/images/games/yakuza-0/screenshot-03.jpg",
        alt: "Two men fight with a staff in a dark room in Yakuza 0",
      },
      {
        src: "/images/games/yakuza-0/screenshot-04.jpg",
        alt: "A man in a white suit dances in a neon-lit club in Yakuza 0",
      },
      {
        src: "/images/games/yakuza-0/screenshot-05.jpg",
        alt: "A man throws money in a neon-lit street in Yakuza 0",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © SEGA / Ryu Ga Gotoku Studio. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/638970/Yakuza_0/",
    accent: "#D64045",
    description:
      "A 1980s crime prequel about Kazuma Kiryu and Goro Majima, mixing brutal street fights with cabaret clubs, real estate, and a city that runs on money.",
    overview: [
      "Yakuza 0 is set in late-1980s Japan, during the bubble economy. Kazuma Kiryu is a young yakuza in Tokyo trying to clear his name, while Goro Majima runs a cabaret club in Osaka and takes on a job that pulls him back toward the underworld.",
      "The game alternates between the two protagonists and two cities. Combat uses multiple fighting styles, while the side content ranges from real-estate management and cabaret-club hosting to arcades, karaoke, and absurd substories. The serious crime plot and the comic detours are part of the same design.",
    ],
    funFact:
      "Yakuza 0's 1988 setting predates the original Yakuza game by seventeen years. That lets the series show Kiryu and Majima before their reputations were settled, while the bubble economy explains why so much of the story revolves around money.",
    tags: [
      "kazuma kiryu",
      "goro majima",
      "sega",
      "tokyo",
      "osaka",
      "1988",
      "crime drama",
    ],
    featured: false,
    popularity: 91,
    relatedGames: [
      "persona-5-royal",
      "disco-elysium",
      "cyberpunk-2077",
    ],
  },
  {
    slug: "bioshock-remastered",
    title: "BioShock Remastered",
    tagline:
      "An underwater city built on a philosophy that could not survive its own success.",
    genres: ["First-person shooter", "Immersive sim", "Sci-fi"],
    developer: "Irrational Games / Blind Squirrel Games",
    publisher: "2K",
    releaseDate: "2016-09-15",
    releaseYear: 2016,
    platforms: ["PC", "macOS", "PS4", "Xbox One", "Nintendo Switch"],
    modes: ["Single-player"],
    coverImage: "/images/games/bioshock-remastered/cover.jpg",
    coverAlt: "Official cover art for BioShock Remastered",
    heroImage: "/images/games/bioshock-remastered/hero.jpg",
    heroAlt:
      "A Big Daddy and Little Sister stand in a flooded Art Deco corridor in BioShock Remastered",
    screenshots: [
      {
        src: "/images/games/bioshock-remastered/screenshot-01.jpg",
        alt: "A lighthouse stands in stormy seas at night in BioShock Remastered",
      },
      {
        src: "/images/games/bioshock-remastered/screenshot-02.jpg",
        alt: "A Little Sister stands beside a glowing vending machine in BioShock Remastered",
      },
      {
        src: "/images/games/bioshock-remastered/screenshot-03.jpg",
        alt: "A flooded Art Deco corridor glows green in BioShock Remastered",
      },
      {
        src: "/images/games/bioshock-remastered/screenshot-04.jpg",
        alt: "A grand Art Deco hall with murals and balconies in BioShock Remastered",
      },
      {
        src: "/images/games/bioshock-remastered/screenshot-05.jpg",
        alt: "A Big Daddy's glowing helmet appears in a dark, flooded room in BioShock Remastered",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Irrational Games / 2K. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/409710/BioShock_Remastered/",
    accent: "#3FA6A0",
    description:
      "A remaster of the 2007 first-person shooter about Rapture, an underwater city built by an idealist whose experiment turns into a haunting.",
    overview: [
      "BioShock begins with a plane crash in the Atlantic and a lighthouse that leads down to Rapture, an underwater city built by Andrew Ryan. What was meant to be a refuge for artists, scientists, and entrepreneurs is now a flooded ruin populated by splicers and guarded by Big Daddies.",
      "The game combines first-person shooting with plasmids, tonics, hacking, and environmental traps. Audio diaries and environmental details tell the city's history, while the remaster updates the visuals and includes a developer commentary track for players who want to understand how the game was made.",
    ],
    funFact:
      "BioShock's story became famous for turning the player's relationship with instructions into part of its theme. The remaster preserves that structure while adding higher-resolution textures and a commentary mode.",
    tags: [
      "rapture",
      "andrew ryan",
      "big daddy",
      "little sister",
      "plasmids",
      "immersive sim",
      "2k",
    ],
    featured: true,
    popularity: 93,
    relatedGames: ["dishonored-2", "portal-2", "nier-automata"],
  },
  {
    slug: "portal-2",
    title: "Portal 2",
    tagline:
      "Aperture Science has a new test subject, a new voice, and no interest in your survival.",
    genres: ["Puzzle-platform", "First-person", "Co-op"],
    developer: "Valve",
    publisher: "Valve",
    releaseDate: "2011-04-19",
    releaseYear: 2011,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "PS3",
      "Xbox 360",
      "Nintendo Switch",
    ],
    modes: ["Single-player", "Online co-op", "Local co-op"],
    coverImage: "/images/games/portal-2/cover.jpg",
    coverAlt: "Official cover art for Portal 2",
    heroImage: "/images/games/portal-2/hero.jpg",
    heroAlt:
      "A figure stands beneath a massive damaged robot in an industrial cavern in Portal 2",
    screenshots: [
      {
        src: "/images/games/portal-2/screenshot-01.jpg",
        alt: "A figure stands before a massive damaged robot in an overgrown Aperture Science chamber in Portal 2",
      },
      {
        src: "/images/games/portal-2/screenshot-02.jpg",
        alt: "Orange and blue portal effects light up a test chamber in Portal 2",
      },
      {
        src: "/images/games/portal-2/screenshot-03.jpg",
        alt: "A blue-eyed core stares from a mechanical housing in Portal 2",
      },
      {
        src: "/images/games/portal-2/screenshot-04.jpg",
        alt: "A tall test chamber shaft rises between white panels in Portal 2",
      },
      {
        src: "/images/games/portal-2/screenshot-05.jpg",
        alt: "Red laser beams cut across a debris-filled chamber in Portal 2",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Valve. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/620/Portal_2/",
    accent: "#66B7E8",
    description:
      "Valve's first-person puzzle sequel expands the portal gun, adds new gels and co-op tests, and wraps the whole experiment in a very funny disaster.",
    overview: [
      "Portal 2 returns to Aperture Science after the events of the first game. Chell wakes up in a facility that has decayed, meets a new guide named Wheatley, and is pulled back into GLaDOS's testing routine. The campaign moves through collapsed offices, industrial ruins, and freshly assembled test chambers.",
      "The puzzle design builds on the original portal gun with light bridges, excursion funnels, and three types of gel that change surfaces and movement. A separate co-op campaign gives two players their own robots and a set of tests built around communication rather than solo problem-solving.",
    ],
    funFact:
      "Portal 2's co-op campaign is not the single-player levels with a second body. It has its own story, its own test chambers, and puzzles that require two players to coordinate portals and timing.",
    tags: [
      "aperture science",
      "chell",
      "glados",
      "wheatley",
      "valve",
      "puzzle",
      "co-op",
    ],
    featured: true,
    popularity: 96,
    relatedGames: ["it-takes-two", "dishonored-2", "outer-wilds"],
  },
  {
    slug: "dark-souls-iii",
    title: "Dark Souls III",
    tagline:
      "The fire is fading, and every road leads through something that wants you dead.",
    genres: ["Action RPG", "Dark fantasy", "Soulslike"],
    developer: "FromSoftware",
    publisher: "Bandai Namco Entertainment",
    releaseDate: "2016-04-11",
    releaseYear: 2016,
    platforms: ["PC", "PS4", "Xbox One"],
    modes: ["Single-player", "Online co-op and PvP"],
    coverImage: "/images/games/dark-souls-iii/cover.jpg",
    coverAlt: "Official cover art for Dark Souls III",
    heroImage: "/images/games/dark-souls-iii/hero.jpg",
    heroAlt:
      "The Ashen One stands in gold-lit armor before a ruined kingdom in Dark Souls III",
    screenshots: [
      {
        src: "/images/games/dark-souls-iii/screenshot-01.jpg",
        alt: "A dragon breathes fire at a knight in a ruined courtyard in Dark Souls III",
      },
      {
        src: "/images/games/dark-souls-iii/screenshot-02.jpg",
        alt: "A knight fights armored enemies with glowing weapons in a burning arena in Dark Souls III",
      },
      {
        src: "/images/games/dark-souls-iii/screenshot-03.jpg",
        alt: "A heavily armored knight faces a towering enemy inside a stone hall in Dark Souls III",
      },
      {
        src: "/images/games/dark-souls-iii/screenshot-04.jpg",
        alt: "A knight casts blue magic at a skeletal enemy in a crypt in Dark Souls III",
      },
      {
        src: "/images/games/dark-souls-iii/screenshot-05.jpg",
        alt: "A knight raises a shield against a red-caped enemy in a cathedral in Dark Souls III",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots from FromSoftware / Bandai Namco Entertainment. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/374320/DARK_SOULS_III/",
    accent: "#D7A94B",
    description:
      "FromSoftware's dark fantasy action RPG is built around stamina, timing, and learning the shape of each encounter. Every shortcut and bonfire matters.",
    overview: [
      "Dark Souls III returns to the series' core loop: explore a hostile region, learn enemy patterns, spend hard-won souls on levels or upgrades, and push toward the next bonfire. The kingdom of Lothric is full of routes that fold back on themselves, so a locked door or a distant bridge often becomes a shortcut later.",
      "Combat rewards patience more than speed. Stamina limits how long you can attack, block, or roll, and most enemies punish careless swings. Weapon arts, infusions, and spell builds add variety, but the fundamental lesson is the same: observe first, commit second, and treat every death as information.",
    ],
    funFact:
      "Dark Souls III's world is designed around visible landmarks. Castles, bridges, and towers you can see from a distance often become locations you can reach later, which makes the kingdom feel like one continuous structure rather than a series of disconnected levels.",
    tags: [
      "soulslike",
      "lothric",
      "ashen one",
      "bonfires",
      "dark fantasy",
      "fromsoftware",
      "boss fights",
    ],
    featured: true,
    popularity: 95,
    relatedGames: ["darkest-dungeon", "elden-ring", "sekiro-shadows-die-twice"],
  },
  {
    slug: "mass-effect-legendary-edition",
    title: "Mass Effect Legendary Edition",
    tagline:
      "A galaxy-sized choice machine, rebuilt with all three Commander Shepard stories in one package.",
    genres: ["Action RPG", "Sci-fi", "Third-person shooter", "Choices matter"],
    developer: "BioWare",
    publisher: "Electronic Arts",
    releaseDate: "2021-05-14",
    releaseYear: 2021,
    platforms: ["PC", "PS4", "Xbox One"],
    modes: ["Single-player"],
    coverImage: "/images/games/mass-effect-legendary-edition/cover.jpg",
    coverAlt: "Official cover art for Mass Effect Legendary Edition",
    heroImage: "/images/games/mass-effect-legendary-edition/hero.jpg",
    heroAlt:
      "A Reaper looms over a pink-lit city in Mass Effect Legendary Edition",
    screenshots: [
      {
        src: "/images/games/mass-effect-legendary-edition/screenshot-01.jpg",
        alt: "A turian squadmate in blue armor stands aboard a spacecraft in Mass Effect Legendary Edition",
      },
      {
        src: "/images/games/mass-effect-legendary-edition/screenshot-02.jpg",
        alt: "A squad overlooks a bright alien horizon from a ridge in Mass Effect Legendary Edition",
      },
      {
        src: "/images/games/mass-effect-legendary-edition/screenshot-03.jpg",
        alt: "A man in a suit stands before a holographic galaxy map in Mass Effect Legendary Edition",
      },
      {
        src: "/images/games/mass-effect-legendary-edition/screenshot-04.jpg",
        alt: "An armored vehicle crosses a dark industrial battlefield under fire in Mass Effect Legendary Edition",
      },
      {
        src: "/images/games/mass-effect-legendary-edition/screenshot-05.jpg",
        alt: "Commander Shepard in N7 armor stands inside a spacecraft in Mass Effect Legendary Edition",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots from BioWare / Electronic Arts. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/1328670/Mass_Effect_Legendary_Edition/",
    accent: "#D94B4B",
    description:
      "The remastered trilogy bundles Commander Shepard's three-game arc, carrying choices, companions, and consequences across a galaxy under threat.",
    overview: [
      "Mass Effect Legendary Edition collects Mass Effect, Mass Effect 2, and Mass Effect 3 with updated visuals, controls, and quality-of-life changes. The through-line is Commander Shepard's mission to stop the Reapers, but the more memorable story is built from crew relationships, faction politics, and decisions that return several games later.",
      "Combat shifts across the trilogy: the first game leans on RPG systems and cover shooting, while the sequels streamline action and expand squad powers. The Legendary Edition brings the three games closer together, but each still has its own rhythm. New players should expect a long campaign and treat the save file as a continuity document.",
    ],
    funFact:
      "Choices from the first game can carry through the entire trilogy, including who survives, who trusts Shepard, and which version of the story reaches the final battle. The Legendary Edition keeps that continuity intact across all three remastered games.",
    tags: [
      "commander shepard",
      "normandy",
      "reapers",
      "galaxy",
      "choices",
      "bioware",
      "sci-fi",
    ],
    featured: true,
    popularity: 94,
    relatedGames: ["starfield", "cyberpunk-2077", "fallout-new-vegas"],
  },
  {
    slug: "persona-5-royal",
    title: "Persona 5 Royal",
    tagline:
      "A year in Tokyo, a secret double life, and a velvet-lined rebellion against rotten adults.",
    genres: ["JRPG", "Turn-based RPG", "Social simulation"],
    developer: "ATLUS",
    publisher: "SEGA",
    releaseDate: "2022-10-20",
    releaseYear: 2022,
    platforms: [
      "PC",
      "PS5",
      "Xbox Series X|S",
      "Nintendo Switch",
      "PS4",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/persona-5-royal/cover.jpg",
    coverAlt: "Official cover art for Persona 5 Royal",
    heroImage: "/images/games/persona-5-royal/hero.jpg",
    heroAlt:
      "The Phantom Thieves gather beneath red and black spotlights in Persona 5 Royal",
    screenshots: [
      {
        src: "/images/games/persona-5-royal/screenshot-01.jpg",
        alt: "Students sit in a classroom during a lesson in Persona 5 Royal",
      },
      {
        src: "/images/games/persona-5-royal/screenshot-02.jpg",
        alt: "The protagonist talks with friends in a Tokyo cafe in Persona 5 Royal",
      },
      {
        src: "/images/games/persona-5-royal/screenshot-03.jpg",
        alt: "The Phantom Thieves confront a costumed Palace ruler on a stage in Persona 5 Royal",
      },
      {
        src: "/images/games/persona-5-royal/screenshot-04.jpg",
        alt: "A stylized all-out attack illustration fills the screen in Persona 5 Royal",
      },
      {
        src: "/images/games/persona-5-royal/screenshot-05.jpg",
        alt: "The protagonist and a companion walk through a neon-lit Tokyo street in Persona 5 Royal",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots from ATLUS / SEGA. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1687950/Persona_5_Royal/",
    accent: "#E23A4E",
    description:
      "ATLUS's turn-based RPG splits the year between school life, Tokyo hangouts, and heists inside the distorted minds of corrupt adults.",
    overview: [
      "Persona 5 Royal follows a transferred student who discovers a hidden world inside human cognition. By day, the calendar is filled with classes, part-time jobs, and relationships. By night, the Phantom Thieves enter Palaces, fight Shadows, and steal the distorted desires of their targets.",
      "The game is as much about time management as combat. Confidants unlock abilities, story scenes, and fusion options, while dungeon progress competes for the same days. Royal adds a new semester, new characters, and extra combat tools, making an already long RPG even more expansive.",
    ],
    funFact:
      "Royal is not just a cosmetic re-release. It adds new confidants, a new story semester, Showtime attacks, and changes to boss encounters, so guides written for the original Persona 5 do not always map cleanly onto it.",
    tags: [
      "phantom thieves",
      "tokyo",
      "palaces",
      "confidants",
      "jrpg",
      "turn based",
      "social sim",
    ],
    featured: true,
    popularity: 93,
    relatedGames: ["nier-automata", "yakuza-0", "hades"],
  },
  {
    slug: "monster-hunter-world",
    title: "Monster Hunter: World",
    tagline:
      "Pick a weapon, track a monster, and turn a hunt into a plan.",
    genres: ["Action RPG", "Hunting", "Co-op"],
    developer: "Capcom",
    publisher: "Capcom",
    releaseDate: "2018-08-08",
    releaseYear: 2018,
    platforms: ["PC", "PS4", "Xbox One"],
    modes: ["Single-player", "Online co-op"],
    coverImage: "/images/games/monster-hunter-world/cover.jpg",
    coverAlt: "Official cover art for Monster Hunter: World",
    heroImage: "/images/games/monster-hunter-world/hero.jpg",
    heroAlt:
      "Hunters and a Palico stand before a towering monster on a coastal cliff in Monster Hunter: World",
    screenshots: [
      {
        src: "/images/games/monster-hunter-world/screenshot-01.jpg",
        alt: "A large monster approaches through a forest in Monster Hunter: World",
      },
      {
        src: "/images/games/monster-hunter-world/screenshot-02.jpg",
        alt: "A hunter rides a wingdrake above a jungle river in Monster Hunter: World",
      },
      {
        src: "/images/games/monster-hunter-world/screenshot-03.jpg",
        alt: "A hunter fights a monster in a shallow water arena in Monster Hunter: World",
      },
      {
        src: "/images/games/monster-hunter-world/screenshot-04.jpg",
        alt: "A hunter explores a glowing crystal cave in Monster Hunter: World",
      },
      {
        src: "/images/games/monster-hunter-world/screenshot-05.jpg",
        alt: "A hunter faces a massive monster in a desert canyon in Monster Hunter: World",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots from Capcom. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/582010/Monster_Hunter_World/",
    accent: "#C9A15C",
    description:
      "Capcom's hunting RPG turns preparation into gameplay: study a monster, choose the right weapon, and work with a team to bring it down.",
    overview: [
      "Monster Hunter: World sends players to the New World as part of the Fifth Fleet. The hub is Astera, but most of the game happens in large ecological zones where monsters move, feed, fight each other, and react to the environment. Hunts are not just boss fights; they are expeditions with tracking, resource gathering, and terrain to use.",
      "Each of the 14 weapon types has a distinct move set and resource loop, so finding a main weapon is a major decision. Crafting gear from monster parts closes the loop between hunting and progression. The Iceborne expansion adds Master Rank and more systems, but the base game already teaches the core habits: prepare, observe, commit, and learn the matchup.",
    ],
    funFact:
      "Monster Hunter: World's monsters are not scripted to wait in an arena. They roam the map, sleep, eat, and fight each other, which means a hunt can change direction because another creature wandered into the fight.",
    tags: [
      "monster hunter",
      "hunting",
      "co-op",
      "great sword",
      "palico",
      "crafting",
      "iceborne",
    ],
    featured: true,
    popularity: 92,
    relatedGames: ["dark-souls-iii", "elden-ring", "the-witcher-3"],
  },
  {
    slug: "half-life-2",
    title: "Half-Life 2",
    tagline:
      "A quiet physicist, a stolen city, and a crowbar that became a legend.",
    genres: ["First-person shooter", "Sci-fi", "Story-driven"],
    developer: "Valve",
    publisher: "Valve",
    releaseDate: "2004-11-16",
    releaseYear: 2004,
    platforms: ["PC", "macOS", "Linux"],
    modes: ["Single-player"],
    coverImage: "/images/games/half-life-2/cover.jpg",
    coverAlt: "Official cover art for Half-Life 2",
    heroImage: "/images/games/half-life-2/hero.jpg",
    heroAlt:
      "Gordon Freeman stands in a bright, foggy industrial space in Half-Life 2",
    screenshots: [
      {
        src: "/images/games/half-life-2/screenshot-01.jpg",
        alt: "The Citadel rises above the rooftops of City 17 in Half-Life 2",
      },
      {
        src: "/images/games/half-life-2/screenshot-02.jpg",
        alt: "Alyx, Eli, and a scientist speak in a resistance lab in Half-Life 2",
      },
      {
        src: "/images/games/half-life-2/screenshot-03.jpg",
        alt: "A first-person weapon aims across the water toward a coastal bridge at sunset in Half-Life 2",
      },
      {
        src: "/images/games/half-life-2/screenshot-04.jpg",
        alt: "Alyx stands beside a car under a glowing portal in Half-Life 2",
      },
      {
        src: "/images/games/half-life-2/screenshot-05.jpg",
        alt: "A Strider towers over Alyx in a ruined street in Half-Life 2",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots from Valve. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/220/HalfLife_2/",
    accent: "#F29B38",
    description:
      "Valve's landmark FPS turns a train-station arrival into a road movie through an occupied city, with physics, silence, and a crowbar doing the storytelling.",
    overview: [
      "Half-Life 2 begins with Gordon Freeman arriving in City 17 after the events of Black Mesa. The Combine have turned the city into a controlled zone, and the resistance is fragmented. The campaign moves from cramped streets and apartments to highways, coastal installations, and the towering Citadel.",
      "The game's design is famous for its continuity: the camera rarely cuts away, characters speak while you move, and physics props are part of both puzzles and combat. The gravity gun becomes the signature tool because it turns the environment into a weapon. Even now, the pacing feels unusually confident about letting silence and space do the work.",
    ],
    funFact:
      "Half-Life 2's gravity gun was built around the Source engine's physics system rather than added as a conventional weapon. Picking up and launching ordinary objects became one of the game's defining mechanics.",
    tags: [
      "gordon freeman",
      "city 17",
      "combine",
      "gravity gun",
      "valve",
      "fps",
      "source engine",
    ],
    featured: true,
    popularity: 97,
    relatedGames: ["titanfall-2", "doom-eternal", "portal"],
  },
  {
    slug: "subnautica",
    title: "Subnautica",
    tagline:
      "A survival game where the ocean is beautiful, alien, and very interested in your submarine.",
    genres: ["Survival", "Open-world", "Underwater", "Crafting"],
    developer: "Unknown Worlds Entertainment",
    publisher: "Unknown Worlds Entertainment",
    releaseDate: "2018-01-23",
    releaseYear: 2018,
    platforms: [
      "PC",
      "macOS",
      "PS5",
      "Xbox Series X|S",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/subnautica/cover.jpg",
    coverAlt: "Official cover art for Subnautica",
    heroImage: "/images/games/subnautica/hero.jpg",
    heroAlt:
      "A diver swims beside a small submarine above a coral reef in Subnautica",
    screenshots: [
      {
        src: "/images/games/subnautica/screenshot-01.jpg",
        alt: "A diver approaches a lifepod above a colorful coral reef in Subnautica",
      },
      {
        src: "/images/games/subnautica/screenshot-02.jpg",
        alt: "A submersible passes a glowing lava vent in an underwater cave in Subnautica",
      },
      {
        src: "/images/games/subnautica/screenshot-03.jpg",
        alt: "An underwater habitat with glowing windows sits on the seafloor in Subnautica",
      },
      {
        src: "/images/games/subnautica/screenshot-04.jpg",
        alt: "A massive leviathan looms in dark water in Subnautica",
      },
      {
        src: "/images/games/subnautica/screenshot-05.jpg",
        alt: "A diver explores a kelp forest with a seaglide in Subnautica",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots from Unknown Worlds Entertainment. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/264710/Subnautica/",
    accent: "#2FB7C8",
    description:
      "Unknown Worlds' underwater survival game strands you on an alien ocean planet with scavenged tools, limited oxygen, and creatures that are much larger than you.",
    overview: [
      "Subnautica begins with a crash. The player escapes a damaged ship in a lifepod and surfaces on planet 4546B, an ocean world with coral reefs, kelp forests, caves, and much deeper biomes. Survival depends on oxygen, food, water, and the nerve to leave the safe shallows.",
      "Progress comes from scanning fragments, crafting tools, and building habitats and vehicles that extend your range. There is no conventional gun-based combat loop. Avoidance, distraction, and knowing when to retreat are the real defensive skills. The story emerges through radio messages, abandoned bases, and alien structures rather than a mission marker.",
    ],
    funFact:
      "Subnautica deliberately gives the player very few weapons. The scanner, habitat builder, Seaglide, and vehicles are the main tools, which pushes exploration and evasion ahead of combat.",
    tags: [
      "survival",
      "ocean",
      "4546b",
      "leviathan",
      "crafting",
      "exploration",
      "unknown worlds",
    ],
    featured: true,
    popularity: 91,
    relatedGames: ["it-takes-two", "outer-wilds", "starfield"],
  },
  {
    slug: "fallout-4",
    title: "Fallout 4",
    tagline:
      "A ruined Commonwealth, a customizable survivor, and a hundred reasons to check one more building.",
    genres: ["Open-world RPG", "Post-apocalyptic", "First-person"],
    developer: "Bethesda Game Studios",
    publisher: "Bethesda Softworks",
    releaseDate: "2015-11-10",
    releaseYear: 2015,
    platforms: ["PC", "PS5", "Xbox Series X|S", "PS4", "Xbox One"],
    modes: ["Single-player"],
    coverImage: "/images/games/fallout-4/cover.jpg",
    coverAlt: "Official cover art for Fallout 4",
    heroImage: "/images/games/fallout-4/hero.jpg",
    heroAlt:
      "The Sole Survivor and Dogmeat look toward the ruined Boston skyline from a wasteland road in Fallout 4",
    screenshots: [
      {
        src: "/images/games/fallout-4/screenshot-01.jpg",
        alt: "The Sole Survivor and Dogmeat stand on a ruined road outside Boston in Fallout 4",
      },
      {
        src: "/images/games/fallout-4/screenshot-02.jpg",
        alt: "A lone figure walks through a neon-lit market street at night in Fallout 4",
      },
      {
        src: "/images/games/fallout-4/screenshot-03.jpg",
        alt: "The circular metal door of Vault 111 in Fallout 4",
      },
      {
        src: "/images/games/fallout-4/screenshot-04.jpg",
        alt: "Sunlight breaks through a collapsed highway overpass onto overgrown ruins in Fallout 4",
      },
      {
        src: "/images/games/fallout-4/screenshot-05.jpg",
        alt: "A power-armored figure stands in a dusty wasteland under a hazy sky in Fallout 4",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Bethesda Softworks. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/377160/Fallout_4/",
    accent: "#B7D34B",
    description:
      "Bethesda's post-apocalyptic RPG turns the ruins of Boston into a dense open world of settlements, factions, crafting, and running firefights.",
    overview: [
      "Fallout 4 begins before the bombs fall and then wakes the player in a ruined Commonwealth. The game pairs first-person exploration with a flexible SPECIAL and perk system, so a character can lean into rifles, stealth, melee, energy weapons, or settlement construction without being locked into a class.",
      "The Commonwealth is built around overlapping loops: clear a location, haul useful junk home, improve a weapon or settlement, and follow a signal toward the next story beat. The main quest gives direction, but the best early progress often comes from exploring locally and building a reliable set of tools before chasing the next objective.",
    ],
    funFact:
      "Fallout 4's Commonwealth is a compressed version of Boston and its surroundings. Landmarks such as the Old State House, the Zakim Bridge, and Fenway Park are recognizable even after the wasteland has moved in.",
    tags: [
      "post-apocalyptic",
      "commonwealth",
      "boston",
      "open world",
      "settlements",
      "vats",
      "bethesda",
    ],
    featured: true,
    popularity: 94,
    relatedGames: [
      "project-zomboid",
      "the-elder-scrolls-v-skyrim",
      "fallout-new-vegas",
    ],
  },
  {
    slug: "portal",
    title: "Portal",
    tagline:
      "A quiet puzzle game about physics, corporate testing, and one very passive-aggressive AI.",
    genres: ["Puzzle", "First-person", "Sci-fi"],
    developer: "Valve",
    publisher: "Valve",
    releaseDate: "2007-10-10",
    releaseYear: 2007,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "PlayStation 3",
      "Xbox 360",
      "Nintendo Switch",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/portal/cover.jpg",
    coverAlt: "Official cover art for Portal",
    heroImage: "/images/games/portal/hero.jpg",
    heroAlt:
      "Aperture Science test-chamber pictograms cover a blue wall in Portal",
    screenshots: [
      {
        src: "/images/games/portal/screenshot-01.jpg",
        alt: "The portal gun rests beside an orange portal and a weighted storage cube in a test chamber in Portal",
      },
      {
        src: "/images/games/portal/screenshot-02.jpg",
        alt: "A blue portal opens on a wall beside a button and door in a white test chamber in Portal",
      },
      {
        src: "/images/games/portal/screenshot-03.jpg",
        alt: "Two portals frame a button pedestal inside a concrete test chamber in Portal",
      },
      {
        src: "/images/games/portal/screenshot-04.jpg",
        alt: "A blue portal glows against an Aperture Science wall panel in Portal",
      },
      {
        src: "/images/games/portal/screenshot-05.jpg",
        alt: "A weighted cube and button sit in a test chamber with an orange portal in Portal",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Valve. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/400/Portal/",
    accent: "#7FD4F0",
    description:
      "Valve's first-person puzzle game turns a handful of portal rules into a compact, darkly funny tour through the Aperture Science Enrichment Center.",
    overview: [
      "Portal begins with a simple premise: fire one portal onto a wall, fire another somewhere else, and step through. The game builds an entire puzzle language from that idea, then adds momentum, cubes, buttons, turrets, and surfaces that refuse to hold a portal.",
      "The result is a short, tightly designed campaign where the room itself is the puzzle. Combat is minimal, the tone is dry and unsettling, and the challenge comes from reading the space, testing an idea, and noticing which rule you have misunderstood.",
    ],
    funFact:
      "Portal grew out of a student game called Narbacular Drop. Valve hired the team behind it, and the core portal mechanic survived the move into the Source engine.",
    tags: [
      "puzzle",
      "aperture science",
      "glaDOS",
      "source engine",
      "first person",
      "physics",
      "valve",
    ],
    featured: true,
    popularity: 92,
    relatedGames: ["portal-2", "half-life-2", "bioshock-remastered"],
  },
  {
    slug: "left-4-dead-2",
    title: "Left 4 Dead 2",
    tagline:
      "Four survivors, a director that wants them dead, and a safe room that is never quite close enough.",
    genres: ["Co-op shooter", "Zombie survival", "First-person"],
    developer: "Valve",
    publisher: "Valve",
    releaseDate: "2009-11-16",
    releaseYear: 2009,
    platforms: ["PC", "macOS", "Linux", "Xbox 360"],
    modes: ["Single-player", "Online co-op", "Versus"],
    coverImage: "/images/games/left-4-dead-2/cover.jpg",
    coverAlt: "Official cover art for Left 4 Dead 2",
    heroImage: "/images/games/left-4-dead-2/hero.jpg",
    heroAlt:
      "Nick fires a shotgun at a clown Infected while the Survivors fight a horde at a dark carnival in Left 4 Dead 2",
    screenshots: [
      {
        src: "/images/games/left-4-dead-2/screenshot-01.jpg",
        alt: "The Survivors fight a horde near a carnival tent in Left 4 Dead 2",
      },
      {
        src: "/images/games/left-4-dead-2/screenshot-02.jpg",
        alt: "A clown Infected crawls through burning wreckage at an amusement park in Left 4 Dead 2",
      },
      {
        src: "/images/games/left-4-dead-2/screenshot-03.jpg",
        alt: "Coach pushes through tall swamp grass with a rifle in Left 4 Dead 2",
      },
      {
        src: "/images/games/left-4-dead-2/screenshot-04.jpg",
        alt: "The Survivors move through a dark, foggy street with flashlights in Left 4 Dead 2",
      },
      {
        src: "/images/games/left-4-dead-2/screenshot-05.jpg",
        alt: "The Survivors defend a burning plantation house from a horde at dusk in Left 4 Dead 2",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Valve. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/550/Left_4_Dead_2/",
    accent: "#A7C94B",
    description:
      "Valve's co-op zombie shooter turns four survivors and a dynamic AI Director into a tense, replayable road trip through the American South.",
    overview: [
      "Left 4 Dead 2 is built around four survivors moving from safe room to safe room while the AI Director manages tension, item placement, weather, and horde timing. The campaign is short enough to replay, and the Director makes each run feel slightly different.",
      "Co-op is the point. Special Infected split the team's attention, common Infected punish stragglers, and friendly fire turns a panic spray into a rescue mission. The game is at its best when the team shares information, covers angles, and moves together instead of treating it as a solo shooter with bots.",
    ],
    funFact:
      "The AI Director is designed to pace the experience like a horror film. It can change the weather, move supplies, and send a horde when the team has been comfortable for too long.",
    tags: [
      "co-op",
      "zombies",
      "ai director",
      "survival",
      "source engine",
      "valve",
      "multiplayer",
    ],
    featured: true,
    popularity: 90,
    relatedGames: ["helldivers-2", "lethal-company", "deep-rock-galactic"],
  },
  {
    slug: "the-elder-scrolls-iv-oblivion",
    title: "The Elder Scrolls IV: Oblivion",
    tagline:
      "A sunlit empire, a crumbling oblivion gate, and a province full of people with somewhere to be.",
    genres: ["Open-world RPG", "Fantasy", "First-person"],
    developer: "Bethesda Game Studios",
    publisher: "Bethesda Softworks",
    releaseDate: "2006-03-20",
    releaseYear: 2006,
    platforms: ["PC", "Xbox 360", "PlayStation 3", "Xbox One", "Xbox Series X|S"],
    modes: ["Single-player"],
    coverImage: "/images/games/the-elder-scrolls-iv-oblivion/cover.jpg",
    coverAlt: "Official cover art for The Elder Scrolls IV: Oblivion",
    heroImage: "/images/games/the-elder-scrolls-iv-oblivion/hero.jpg",
    heroAlt:
      "Stone buildings and a cathedral tower rise over a Cyrodiil city street in Oblivion",
    screenshots: [
      {
        src: "/images/games/the-elder-scrolls-iv-oblivion/screenshot-01.jpg",
        alt: "A stone gate and tower rise above a Cyrodiil road in Oblivion",
      },
      {
        src: "/images/games/the-elder-scrolls-iv-oblivion/screenshot-02.jpg",
        alt: "An armored knight stands in a ruined Ayleid hall in Oblivion",
      },
      {
        src: "/images/games/the-elder-scrolls-iv-oblivion/screenshot-03.jpg",
        alt: "A timber-framed chapel and stone buildings stand under a blue sky in Oblivion",
      },
      {
        src: "/images/games/the-elder-scrolls-iv-oblivion/screenshot-04.jpg",
        alt: "A troll charges through a torchlit stone dungeon in Oblivion",
      },
      {
        src: "/images/games/the-elder-scrolls-iv-oblivion/screenshot-05.jpg",
        alt: "A white stone cathedral and city buildings line a street in Oblivion",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Bethesda Softworks. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/22330/The_Elder_Scrolls_IV_Oblivion_Game_of_the_Year_Edition/",
    accent: "#C7A65A",
    description:
      "Bethesda's fourth Elder Scrolls game opens the gates of Oblivion across Cyrodiil, pairing a huge province with guild questlines, radiant AI, and first-person fantasy combat.",
    overview: [
      "Oblivion drops the player into the heart of the Cyrodiil empire, where the emperor is dead, the gates of Oblivion are opening, and every city has its own guilds, politics, and problems. The main quest provides the central crisis, but the game is just as interested in the Fighter's Guild, the Mages Guild, the Thieves Guild, and the Dark Brotherhood.",
      "The Steam release is the Game of the Year Edition, which includes the Knights of the Nine and Shivering Isles expansions. Its character system rewards specialization but remains flexible, and the difficulty slider lets players adjust the experience without rebuilding a character.",
    ],
    funFact:
      "Oblivion's opening prison sequence was designed to let players define their character through a questionnaire and a short tutorial. The game then uses a level-scaling system to keep much of the world relevant as the player grows.",
    tags: [
      "open world",
      "cyrodiil",
      "radiant ai",
      "bethesda",
      "fantasy",
      "oblivion gates",
      "guilds",
    ],
    featured: true,
    popularity: 89,
    relatedGames: [
      "kingdom-come-deliverance",
      "the-elder-scrolls-v-skyrim",
      "fallout-4",
    ],
  },
  {
    slug: "the-sims-4",
    title: "The Sims 4",
    tagline:
      "A life simulator about building a home, a routine, and a story that keeps getting interrupted by the neighbors.",
    genres: ["Life simulation", "Sandbox", "Social simulation"],
    developer: "Maxis",
    publisher: "Electronic Arts",
    releaseDate: "2014-09-02",
    releaseYear: 2014,
    platforms: ["PC", "macOS", "PS4", "Xbox One"],
    modes: ["Single-player"],
    coverImage: "/images/games/the-sims-4/cover.jpg",
    coverAlt: "Official cover art for The Sims 4",
    heroImage: "/images/games/the-sims-4/hero.jpg",
    heroAlt:
      "A Sim rides a white horse through a desert ranch while another rider waits near a wooden sign in The Sims 4",
    screenshots: [
      {
        src: "/images/games/the-sims-4/screenshot-01.jpg",
        alt: "A family gathers in a colorful living room in The Sims 4",
      },
      {
        src: "/images/games/the-sims-4/screenshot-02.jpg",
        alt: "A modern house is shown in cutaway view with its furnished rooms in The Sims 4",
      },
      {
        src: "/images/games/the-sims-4/screenshot-03.jpg",
        alt: "A grid of Create-a-Sim characters with different outfits and styles in The Sims 4",
      },
      {
        src: "/images/games/the-sims-4/screenshot-04.jpg",
        alt: "A large suburban house with a pool and garden in The Sims 4",
      },
      {
        src: "/images/games/the-sims-4/screenshot-05.jpg",
        alt: "Two Sims talk beside a picnic table while social interaction options appear in The Sims 4",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Electronic Arts. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1222670/The_Sims_4/",
    accent: "#5FC9B5",
    description:
      "Maxis' life simulator gives players a household, a neighborhood, and a set of tools for building homes, relationships, careers, and the routines in between.",
    overview: [
      "The Sims 4 has no final boss and no single correct route. You create a household, move it into a neighborhood, and decide what daily life looks like. The game supports family stories, career-focused runs, building projects, relationship experiments, and deliberately chaotic sandbox play.",
      "Its two biggest creative tools are Create-a-Sim and Build/Buy mode. Create-a-Sim shapes appearance, traits, aspirations, and outfits; Build/Buy shapes the house and the objects that support a Sim's needs and hobbies. The base game is free to play on Steam, while most expansion content is sold separately.",
    ],
    funFact:
      "The Sims 4 base game became free to play in 2022. The expansions, game packs, and stuff packs are still separate purchases, which is why two players can own the same base game and have very different libraries.",
    tags: [
      "life simulation",
      "building",
      "create-a-sim",
      "sandbox",
      "households",
      "maxis",
      "ea",
    ],
    featured: true,
    popularity: 88,
    relatedGames: ["rimworld", "stardew-valley", "minecraft"],
  },
  {
    slug: "age-of-empires-ii-definitive-edition",
    title: "Age of Empires II: Definitive Edition",
    tagline:
      "A legendary real-time strategy game rebuilt with more campaigns, sharper visuals, and the same urgent need for more villagers.",
    genres: ["Real-time strategy", "Historical", "Base building"],
    developer: "Forgotten Empires",
    publisher: "Xbox Game Studios",
    releaseDate: "2019-11-14",
    releaseYear: 2019,
    platforms: ["PC", "Xbox Series X|S", "Xbox One"],
    modes: ["Single-player", "Online multiplayer", "Co-op"],
    coverImage:
      "/images/games/age-of-empires-ii-definitive-edition/cover.jpg",
    coverAlt: "Official cover art for Age of Empires II: Definitive Edition",
    heroImage:
      "/images/games/age-of-empires-ii-definitive-edition/hero.jpg",
    heroAlt:
      "Historical rulers and warriors from different civilizations appear across a stone banner in Age of Empires II: Definitive Edition",
    screenshots: [
      {
        src: "/images/games/age-of-empires-ii-definitive-edition/screenshot-01.jpg",
        alt: "A stone castle and town sit beside a river on a forested map in Age of Empires II: Definitive Edition",
      },
      {
        src: "/images/games/age-of-empires-ii-definitive-edition/screenshot-02.jpg",
        alt: "Farmers work wheat fields around windmills and houses in Age of Empires II: Definitive Edition",
      },
      {
        src: "/images/games/age-of-empires-ii-definitive-edition/screenshot-03.jpg",
        alt: "A Japanese castle complex overlooks a river valley in Age of Empires II: Definitive Edition",
      },
      {
        src: "/images/games/age-of-empires-ii-definitive-edition/screenshot-04.jpg",
        alt: "A fleet of warships and fishing boats gathers around a coastal fortress in Age of Empires II: Definitive Edition",
      },
      {
        src: "/images/games/age-of-empires-ii-definitive-edition/screenshot-05.jpg",
        alt: "An army attacks a walled city with a large domed keep in Age of Empires II: Definitive Edition",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Xbox Game Studios. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/813780/Age_of_Empires_II_Definitive_Edition/",
    accent: "#D2A24C",
    description:
      "The definitive edition of the classic historical RTS adds new civilizations, campaigns, quality-of-life tools, and modern multiplayer to the original village-to-empire formula.",
    overview: [
      "Age of Empires II: Definitive Edition rebuilds the 1999 strategy classic with modern visuals, new campaigns, additional civilizations, and quality-of-life improvements. The core loop is unchanged: gather resources, build a town, advance through the ages, and convert that economy into an army before the opponent does.",
      "Matches are won and lost in the first few minutes. A steady stream of villagers, clean resource spending, and a plan for the map matter more than a perfect army composition. The game also includes a large campaign library and co-op scenarios for players who prefer a structured historical tour.",
    ],
    funFact:
      "Definitive Edition keeps the original game's fast technical pace while adding modern conveniences such as improved pathfinding, build queues, and a much larger campaign library. The basic villager-production habit is still the foundation of every strategy.",
    tags: [
      "real-time strategy",
      "historical",
      "build orders",
      "economy",
      "multiplayer",
      "campaigns",
      "xbox game studios",
    ],
    featured: true,
    popularity: 87,
    relatedGames: ["factorio", "baldurs-gate-3", "starfield"],
  },
  {
    slug: "doom-eternal",
    title: "DOOM Eternal",
    tagline:
      "A velocity-driven shooter about momentum, aggression, and never standing still.",
    genres: ["First-person shooter", "Action", "Sci-fi"],
    developer: "id Software",
    publisher: "Bethesda Softworks",
    releaseDate: "2020-03-20",
    releaseYear: 2020,
    platforms: ["PC", "PS4", "Xbox One", "Nintendo Switch", "PS5", "Xbox Series X|S"],
    modes: ["Single-player", "Online multiplayer (Battlemode)"],
    coverImage: "/images/games/doom-eternal/cover.jpg",
    coverAlt: "Official cover art for DOOM Eternal",
    heroImage: "/images/games/doom-eternal/hero.jpg",
    heroAlt:
      "The Doom Slayer charges through a demon-infested hellscape in DOOM Eternal",
    screenshots: [
      {
        src: "/images/games/doom-eternal/screenshot-01.jpg",
        alt: "The Doom Slayer faces a glowing purple portal in a red-lit corridor in DOOM Eternal",
      },
      {
        src: "/images/games/doom-eternal/screenshot-02.jpg",
        alt: "The Doom Slayer battles demons across a burning ruined arena in DOOM Eternal",
      },
      {
        src: "/images/games/doom-eternal/screenshot-03.jpg",
        alt: "The Doom Slayer fires a flamethrower at a massive horned demon in DOOM Eternal",
      },
      {
        src: "/images/games/doom-eternal/screenshot-04.jpg",
        alt: "The Doom Slayer fires a plasma weapon at a demon in a dark corridor in DOOM Eternal",
      },
      {
        src: "/images/games/doom-eternal/screenshot-05.jpg",
        alt: "The Doom Slayer fires a heavy weapon at a horned demon inside a metal corridor in DOOM Eternal",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © id Software / Bethesda Softworks. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/782330/DOOM_Eternal/",
    accent: "#E04A2A",
    description:
      "A fast, aggressive first-person shooter that turns every encounter into a resource loop of movement, chainsaw fuel, glory kills, and weapon swapping.",
    overview: [
      "DOOM Eternal picks up after the events of DOOM (2016) and sends the Doom Slayer across Earth, Hell, and other realms to stop a demonic invasion. The campaign is built around constant movement: strafe, dash, jump, and swap weapons instead of holding one safe angle.",
      "Its combat is intentionally demanding. Enemies have weak points, the chainsaw restores ammunition, glory kills restore health, and the flame belch generates armor. The game expects you to use all of those tools together, especially on higher difficulties where standing still is usually fatal.",
    ],
    funFact:
      "The chainsaw is designed as an ammunition engine rather than a last-resort weapon. Fuel recharges over time, and a chainsaw kill guarantees ammo, which is why the game keeps pushing you toward close-range aggression.",
    tags: [
      "fps",
      "demons",
      "doom slayer",
      "fast paced",
      "id software",
      "hell",
      "weapon swapping",
    ],
    featured: true,
    popularity: 90,
    relatedGames: ["half-life-2", "left-4-dead-2", "hades"],
  },
  {
    slug: "terraria",
    title: "Terraria",
    tagline:
      "A world made of dirt, secrets, and one more boss before bed.",
    genres: ["Sandbox", "Survival", "Action-adventure"],
    developer: "Re-Logic",
    publisher: "Re-Logic",
    releaseDate: "2011-05-16",
    releaseYear: 2011,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
      "Mobile",
    ],
    modes: ["Single-player", "Online co-op", "PvP"],
    coverImage: "/images/games/terraria/cover.jpg",
    coverAlt: "Official cover art for Terraria",
    heroImage: "/images/games/terraria/hero.jpg",
    heroAlt:
      "A colorful Terraria landscape with giant trees, rolling hills, and waterfalls",
    screenshots: [
      {
        src: "/images/games/terraria/screenshot-01.jpg",
        alt: "A player explores a coastal surface biome in Terraria",
      },
      {
        src: "/images/games/terraria/screenshot-02.jpg",
        alt: "A player stands near a lit house at night in Terraria",
      },
      {
        src: "/images/games/terraria/screenshot-03.jpg",
        alt: "A player fishes from a sky island above the clouds in Terraria",
      },
      {
        src: "/images/games/terraria/screenshot-04.jpg",
        alt: "A player fires a magic weapon in a jungle biome in Terraria",
      },
      {
        src: "/images/games/terraria/screenshot-05.jpg",
        alt: "A player fights enemies under a red sky at night in Terraria",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Re-Logic. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/105600/Terraria/",
    accent: "#6CC24A",
    description:
      "A 2D sandbox about digging, building, fighting bosses, and turning a patch of wilderness into a base that can survive the next night.",
    overview: [
      "Terraria begins with a guide, a copper pickaxe, and a very large world. Players dig through layered biomes, gather materials, build houses for NPCs, and fight bosses that unlock new tiers of equipment. The surface is only the first floor of a world that keeps going down.",
      "The game is often described as a 2D Minecraft, but its progression is closer to an action RPG. Bosses gate new materials, NPCs arrive when their housing is ready, and events can interrupt an ordinary evening. A player can spend hours building a base and then discover that the basement is full of something ancient.",
    ],
    funFact:
      "Each world is generated with a specific evil biome: Corruption or Crimson. The choice changes enemies, loot, and boss progression, which is why two Terraria worlds can feel different before the player has built anything.",
    tags: [
      "sandbox",
      "survival",
      "crafting",
      "bosses",
      "pixel art",
      "re-logic",
      "exploration",
    ],
    featured: true,
    popularity: 94,
    relatedGames: ["valheim", "minecraft", "stardew-valley"],
  },
  {
    slug: "celeste",
    title: "Celeste",
    tagline:
      "A mountain, a dash, and a climb that asks you to try again.",
    genres: ["Platformer", "Precision platformer", "Story rich"],
    developer: "Extremely OK Games",
    publisher: "Extremely OK Games",
    releaseDate: "2018-01-25",
    releaseYear: 2018,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "Nintendo Switch",
      "PS4",
      "Xbox One",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/celeste/cover.jpg",
    coverAlt: "Official cover art for Celeste",
    heroImage: "/images/games/celeste/hero.jpg",
    heroAlt:
      "Madeline, Theo, and an older woman sit together against a mountain backdrop in Celeste",
    screenshots: [
      {
        src: "/images/games/celeste/screenshot-01.jpg",
        alt: "Madeline speaks with an old woman outside a snow-covered cabin in Celeste",
      },
      {
        src: "/images/games/celeste/screenshot-02.jpg",
        alt: "Madeline climbs through pink rain and clouds on the mountain in Celeste",
      },
      {
        src: "/images/games/celeste/screenshot-03.jpg",
        alt: "Madeline navigates a dark ice cavern filled with spikes in Celeste",
      },
      {
        src: "/images/games/celeste/screenshot-04.jpg",
        alt: "Madeline swims through a flooded blue cavern in Celeste",
      },
      {
        src: "/images/games/celeste/screenshot-05.jpg",
        alt: "Madeline enters the Celestial Resort Hotel lobby in Celeste",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Extremely OK Games. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/504230/Celeste/",
    accent: "#E56B9F",
    description:
      "A precise platformer about climbing a mountain, managing anxiety, and learning that a difficult screen is not a verdict on the person playing it.",
    overview: [
      "Celeste follows Madeline, a young woman who comes to Celeste Mountain hoping to climb it. The mountain is a platforming challenge and a psychological one. Each chapter introduces a new movement idea, then builds rooms that ask you to use it under pressure.",
      "The game is difficult, but it is rarely cruel. Checkpoints are frequent, deaths are fast, and the story treats failure as part of the climb rather than a shameful interruption. Assist Mode adds options such as game-speed changes, extra dashes, and invincibility without removing the narrative.",
    ],
    funFact:
      "Celeste's Assist Mode is a deliberate accessibility feature, not a hidden cheat menu. It can be toggled from the save-file screen and does not lock the player out of the story.",
    tags: [
      "platformer",
      "precision",
      "mental health",
      "speedrun",
      "indie",
      "assist mode",
      "mountain",
    ],
    featured: true,
    popularity: 92,
    relatedGames: ["undertale", "dead-cells", "hollow-knight"],
  },
  {
    slug: "factorio",
    title: "Factorio",
    tagline:
      "A factory must grow, and the factory will consume your evening.",
    genres: ["Automation", "Strategy", "Simulation"],
    developer: "Wube Software",
    publisher: "Wube Software",
    releaseDate: "2020-08-14",
    releaseYear: 2020,
    platforms: ["PC", "macOS", "Linux", "Nintendo Switch"],
    modes: ["Single-player", "Online co-op", "LAN co-op"],
    coverImage: "/images/games/factorio/cover.jpg",
    coverAlt: "Official cover art for Factorio",
    heroImage: "/images/games/factorio/hero.jpg",
    heroAlt:
      "A dense Factorio factory floor filled with belts, pipes, and assembly machines",
    screenshots: [
      {
        src: "/images/games/factorio/screenshot-01.jpg",
        alt: "The crashed engineer surveys a burning wreck in Factorio",
      },
      {
        src: "/images/games/factorio/screenshot-02.jpg",
        alt: "A factory with belts, furnaces, and assembly machines in Factorio",
      },
      {
        src: "/images/games/factorio/screenshot-03.jpg",
        alt: "Dense circuit production lines fill a Factorio factory",
      },
      {
        src: "/images/games/factorio/screenshot-04.jpg",
        alt: "A sprawling factory complex covers a desert landscape in Factorio",
      },
      {
        src: "/images/games/factorio/screenshot-05.jpg",
        alt: "A rail network and factory base stretch across the map in Factorio",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Wube Software. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/427520/Factorio/",
    accent: "#E8A33A",
    description:
      "A factory-building simulation about mining, logistics, automation, and the dangerous realization that one more belt will solve everything.",
    overview: [
      "Factorio begins with a crashed engineer, a patch of ore, and a simple goal: build a rocket. That goal expands into a chain of mining, smelting, crafting, power, and logistics problems. Every solution creates a new demand, and every new demand is an excuse to build another production line.",
      "The game is as much about layout as it is about resources. Belts, inserters, pipes, trains, and robots all move materials through a system that the player designs. The factory can be small and hand-fed or enormous and self-regulating. The pressure comes from biters, pollution, and the growing cost of expanding.",
    ],
    funFact:
      "Factorio spent several years in early access before version 1.0 launched in August 2020. The long public iteration is part of why its systems fit together so tightly.",
    tags: [
      "automation",
      "factory",
      "logistics",
      "trains",
      "efficiency",
      "wube",
      "sandbox",
    ],
    featured: true,
    popularity: 91,
    relatedGames: ["palworld", "deep-rock-galactic", "rimworld"],
  },
  {
    slug: "slay-the-spire",
    title: "Slay the Spire",
    tagline:
      "A deck, a spire, and the next run already forming in your head.",
    genres: ["Roguelike deckbuilder", "Card game", "Strategy"],
    developer: "Mega Crit",
    publisher: "Mega Crit",
    releaseDate: "2019-01-23",
    releaseYear: 2019,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "Nintendo Switch",
      "PS4",
      "Xbox One",
      "Mobile",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/slay-the-spire/cover.jpg",
    coverAlt: "Official cover art for Slay the Spire",
    heroImage: "/images/games/slay-the-spire/hero.jpg",
    heroAlt:
      "The Ironclad and the Silent stand before a glowing Spire in Slay the Spire",
    screenshots: [
      {
        src: "/images/games/slay-the-spire/screenshot-01.jpg",
        alt: "The Ironclad fights a large green enemy in Slay the Spire",
      },
      {
        src: "/images/games/slay-the-spire/screenshot-02.jpg",
        alt: "The Defect channels lightning during a card battle in Slay the Spire",
      },
      {
        src: "/images/games/slay-the-spire/screenshot-03.jpg",
        alt: "The Ironclad speaks with a giant white creature in Slay the Spire",
      },
      {
        src: "/images/games/slay-the-spire/screenshot-04.jpg",
        alt: "A card reward screen offers new choices in Slay the Spire",
      },
      {
        src: "/images/games/slay-the-spire/screenshot-05.jpg",
        alt: "The map screen shows the next path up the Spire in Slay the Spire",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Mega Crit. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/646570/Slay_the_Spire/",
    accent: "#D9B44A",
    description:
      "A roguelike deckbuilder about climbing a shifting tower, building a deck from the cards you find, and learning that a good run is a conversation between luck and discipline.",
    overview: [
      "Slay the Spire combines card games and roguelikes. Players choose a character, climb a branching map, and build a deck from rewards, shops, and events. Combat is turn-based, and the deck is the character's real weapon.",
      "Each run is different because the cards and relics appear in a different order. A deck that wins one run may fail the next. The game rewards players who read their options, keep the deck focused, and know when to skip a card rather than adding another mediocre idea.",
    ],
    funFact:
      "Slay the Spire began as a small prototype before becoming one of the defining roguelike deckbuilders. Its design is built around run-long synergies, which is why removing a card can be as important as adding one.",
    tags: [
      "deckbuilder",
      "roguelike",
      "cards",
      "relics",
      "strategy",
      "mega crit",
      "replayable",
    ],
    featured: true,
    popularity: 91,
    relatedGames: ["binding-of-isaac-rebirth", "darkest-dungeon", "dead-cells"],
  },
  {
    slug: "kingdom-come-deliverance",
    title: "Kingdom Come: Deliverance",
    tagline:
      "A peasant, a sword, and a kingdom with no patience for either.",
    genres: ["Open-world RPG", "Historical", "First-person"],
    developer: "Warhorse Studios",
    publisher: "Warhorse Studios / Deep Silver",
    releaseDate: "2018-02-13",
    releaseYear: 2018,
    platforms: ["PC", "PS4", "Xbox One", "Nintendo Switch"],
    modes: ["Single-player"],
    coverImage: "/images/games/kingdom-come-deliverance/cover.jpg",
    coverAlt: "Official cover art for Kingdom Come: Deliverance",
    heroImage: "/images/games/kingdom-come-deliverance/hero.jpg",
    heroAlt:
      "Henry stands with a sword in a golden-lit medieval scene in Kingdom Come: Deliverance",
    screenshots: [
      {
        src: "/images/games/kingdom-come-deliverance/screenshot-01.jpg",
        alt: "Henry stands with armored nobles in a candlelit hall in Kingdom Come: Deliverance",
      },
      {
        src: "/images/games/kingdom-come-deliverance/screenshot-02.jpg",
        alt: "Armored soldiers fight with swords outside a wooden fort in Kingdom Come: Deliverance",
      },
      {
        src: "/images/games/kingdom-come-deliverance/screenshot-03.jpg",
        alt: "A village with thatched roofs and a wooden gate in Kingdom Come: Deliverance",
      },
      {
        src: "/images/games/kingdom-come-deliverance/screenshot-04.jpg",
        alt: "A stone castle overlooks a green valley in Kingdom Come: Deliverance",
      },
      {
        src: "/images/games/kingdom-come-deliverance/screenshot-05.jpg",
        alt: "Villagers walk through a medieval town street in Kingdom Come: Deliverance",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots © Warhorse Studios / Deep Silver. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/379430/Kingdom_Come_Deliverance/",
    accent: "#C2A15C",
    description:
      "A historically grounded open-world RPG about a blacksmith's son trying to survive a war, learn a trade, and become useful in a world that does not owe him a hero's welcome.",
    overview: [
      "Kingdom Come: Deliverance is set in early 15th-century Bohemia during a political crisis. Players control Henry, a young man whose life is destroyed by an attack on his village. He enters a world of castles, monasteries, villages, and soldiers, with no magical powers and no chosen-one destiny.",
      "The game is committed to its simulation. Combat depends on stances, timing, and equipment. Speech, reputation, clothing, and cleanliness affect how people treat Henry. Saving is tied to Saviour Schnapps and sleep, and the world reacts to theft, violence, and social class. It is demanding, but the detail is the point.",
    ],
    funFact:
      "Saviour Schnapps is both the game's manual save item and an alcoholic drink. Carrying a supply is useful, but drinking too much can affect Henry, so the save system is part of the role-playing rather than a separate menu.",
    tags: [
      "historical",
      "bohemia",
      "medieval",
      "open world",
      "simulation",
      "warhorse",
      "first person",
    ],
    featured: true,
    popularity: 86,
    relatedGames: [
      "the-witcher-3",
      "the-elder-scrolls-iv-oblivion",
      "red-dead-redemption-2",
    ],
  },
  {
    slug: "undertale",
    title: "Undertale",
    tagline:
      "A small RPG where mercy is a mechanic, not a cutscene.",
    genres: ["RPG", "Bullet hell", "Narrative"],
    developer: "Toby Fox",
    publisher: "Toby Fox",
    releaseDate: "2015-09-15",
    releaseYear: 2015,
    platforms: ["PC", "macOS", "Linux", "PS4", "Xbox One", "Nintendo Switch"],
    modes: ["Single-player"],
    coverImage: "/images/games/undertale/cover.jpg",
    coverAlt: "Official cover art for Undertale",
    heroImage: "/images/games/undertale/hero.jpg",
    heroAlt:
      "The Annoying Dog appears across a black-and-white pixel pattern in Undertale",
    screenshots: [
      {
        src: "/images/games/undertale/screenshot-01.jpg",
        alt: "Two pixel-art children stand beneath a storybook introduction in Undertale",
      },
      {
        src: "/images/games/undertale/screenshot-02.jpg",
        alt: "Golden flowers glow in a dark underground room in Undertale",
      },
      {
        src: "/images/games/undertale/screenshot-03.jpg",
        alt: "Froggit and Whimsun appear in a battle encounter in Undertale",
      },
      {
        src: "/images/games/undertale/screenshot-04.jpg",
        alt: "A red-leafed corridor in the Ruins in Undertale",
      },
      {
        src: "/images/games/undertale/screenshot-05.jpg",
        alt: "Three enemies face the player in a battle screen in Undertale",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Undertale by Toby Fox. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/391540/Undertale/",
    accent: "#D94B4B",
    description:
      "A compact role-playing game about a child who falls into the Underground, where every encounter can be fought, talked down, or spared.",
    overview: [
      "Undertale begins when a human child falls into the Underground, a world of monsters sealed beneath the surface. The game looks like a classic RPG, but its battles mix turn-based menus with bullet-hell patterns and a MERCY option that is as important as FIGHT.",
      "The story reacts to what the player does, not just what they say. Pacifist, neutral, and violent routes change encounters, dialogue, and endings. It is short enough to replay, and its jokes, music, and habit of remembering the player's choices are why it still gets discussed.",
    ],
    funFact:
      "Toby Fox composed much of the soundtrack and built the game largely on his own. The battle system was designed so that players could resolve fights through ACT commands and mercy rather than treating combat as the only answer.",
    tags: [
      "undertale",
      "toby fox",
      "pacifist",
      "mercy",
      "bullet hell",
      "rpg",
      "indie",
    ],
    featured: true,
    popularity: 93,
    relatedGames: ["celeste", "hollow-knight", "slay-the-spire"],
  },
  {
    slug: "valheim",
    title: "Valheim",
    tagline:
      "A Viking survival world where the first roof matters more than the first battle.",
    genres: ["Survival", "Open-world", "Co-op"],
    developer: "Iron Gate AB",
    publisher: "Coffee Stain Publishing",
    releaseDate: "2021-02-02",
    releaseYear: 2021,
    platforms: ["PC", "macOS", "Linux", "Xbox Series X|S", "Xbox One"],
    modes: ["Single-player", "Online co-op"],
    coverImage: "/images/games/valheim/cover.jpg",
    coverAlt: "Official cover art for Valheim",
    heroImage: "/images/games/valheim/hero.jpg",
    heroAlt: "A blue troll stands among dark trees in Valheim",
    screenshots: [
      {
        src: "/images/games/valheim/screenshot-01.jpg",
        alt: "A Viking longship sails across calm water at sunset in Valheim",
      },
      {
        src: "/images/games/valheim/screenshot-02.jpg",
        alt: "A longship with a striped sail travels past a forested shore in Valheim",
      },
      {
        src: "/images/games/valheim/screenshot-03.jpg",
        alt: "A player stands before a glowing rune door in a stone crypt in Valheim",
      },
      {
        src: "/images/games/valheim/screenshot-04.jpg",
        alt: "A blue troll looms over the player in a sunlit forest in Valheim",
      },
      {
        src: "/images/games/valheim/screenshot-05.jpg",
        alt: "A player builds in a snowy biome while a stone structure rises nearby in Valheim",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Valheim by Iron Gate AB / Coffee Stain Publishing. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/892970/Valheim/",
    accent: "#7FA7B8",
    description:
      "A Norse survival game about building a longhouse, sailing between biomes, and fighting the creatures that guard the world tree.",
    overview: [
      "Valheim drops a Viking into the tenth world and asks them to survive with stone, wood, and a lot of walking. The loop is familiar survival crafting: gather resources, build a shelter, cook food, and push into harder biomes.",
      "What sets it apart is the scale and the sailing. Bosses gate new abilities and resources, while longships turn exploration into a voyage with weather, cargo, and dangerous coastlines. The game supports solo play and small co-op servers, and after several years in early access it reached 1.0 in September 2026.",
    ],
    funFact:
      "The world is procedurally generated, but the biome progression is fixed by bosses. Defeating a boss often unlocks a new resource or ability that changes how the next biome can be approached.",
    tags: [
      "valheim",
      "viking",
      "survival",
      "co-op",
      "sailing",
      "base building",
      "norse",
    ],
    featured: true,
    popularity: 92,
    relatedGames: ["palworld", "project-zomboid", "minecraft"],
  },
  {
    slug: "project-zomboid",
    title: "Project Zomboid",
    tagline:
      "A quiet house, a broken window, and a story that ends the same way every time.",
    genres: ["Survival", "Zombie", "Isometric"],
    developer: "The Indie Stone",
    publisher: "The Indie Stone",
    releaseDate: "2013-11-08",
    releaseYear: 2013,
    platforms: ["PC", "macOS", "Linux"],
    modes: ["Single-player", "Online co-op", "Online PvP"],
    coverImage: "/images/games/project-zomboid/cover.jpg",
    coverAlt: "Official cover art for Project Zomboid",
    heroImage: "/images/games/project-zomboid/hero.jpg",
    heroAlt:
      "Spiffo the raccoon stands in front of a crowd of zombies in Project Zomboid",
    screenshots: [
      {
        src: "/images/games/project-zomboid/screenshot-01.jpg",
        alt: "A quiet Knox Country neighborhood at night in Project Zomboid",
      },
      {
        src: "/images/games/project-zomboid/screenshot-02.jpg",
        alt: "A large horde shambles through a suburban street in Project Zomboid",
      },
      {
        src: "/images/games/project-zomboid/screenshot-03.jpg",
        alt: "A snow-covered house beside a frozen lake in Project Zomboid",
      },
      {
        src: "/images/games/project-zomboid/screenshot-04.jpg",
        alt: "Survivors build a wooden base inside an unfinished room in Project Zomboid",
      },
      {
        src: "/images/games/project-zomboid/screenshot-05.jpg",
        alt: "A survivor moves through a dark alley past abandoned buildings in Project Zomboid",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Project Zomboid by The Indie Stone. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/108600/Project_Zomboid/",
    accent: "#8A3B2E",
    description:
      "A hard zombie survival sim about a quiet house, an infected scratch, and the sound of a window breaking.",
    overview: [
      "Project Zomboid drops survivors into Knox Country during a zombie outbreak. The camera is isometric, but the simulation is detailed: hunger, thirst, fatigue, injuries, mood, weather, electricity, and noise all matter.",
      "There is no winning. The goal is to survive longer, build a safe routine, and make decisions that do not get you killed. Multiplayer adds co-op and PvP, while the mod scene expands vehicles, maps, and quality-of-life tools.",
    ],
    funFact:
      "The game's tagline is 'This is how you died.' Death is permanent by default, and even a small scratch can become a serious infection.",
    tags: [
      "zombies",
      "survival",
      "knox country",
      "permadeath",
      "base building",
      "isometric",
    ],
    featured: true,
    popularity: 91,
    relatedGames: ["lethal-company", "deep-rock-galactic", "left-4-dead-2"],
  },
  {
    slug: "rimworld",
    title: "RimWorld",
    tagline:
      "Three survivors, a hostile planet, and a story that keeps finding new ways to go wrong.",
    genres: ["Colony sim", "Management", "Sci-fi"],
    developer: "Ludeon Studios",
    publisher: "Ludeon Studios",
    releaseDate: "2018-10-17",
    releaseYear: 2018,
    platforms: ["PC", "macOS", "Linux", "PS4", "Xbox One"],
    modes: ["Single-player"],
    coverImage: "/images/games/rimworld/cover.jpg",
    coverAlt: "Official cover art for RimWorld",
    heroImage: "/images/games/rimworld/hero.jpg",
    heroAlt: "A red-haired colonist stands before a planet in RimWorld",
    screenshots: [
      {
        src: "/images/games/rimworld/screenshot-01.jpg",
        alt: "A growing colony with farms and workshops in RimWorld",
      },
      {
        src: "/images/games/rimworld/screenshot-02.jpg",
        alt: "A mountain base carved into a cave system in RimWorld",
      },
      {
        src: "/images/games/rimworld/screenshot-03.jpg",
        alt: "A planet selection screen with terrain and landing sites in RimWorld",
      },
      {
        src: "/images/games/rimworld/screenshot-04.jpg",
        alt: "A generated world map with settlements and terrain in RimWorld",
      },
      {
        src: "/images/games/rimworld/screenshot-05.jpg",
        alt: "A desert colony surrounded by walls and fields in RimWorld",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for RimWorld by Ludeon Studios. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/294100/RimWorld/",
    accent: "#C87B3A",
    description:
      "A colony-building story generator about three survivors, a hostile planet, and the stories that emerge when everything goes wrong.",
    overview: [
      "RimWorld strands a small group of survivors on a distant world and asks the player to keep them alive. The game is a colony sim, but its real subject is narrative: raids, illnesses, relationships, and bad decisions produce stories that no scripted campaign could plan.",
      "Players manage work priorities, rooms, food, power, defense, and mood. Difficulty settings and storytellers control the pace of events, while expansions add ideology, royalty, and biotech systems. There is no single correct base, only trade-offs.",
    ],
    funFact:
      "RimWorld calls itself a story generator. The AI storyteller watches wealth, population, and mood, then chooses events designed to create drama rather than a fixed difficulty curve.",
    tags: [
      "colony sim",
      "story generator",
      "management",
      "survival",
      "sci-fi",
      "base building",
    ],
    featured: true,
    popularity: 91,
    relatedGames: ["palworld", "factorio", "project-zomboid"],
  },
  {
    slug: "dead-cells",
    title: "Dead Cells",
    tagline:
      "A headless prisoner, a cursed island, and the next run being the one that works.",
    genres: ["Roguelike", "Metroidvania", "Action"],
    developer: "Motion Twin",
    publisher: "Motion Twin",
    releaseDate: "2018-08-06",
    releaseYear: 2018,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
      "iOS",
      "Android",
    ],
    modes: ["Single-player"],
    coverImage: "/images/games/dead-cells/cover.jpg",
    coverAlt: "Official cover art for Dead Cells",
    heroImage: "/images/games/dead-cells/hero.jpg",
    heroAlt:
      "A pale figure and a ruined island appear under a red moon in Dead Cells",
    screenshots: [
      {
        src: "/images/games/dead-cells/screenshot-01.jpg",
        alt: "The Beheaded fights enemies with a fiery sword in Dead Cells",
      },
      {
        src: "/images/games/dead-cells/screenshot-02.jpg",
        alt: "A bridge battle against a boss under a bright moon in Dead Cells",
      },
      {
        src: "/images/games/dead-cells/screenshot-03.jpg",
        alt: "A lantern-lit tavern area with platforms in Dead Cells",
      },
      {
        src: "/images/games/dead-cells/screenshot-04.jpg",
        alt: "A glowing underground cavern with chained platforms in Dead Cells",
      },
      {
        src: "/images/games/dead-cells/screenshot-05.jpg",
        alt: "A dark dungeon cell lit by a single window in Dead Cells",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Dead Cells by Motion Twin. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/588650/Dead_Cells/",
    accent: "#3FA7A0",
    description:
      "A fast roguelike about a headless prisoner, a cursed island, and the next run being the one that works.",
    overview: [
      "Dead Cells is a roguelike action-platformer set on a plague-ridden island. Runs are short, death is expected, and permanent unlocks gradually widen the weapons and routes available.",
      "Combat rewards aggression, parries, and build synergy. Each run combines a melee weapon, ranged weapon, two skills, and mutations. The game has shuffled between DLC and free updates, but the core loop remains: learn enemy patterns, manage health, and push deeper.",
    ],
    funFact:
      "The player character is referred to as the Beheaded. The game's 2.5D look uses 3D models rendered into a pixel-art style, which lets the team animate fluid combat without hand-drawing every frame.",
    tags: [
      "roguelike",
      "metroidvania",
      "action",
      "motion twin",
      "permadeath",
      "builds",
    ],
    featured: true,
    popularity: 90,
    relatedGames: ["binding-of-isaac-rebirth", "cuphead", "hades"],
  },
  {
    slug: "cuphead",
    title: "Cuphead",
    tagline:
      "A hand-drawn boss rush where the cartoon is the threat and the debt is the plot.",
    genres: ["Run-and-gun", "Boss rush", "Hand-drawn"],
    developer: "Studio MDHR Entertainment Inc.",
    publisher: "Studio MDHR Entertainment Inc.",
    releaseDate: "2017-09-29",
    releaseYear: 2017,
    platforms: ["PC", "macOS", "PS4", "Xbox One", "Nintendo Switch"],
    modes: ["Single-player", "Local co-op"],
    coverImage: "/images/games/cuphead/cover.jpg",
    coverAlt: "Official cover art for Cuphead",
    heroImage: "/images/games/cuphead/hero.jpg",
    heroAlt:
      "Cuphead, Mugman, and the Devil pose on a yellow stage in Cuphead",
    screenshots: [
      {
        src: "/images/games/cuphead/screenshot-01.jpg",
        alt: "Cuphead and Mugman face a giant robotic boss in Cuphead",
      },
      {
        src: "/images/games/cuphead/screenshot-02.jpg",
        alt: "The brothers race go-karts through a cartoon track in Cuphead",
      },
      {
        src: "/images/games/cuphead/screenshot-03.jpg",
        alt: "Cuphead flies a plane through a desert stage in Cuphead",
      },
      {
        src: "/images/games/cuphead/screenshot-04.jpg",
        alt: "Cuphead swims past underwater enemies in Cuphead",
      },
      {
        src: "/images/games/cuphead/screenshot-05.jpg",
        alt: "Cuphead and Mugman battle on a casino table in Cuphead",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Cuphead by Studio MDHR. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/268910/Cuphead/",
    accent: "#C94A3B",
    description:
      "A hand-drawn run-and-gun about two cups, a debt to the devil, and bosses that demand pattern recognition.",
    overview: [
      "Cuphead is a run-and-gun boss rush inspired by 1930s animation. Cuphead and Mugman lose a bet to the Devil and must collect soul contracts from a cast of cartoon bosses.",
      "The game is famous for its hand-drawn art, jazz score, and difficulty. Most levels are boss fights, with a few run-and-gun stages and parry challenges. Success comes from learning telegraphs, choosing the right weapon, and accepting repeated attempts.",
    ],
    funFact:
      "The bosses and backgrounds were drawn by hand in a style meant to evoke 1930s cartoons, including deliberate film grain and watercolor backgrounds.",
    tags: [
      "cuphead",
      "run and gun",
      "boss rush",
      "hand drawn",
      "jazz",
      "difficulty",
    ],
    featured: true,
    popularity: 91,
    relatedGames: ["hollow-knight", "celeste", "dead-cells"],
  },
  {
    slug: "outer-wilds",
    title: "Outer Wilds",
    tagline:
      "A tiny solar system, a 22-minute loop, and a mystery that only knowledge can solve.",
    genres: ["Action-adventure", "Exploration", "Mystery"],
    developer: "Mobius Digital",
    publisher: "Annapurna Interactive",
    releaseDate: "2020-06-18",
    releaseYear: 2020,
    platforms: ["PC", "PS4", "Xbox One", "Nintendo Switch"],
    modes: ["Single-player"],
    coverImage: "/images/games/outer-wilds/cover.jpg",
    coverAlt: "Official cover art for Outer Wilds",
    heroImage: "/images/games/outer-wilds/hero.jpg",
    heroAlt:
      "A campfire burns beneath a starry sky on Timber Hearth in Outer Wilds",
    screenshots: [
      {
        src: "/images/games/outer-wilds/screenshot-01.jpg",
        alt: "A Hearthian settlement and observatory sit beneath a bright sun in Outer Wilds",
      },
      {
        src: "/images/games/outer-wilds/screenshot-02.jpg",
        alt: "A Nomai wall of glowing spiral writing beside a translator device in Outer Wilds",
      },
      {
        src: "/images/games/outer-wilds/screenshot-03.jpg",
        alt: "An anglerfish drifts through fog in the Dark Bramble in Outer Wilds",
      },
      {
        src: "/images/games/outer-wilds/screenshot-04.jpg",
        alt: "A cluttered wooden interior with shelves and equipment in Outer Wilds",
      },
      {
        src: "/images/games/outer-wilds/screenshot-05.jpg",
        alt: "A Hearthian sits beside a campfire under a dark sky in Outer Wilds",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Outer Wilds by Mobius Digital / Annapurna Interactive. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/753640/Outer_Wilds/",
    accent: "#D98A3C",
    description:
      "A handcrafted space mystery about a small solar system stuck in a time loop and the knowledge you carry between attempts.",
    overview: [
      "Outer Wilds puts players in the boots of a Hearthian explorer on the eve of their first launch. The solar system is small, strange, and fully simulated: planets orbit, sand flows, storms move, and a supernova ends the loop after roughly 22 minutes.",
      "There are no upgrades to grind and no combat to master. Progress comes from understanding: a translated message, a discovered route, or a connection between two places lets you reach somewhere you could not before. The game is at its best when you follow curiosity and keep your own notes.",
    ],
    funFact:
      "The solar system runs on a clock. Sand drains from one planet to another, a tornado lifts objects on another, and the sun's collapse is on a fixed timer, so places change depending on when you visit.",
    tags: [
      "space",
      "time loop",
      "exploration",
      "mystery",
      "nomai",
      "knowledge",
      "indie",
    ],
    featured: true,
    popularity: 93,
    relatedGames: ["subnautica", "portal-2", "disco-elysium"],
  },
  {
    slug: "binding-of-isaac-rebirth",
    title: "The Binding of Isaac: Rebirth",
    tagline: "A basement of tears, bad decisions, and one more run.",
    genres: ["Roguelike", "Action", "Dungeon crawler"],
    developer: "Nicalis, Inc., Edmund McMillen",
    publisher: "Nicalis, Inc.",
    releaseDate: "2014-11-04",
    releaseYear: 2014,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
      "PS Vita",
    ],
    modes: ["Single-player", "Local co-op", "Online co-op"],
    coverImage: "/images/games/binding-of-isaac-rebirth/cover.jpg",
    coverAlt: "Official cover art for The Binding of Isaac: Rebirth",
    heroImage: "/images/games/binding-of-isaac-rebirth/hero.jpg",
    heroAlt:
      "A crowded pile of Isaac characters and monsters fills the hero image in The Binding of Isaac: Rebirth",
    screenshots: [
      {
        src: "/images/games/binding-of-isaac-rebirth/screenshot-01.jpg",
        alt: "Isaac fires tears at monsters in a dark basement room in The Binding of Isaac: Rebirth",
      },
      {
        src: "/images/games/binding-of-isaac-rebirth/screenshot-02.jpg",
        alt: "A purple Brimstone laser sweeps across a room in The Binding of Isaac: Rebirth",
      },
      {
        src: "/images/games/binding-of-isaac-rebirth/screenshot-03.jpg",
        alt: "A boss health bar labels Mutant Spider during a fight in The Binding of Isaac: Rebirth",
      },
      {
        src: "/images/games/binding-of-isaac-rebirth/screenshot-04.jpg",
        alt: "Isaac faces a room full of enemies in The Binding of Isaac: Rebirth",
      },
      {
        src: "/images/games/binding-of-isaac-rebirth/screenshot-05.jpg",
        alt: "A versus card shows Isaac against Widow in The Binding of Isaac: Rebirth",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for The Binding of Isaac: Rebirth by Nicalis, Inc. / Edmund McMillen. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/250900/The_Binding_of_Isaac_Rebirth/",
    accent: "#B05A3C",
    description:
      "A twin-stick roguelike about a crying child, a basement of monsters, and the item combinations that make every run strange.",
    overview: [
      "The Binding of Isaac: Rebirth is a roguelike remake of the original Flash game. Isaac escapes into the basement and fights through randomly generated floors, collecting items that change his tears, movement, and body in grotesque ways.",
      "The game is built on repetition and discovery. Runs are short, secrets are hidden, and items can combine into effects that range from powerful to run-ending. Expansions such as Afterbirth+, Repentance, and Repentance+ add routes, characters, and bosses while keeping the same core loop.",
    ],
    funFact:
      "Rebirth was rebuilt from the original Flash version with pixel art, new bosses, and mod support. The debug console is widely used by modders to test item interactions and can spawn items directly.",
    tags: [
      "roguelike",
      "basement",
      "tears",
      "items",
      "nicalis",
      "edmund mcmillen",
      "indie",
    ],
    featured: true,
    popularity: 92,
    relatedGames: ["hades", "dead-cells", "slay-the-spire"],
  },
  {
    slug: "darkest-dungeon",
    title: "Darkest Dungeon",
    tagline:
      "A gothic dungeon crawler where the heroes are as dangerous as the monsters.",
    genres: ["Turn-based RPG", "Dungeon crawler", "Gothic"],
    developer: "Red Hook Studios",
    publisher: "Red Hook Studios",
    releaseDate: "2016-01-19",
    releaseYear: 2016,
    platforms: [
      "PC",
      "macOS",
      "Linux",
      "PS4",
      "Xbox One",
      "Nintendo Switch",
      "PS Vita",
    ],
    modes: ["Single-player", "Online PvP (Butcher's Circus)"],
    coverImage: "/images/games/darkest-dungeon/cover.jpg",
    coverAlt: "Official cover art for Darkest Dungeon",
    heroImage: "/images/games/darkest-dungeon/hero.jpg",
    heroAlt:
      "Two armed heroes stand in a dark corridor lit by red torchlight in Darkest Dungeon",
    screenshots: [
      {
        src: "/images/games/darkest-dungeon/screenshot-01.jpg",
        alt: "A party of heroes faces enemies in a torchlit ruin in Darkest Dungeon",
      },
      {
        src: "/images/games/darkest-dungeon/screenshot-02.jpg",
        alt: "The hamlet's buildings stand under a red sky in Darkest Dungeon",
      },
      {
        src: "/images/games/darkest-dungeon/screenshot-03.jpg",
        alt: "A hero's character sheet displays stats, skills, and equipment in Darkest Dungeon",
      },
      {
        src: "/images/games/darkest-dungeon/screenshot-04.jpg",
        alt: "A party advances through a blue-lit dungeon corridor in Darkest Dungeon",
      },
      {
        src: "/images/games/darkest-dungeon/screenshot-05.jpg",
        alt: "The Blacksmith offers weapon and armor upgrades in Darkest Dungeon",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Darkest Dungeon by Red Hook Studios. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/262060/Darkest_Dungeon/",
    accent: "#8A3A2E",
    description:
      "A turn-based gothic RPG about stress, sacrifice, and managing a roster of flawed heroes in a ruined estate.",
    overview: [
      "Darkest Dungeon sends the player back to a crumbling estate above an ancient evil. Each expedition is a side-scrolling dungeon run with a party of four, turn-based combat, and a heavy emphasis on positioning, resources, and attrition.",
      "The game's signature system is the stress meter. Heroes accumulate stress from darkness, traps, monsters, and each other; at high stress they become afflicted, and at full stress they can have a heart attack. Recovery happens in the hamlet between expeditions, where upgrades and roster management are as important as combat.",
    ],
    funFact:
      "The narrator is voiced by Wayne June, whose baritone performance became one of the game's defining features. The art style uses heavy black shadows and exaggerated proportions inspired by dark comic-book illustration.",
    tags: [
      "gothic",
      "stress",
      "turn-based",
      "dungeon crawler",
      "red hook",
      "lovecraftian",
      "party",
    ],
    featured: true,
    popularity: 89,
    relatedGames: ["slay-the-spire", "dark-souls-iii", "baldurs-gate-3"],
  },
  {
    slug: "xcom-2",
    title: "XCOM 2",
    tagline:
      "A guerrilla war fought one turn, one soldier, and one terrible risk at a time.",
    genres: ["Turn-based tactics", "Strategy", "Sci-fi"],
    developer: "Firaxis Games",
    publisher: "2K",
    releaseDate: "2016-02-04",
    releaseYear: 2016,
    platforms: ["PC", "macOS", "Linux", "PS4", "Xbox One", "Nintendo Switch"],
    modes: ["Single-player", "Online multiplayer"],
    coverImage: "/images/games/xcom-2/cover.jpg",
    coverAlt: "Official cover art for XCOM 2",
    heroImage: "/images/games/xcom-2/hero.jpg",
    heroAlt: "An alien face stares forward in the XCOM 2 hero image",
    screenshots: [
      {
        src: "/images/games/xcom-2/screenshot-01.jpg",
        alt: "An XCOM soldier fires a rifle at a sectoid aboard a ship in XCOM 2",
      },
      {
        src: "/images/games/xcom-2/screenshot-02.jpg",
        alt: "A heavily armored alien stands in a snowy forest in XCOM 2",
      },
      {
        src: "/images/games/xcom-2/screenshot-03.jpg",
        alt: "An armored soldier advances through a facility at night in XCOM 2",
      },
      {
        src: "/images/games/xcom-2/screenshot-04.jpg",
        alt: "A soldier aims a rifle in a forest in XCOM 2",
      },
      {
        src: "/images/games/xcom-2/screenshot-05.jpg",
        alt: "An XCOM squad fights a Viper during a tactical mission in XCOM 2",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for XCOM 2 by Firaxis Games / 2K. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/268500/XCOM_2/",
    accent: "#4C9CD6",
    description:
      "A turn-based tactics game about rebuilding a resistance, training soldiers, and surviving a war where every loss is permanent.",
    overview: [
      "XCOM 2 is set 20 years after humanity lost the war in XCOM: Enemy Unknown. The alien ADVENT administration controls Earth, and a small resistance group operates from a stolen supply ship called the Avenger.",
      "The campaign alternates between strategic planning and turn-based tactical missions. On the Avenger, players manage research, engineering, resistance contacts, and soldier training. In missions, permadeath, fog of war, and a two-action turn system make every position and every shot matter. The War of the Chosen expansion adds factions, chosen enemies, and more mission variety.",
    ],
    funFact:
      "The game's soldiers are procedurally generated and can be customized in detail, which is why losing a high-ranked soldier often feels more personal than losing a generic unit in other strategy games.",
    tags: [
      "turn-based",
      "tactics",
      "strategy",
      "aliens",
      "resistance",
      "firaxis",
      "permadeath",
    ],
    featured: true,
    popularity: 90,
    relatedGames: ["helldivers-2", "baldurs-gate-3", "darkest-dungeon"],
  },
  {
    slug: "deep-rock-galactic",
    title: "Deep Rock Galactic",
    tagline:
      "A co-op mining trip where the cave is the enemy and the drop pod is the finish line.",
    genres: ["Co-op FPS", "Action", "Mining"],
    developer: "Ghost Ship Games",
    publisher: "Coffee Stain Publishing",
    releaseDate: "2020-05-13",
    releaseYear: 2020,
    platforms: ["PC", "PS4", "PS5", "Xbox One", "Xbox Series X|S"],
    modes: ["Single-player", "Online co-op"],
    coverImage: "/images/games/deep-rock-galactic/cover.jpg",
    coverAlt: "Official cover art for Deep Rock Galactic",
    heroImage: "/images/games/deep-rock-galactic/hero.jpg",
    heroAlt:
      "A dwarf operates a massive drill in a golden cavern in Deep Rock Galactic",
    screenshots: [
      {
        src: "/images/games/deep-rock-galactic/screenshot-01.jpg",
        alt: "A dwarf fires a weapon at glowing alien creatures in an icy cave in Deep Rock Galactic",
      },
      {
        src: "/images/games/deep-rock-galactic/screenshot-02.jpg",
        alt: "A dwarf stands in a character customization screen in Deep Rock Galactic",
      },
      {
        src: "/images/games/deep-rock-galactic/screenshot-03.jpg",
        alt: "A squad of dwarves stands together in a cavern in Deep Rock Galactic",
      },
      {
        src: "/images/games/deep-rock-galactic/screenshot-04.jpg",
        alt: "A green-lit cavern with machinery and platforms in Deep Rock Galactic",
      },
      {
        src: "/images/games/deep-rock-galactic/screenshot-05.jpg",
        alt: "Dwarves fire blue energy beams in a dark cave in Deep Rock Galactic",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Deep Rock Galactic by Ghost Ship Games / Coffee Stain Publishing. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/548430/Deep_Rock_Galactic/",
    accent: "#D98B2B",
    description:
      "A cooperative first-person shooter about four dwarves, a corporate mining quota, and caves that do not want you there.",
    overview: [
      "Deep Rock Galactic sends a team of up to four dwarves into procedurally generated caves on Hoxxes IV. Each mission has a corporate objective: mine morkite, collect eggs, build pipelines, or escort a drilldozer, while swarms of alien bugs try to stop you.",
      "The game is built around class teamwork. Scouts light caves and reach high ledges, Engineers build platforms and turrets, Drillers carve tunnels, and Gunners provide firepower and zip lines. Missions are short, rewards are cosmetic and upgrade-focused, and the cave generation keeps objectives from feeling identical.",
    ],
    funFact:
      "The caves are fully destructible and procedurally generated. Drillers can carve tunnels through terrain, which means the shortest route to an objective is sometimes one the player makes.",
    tags: [
      "co-op",
      "fps",
      "dwarves",
      "mining",
      "procedural",
      "ghost ship",
      "hoxxes",
    ],
    featured: true,
    popularity: 91,
    relatedGames: ["helldivers-2", "lethal-company", "left-4-dead-2"],
  },
  {
    slug: "batman-arkham-knight",
    title: "Batman: Arkham Knight",
    tagline:
      "A city under siege, a tank in the streets, and a villain who knows the Bat too well.",
    genres: ["Action-adventure", "Open-world", "Superhero"],
    developer: "Rocksteady Studios",
    publisher: "WB Games",
    releaseDate: "2015-06-23",
    releaseYear: 2015,
    platforms: ["PC", "PS4", "Xbox One"],
    modes: ["Single-player"],
    coverImage: "/images/games/batman-arkham-knight/cover.jpg",
    coverAlt: "Official cover art for Batman: Arkham Knight",
    heroImage: "/images/games/batman-arkham-knight/hero.jpg",
    heroAlt: "Batman crouches on a rooftop above Gotham City in Batman: Arkham Knight",
    screenshots: [
      {
        src: "/images/games/batman-arkham-knight/screenshot-01.jpg",
        alt: "Batman fights a thug beside the Batmobile in a rainy Gotham street in Batman: Arkham Knight",
      },
      {
        src: "/images/games/batman-arkham-knight/screenshot-02.jpg",
        alt: "Two thugs in a neon-lit alley look up toward a figure in Batman: Arkham Knight",
      },
      {
        src: "/images/games/batman-arkham-knight/screenshot-03.jpg",
        alt: "Batman stands on a rooftop overlooking a burning Gotham street in Batman: Arkham Knight",
      },
      {
        src: "/images/games/batman-arkham-knight/screenshot-04.jpg",
        alt: "Batman grapples a heavily armored enemy inside a building in Batman: Arkham Knight",
      },
      {
        src: "/images/games/batman-arkham-knight/screenshot-05.jpg",
        alt: "Batman glides through the rain toward Ace Chemicals in Batman: Arkham Knight",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Batman: Arkham Knight by Rocksteady Studios / WB Games. Used for identification and commentary.",
    imageSourceUrl:
      "https://store.steampowered.com/app/208650/Batman_Arkham_Knight/",
    accent: "#D9A521",
    description:
      "The finale of Rocksteady's Arkham trilogy, mixing freeflow combat, stealth, Batmobile battles, and a Gotham City under attack.",
    overview: [
      "Batman: Arkham Knight takes place in a sealed-off Gotham City on the night the Scarecrow and a new paramilitary force called the Arkham Knight launch a coordinated attack. Batman must stop the Scarecrow's fear toxin while dealing with the Knight and the Joker's lingering influence.",
      "The game expands the Arkham formula with a fully realized Gotham, a drivable Batmobile, and dual-play side missions. Combat remains freeflow, stealth returns in predator rooms, and the Batmobile is used for puzzles, chases, and tank battles. It is the most ambitious and divisive entry in the series.",
    ],
    funFact:
      "The Batmobile can be summoned remotely and switched into a combat mode. It is used for puzzles and chases as well as tank battles, which made it one of the game's most discussed additions.",
    tags: [
      "batman",
      "gotham",
      "arkham",
      "batmobile",
      "rocksteady",
      "action",
      "open world",
    ],
    featured: true,
    popularity: 88,
    relatedGames: [
      "grand-theft-auto-v",
      "sekiro-shadows-die-twice",
      "god-of-war",
    ],
  },
  {
    slug: "helldivers-2",
    title: "Helldivers 2",
    tagline:
      "A galactic war, a squad of expendable heroes, and a lot of very large bugs.",
    genres: ["Third-person shooter", "Co-op", "Action"],
    developer: "Arrowhead Game Studios",
    publisher: "PlayStation Publishing LLC",
    releaseDate: "2024-02-08",
    releaseYear: 2024,
    platforms: ["PC", "PS5", "Xbox Series X|S"],
    modes: ["Online co-op", "Solo play (online)"],
    coverImage: "/images/games/helldivers-2/cover.jpg",
    coverAlt: "Official cover art for Helldivers 2",
    heroImage: "/images/games/helldivers-2/hero.jpg",
    heroAlt:
      "Helldivers stand in a golden-lit cave before a swarm of bugs in Helldivers 2",
    screenshots: [
      {
        src: "/images/games/helldivers-2/screenshot-01.jpg",
        alt: "Helldivers push through a purple-lit jungle toward a glowing objective in Helldivers 2",
      },
      {
        src: "/images/games/helldivers-2/screenshot-02.jpg",
        alt: "A Helldiver aims a rifle while squadmates advance through a smoky battlefield in Helldivers 2",
      },
      {
        src: "/images/games/helldivers-2/screenshot-03.jpg",
        alt: "A Helldiver in blue light stands ready as insect-like enemies close in in Helldivers 2",
      },
      {
        src: "/images/games/helldivers-2/screenshot-04.jpg",
        alt: "A Helldiver fires into a jungle clearing while squadmates engage bugs in Helldivers 2",
      },
      {
        src: "/images/games/helldivers-2/screenshot-05.jpg",
        alt: "Helldivers fight through a dusty jungle as bug silhouettes loom ahead in Helldivers 2",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Helldivers 2 by Arrowhead Game Studios / PlayStation Publishing LLC. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/553850/HELLDIVERS_2/",
    accent: "#F2C230",
    description:
      "A squad-based third-person shooter where four Helldivers drop onto hostile planets to complete objectives, spread Managed Democracy, and survive overwhelming swarms.",
    overview: [
      "Helldivers 2 sends squads of up to four players to planets across a persistent Galactic War. Each mission is a short, chaotic operation: land from orbit, clear outposts, complete objectives, grab samples if you can, and reach the extraction shuttle before the reinforcements run out.",
      "Stratagems are the heart of the game. Orbital strikes, Eagle runs, support weapons, shields, and vehicles are called in with beacons and timers, and friendly fire is always on. The result is a co-op shooter where positioning, communication, and knowing when to retreat matter more than raw accuracy.",
    ],
    funFact:
      "Friendly fire is always active. An orbital barrage or Eagle strike does not care who threw the beacon, so the most dangerous thing on the battlefield is often a teammate with good intentions.",
    tags: [
      "co-op",
      "third-person shooter",
      "bugs",
      "automatons",
      "stratagems",
      "galactic war",
      "live service",
    ],
    featured: true,
    popularity: 95,
    relatedGames: ["deep-rock-galactic", "left-4-dead-2", "titanfall-2"],
  },
  {
    slug: "palworld",
    title: "Palworld",
    tagline:
      "Catch creatures, build a base, and decide how much work is too much for a friend.",
    genres: ["Open-world survival", "Creature collector", "Action-adventure"],
    developer: "Pocketpair",
    publisher: "Pocketpair",
    releaseDate: "2026-07-09",
    releaseYear: 2026,
    platforms: ["PC", "PS5", "Xbox Series X|S", "Xbox One"],
    modes: ["Single-player", "Online co-op", "Online PvP"],
    coverImage: "/images/games/palworld/cover.jpg",
    coverAlt: "Official cover art for Palworld",
    heroImage: "/images/games/palworld/hero.jpg",
    heroAlt:
      "Palworld creatures and armed players stand together in a bright meadow in Palworld",
    screenshots: [
      {
        src: "/images/games/palworld/screenshot-01.jpg",
        alt: "Three Lamballs stand behind mounted machine guns on a wooden platform in Palworld",
      },
      {
        src: "/images/games/palworld/screenshot-02.jpg",
        alt: "A player faces a large pink flower-like Pal in a shallow pool in Palworld",
      },
      {
        src: "/images/games/palworld/screenshot-03.jpg",
        alt: "Two players ride flying Pals above a green valley in Palworld",
      },
      {
        src: "/images/games/palworld/screenshot-04.jpg",
        alt: "A blue-haired character looks toward the player with a glowing blue Pal beside them in Palworld",
      },
      {
        src: "/images/games/palworld/screenshot-05.jpg",
        alt: "A player rides a flying mount with glowing pink crystal wings over a forest in Palworld",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Palworld by Pocketpair. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1623730/Palworld/",
    accent: "#59C3D9",
    description:
      "An open-world survival and creature-collecting game where you catch Pals, build automated bases, and fight, farm, or travel alongside them.",
    overview: [
      "Palworld drops players onto the Palpagos Islands with a tool and a handful of capturing spheres. The loop is familiar in pieces and unusual in combination: catch creatures, put them to work at a base, craft better gear, and fight bosses with a team of Pals and firearms.",
      "It is part survival game, part creature collector, and part automation sandbox. Pals can mine, log, plant, water, cook, and staff production lines, while the player explores, builds, and fights. The 1.0 release in July 2026 expanded the game with the floating Sunreach island, a World Tree storyline, and a larger Pal roster.",
    ],
    funFact:
      "Palworld's 1.0 update added 72 new Pals, bringing the total to 287, along with new Awakening and Mutation systems for strengthening them. It exited early access more than two years after its January 2024 launch.",
    tags: [
      "creature collector",
      "survival",
      "base building",
      "crafting",
      "open world",
      "co-op",
      "automation",
    ],
    featured: true,
    popularity: 96,
    relatedGames: ["valheim", "rimworld", "factorio"],
  },
  {
    slug: "lethal-company",
    title: "Lethal Company",
    tagline:
      "Four employees, one rising quota, and a ship full of things that should have stayed outside.",
    genres: ["Co-op horror", "Survival horror", "First-person"],
    developer: "Zeekerss",
    publisher: "Zeekerss",
    releaseDate: "2023-10-23",
    releaseYear: 2023,
    platforms: ["PC"],
    modes: ["Single-player", "Online co-op"],
    coverImage: "/images/games/lethal-company/cover.jpg",
    coverAlt: "Official cover art for Lethal Company",
    heroImage: "/images/games/lethal-company/hero.jpg",
    heroAlt:
      "Four employee silhouettes stand against a red emergency light in Lethal Company",
    screenshots: [
      {
        src: "/images/games/lethal-company/screenshot-01.jpg",
        alt: "A crew member holds a glowing scanner in a foggy forest at night in Lethal Company",
      },
      {
        src: "/images/games/lethal-company/screenshot-02.jpg",
        alt: "A player shines a light beside a large pipe outside an industrial bunker in Lethal Company",
      },
      {
        src: "/images/games/lethal-company/screenshot-03.jpg",
        alt: "A flashlight cuts through fog on a dark, muddy hillside in Lethal Company",
      },
      {
        src: "/images/games/lethal-company/screenshot-04.jpg",
        alt: "A service manual sits inside the ship beside a red locker and orange suit in Lethal Company",
      },
      {
        src: "/images/games/lethal-company/screenshot-05.jpg",
        alt: "A teammate's red outline appears across a bloodstained room in Lethal Company",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Lethal Company by Zeekerss. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1966720/Lethal_Company/",
    accent: "#F26A2E",
    description:
      "A co-op horror game about a crew of expendable employees scavenging abandoned moons for scrap, meeting a rising quota, and surviving whatever is waiting inside.",
    overview: [
      "Lethal Company sends up to four employees to abandoned industrial moons to collect scrap and bring it back to the ship. The Company sets a quota, the quota rises, and the crew has to decide how much risk is worth taking before the deadline.",
      "The game is built for proximity voice chat and improvisation. Crewmates split up, get lost, drop their flashlights, and scream when something moves in the dark. It is funny and frightening in the same breath, and the low-fi visuals make every shadow feel unreliable.",
    ],
    funFact:
      "Lethal Company was created by Zeekerss and became a breakout hit in late 2023 largely through clips of friends reacting to each other over proximity chat. The frantic, unscripted co-op moments are the point.",
    tags: [
      "co-op",
      "horror",
      "survival",
      "scrap",
      "quota",
      "proximity chat",
      "indie",
    ],
    featured: true,
    popularity: 93,
    relatedGames: ["deep-rock-galactic", "project-zomboid", "left-4-dead-2"],
  },
  {
    slug: "it-takes-two",
    title: "It Takes Two",
    tagline:
      "Two parents, one storybook spell, and a co-op adventure that will not let either of you sit this one out.",
    genres: ["Co-op adventure", "Platformer", "Action-adventure"],
    developer: "Hazelight Studios",
    publisher: "Electronic Arts",
    releaseDate: "2021-03-26",
    releaseYear: 2021,
    platforms: [
      "PC",
      "PS5",
      "PS4",
      "Xbox Series X|S",
      "Xbox One",
      "Nintendo Switch",
    ],
    modes: ["Online co-op", "Local co-op"],
    coverImage: "/images/games/it-takes-two/cover.jpg",
    coverAlt: "Official cover art for It Takes Two",
    heroImage: "/images/games/it-takes-two/hero.jpg",
    heroAlt:
      "Cody and May swing through a colorful garden in It Takes Two",
    screenshots: [
      {
        src: "/images/games/it-takes-two/screenshot-01.jpg",
        alt: "Two tiny doll characters stand on a giant keyboard in front of a computer screen in It Takes Two",
      },
      {
        src: "/images/games/it-takes-two/screenshot-02.jpg",
        alt: "The Book of Love floats above Cody and May in a swirling purple room in It Takes Two",
      },
      {
        src: "/images/games/it-takes-two/screenshot-03.jpg",
        alt: "Cody and May fight in a fantasy arena with explosions and targets behind them in It Takes Two",
      },
      {
        src: "/images/games/it-takes-two/screenshot-04.jpg",
        alt: "Cody fires a projectile while May leaps in a colorful fantasy arena in It Takes Two",
      },
      {
        src: "/images/games/it-takes-two/screenshot-05.jpg",
        alt: "Cody and May ride frogs through a garden in It Takes Two",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for It Takes Two by Hazelight Studios / Electronic Arts. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1426210/It_Takes_Two/",
    accent: "#E05A6B",
    description:
      "A two-player-only adventure that turns a dissolving marriage into a wild co-op journey through oversized everyday worlds.",
    overview: [
      "It Takes Two follows Cody and May, a couple heading for divorce whose daughter's handmade dolls become their prisons. A talking book named Dr. Hakim declares himself their therapist and sends them through a series of strange, oversized worlds built from everyday objects.",
      "The game is designed for exactly two players. Each chapter gives Cody and May different abilities, and most puzzles, platforming sections, and boss fights require both of them to coordinate. It mixes a playful storybook tone with a surprisingly earnest look at partnership.",
    ],
    funFact:
      "It Takes Two has no single-player mode. Every copy includes a Friend's Pass, which lets a second player join an online session for free, so one purchase is enough for two people to play together.",
    tags: [
      "co-op",
      "two player",
      "platformer",
      "puzzle",
      "story",
      "hazelight",
      "split screen",
    ],
    featured: true,
    popularity: 94,
    relatedGames: ["portal-2", "baldurs-gate-3", "subnautica"],
  },
  {
    slug: "dishonored-2",
    title: "Dishonored 2",
    tagline:
      "Two assassins, one stolen throne, and a city that remembers every choice.",
    genres: ["Immersive sim", "Stealth", "Action-adventure"],
    developer: "Arkane Studios",
    publisher: "Bethesda Softworks",
    releaseDate: "2016-11-11",
    releaseYear: 2016,
    platforms: ["PC", "PS4", "Xbox One"],
    modes: ["Single-player"],
    coverImage: "/images/games/dishonored-2/cover.jpg",
    coverAlt: "Official cover art for Dishonored 2",
    heroImage: "/images/games/dishonored-2/hero.jpg",
    heroAlt:
      "Emily and Corvo's masks split over the Karnaca coastline in Dishonored 2",
    screenshots: [
      {
        src: "/images/games/dishonored-2/screenshot-01.jpg",
        alt: "A woman with short hair stands beside a uniformed guard in a warmly lit room in Dishonored 2",
      },
      {
        src: "/images/games/dishonored-2/screenshot-02.jpg",
        alt: "A mountain ridge and distant city overlook Karnaca from a balcony in Dishonored 2",
      },
      {
        src: "/images/games/dishonored-2/screenshot-03.jpg",
        alt: "Karnaca's sunlit streets and rail line wind between tall buildings in Dishonored 2",
      },
      {
        src: "/images/games/dishonored-2/screenshot-04.jpg",
        alt: "Bloodflies swarm around a man standing in a dark room in Dishonored 2",
      },
      {
        src: "/images/games/dishonored-2/screenshot-05.jpg",
        alt: "A clockwork soldier carries a body through a grand interior in Dishonored 2",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Dishonored 2 by Arkane Studios / Bethesda Softworks. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/403640/Dishonored_2/",
    accent: "#4F9A9A",
    description:
      "An immersive-sim stealth and action game set in Karnaca, where Emily Kaldwin or Corvo Attano takes back a throne using powers, gadgets, and whatever route the player invents.",
    overview: [
      "Dishonored 2 begins with a coup. Delilah Copperspoon takes the throne of the Empire, and the player chooses whether Emily Kaldwin or her father Corvo Attano escapes Dunwall to fight back. The journey leads to Karnaca, a sunlit city of dust, industry, and old money.",
      "Each character has a different set of supernatural powers, but both support stealth, nonlethal, and lethal approaches. The game's levels are built as dense sandboxes with rooftops, vents, alleys, and multiple entrances to every objective. The chaos system responds to how much violence the player causes.",
    ],
    funFact:
      "Dishonored 2 lets you choose between Emily and Corvo at the start, and New Game+ lets the second character use both sets of powers. Two playthroughs can feel very different even when you visit the same rooms.",
    tags: [
      "immersive sim",
      "stealth",
      "dishonored",
      "karnaca",
      "emily kaldwin",
      "corvo",
      "choice",
    ],
    featured: true,
    popularity: 90,
    relatedGames: ["bioshock-remastered", "disco-elysium", "portal-2"],
  },
  {
    slug: "titanfall-2",
    title: "Titanfall 2",
    tagline:
      "A pilot, a titan, and a campaign that earns its place among the best shooter stories.",
    genres: ["First-person shooter", "Action", "Mecha"],
    developer: "Respawn Entertainment",
    publisher: "Electronic Arts",
    releaseDate: "2016-10-28",
    releaseYear: 2016,
    platforms: ["PC", "PS4", "Xbox One"],
    modes: ["Single-player", "Online multiplayer"],
    coverImage: "/images/games/titanfall-2/cover.jpg",
    coverAlt: "Official cover art for Titanfall 2",
    heroImage: "/images/games/titanfall-2/hero.jpg",
    heroAlt:
      "A Titan and a pilot fight across a jungle battlefield in Titanfall 2",
    screenshots: [
      {
        src: "/images/games/titanfall-2/screenshot-01.jpg",
        alt: "Pilots run and wall-run through a bright city street in Titanfall 2",
      },
      {
        src: "/images/games/titanfall-2/screenshot-02.jpg",
        alt: "A yellow Titan stands beside a pilot near a waterfall in Titanfall 2",
      },
      {
        src: "/images/games/titanfall-2/screenshot-03.jpg",
        alt: "A pilot grapples through the air above a rocky river valley in Titanfall 2",
      },
      {
        src: "/images/games/titanfall-2/screenshot-04.jpg",
        alt: "Two Titans stand in a sunlit field at sunset in Titanfall 2",
      },
      {
        src: "/images/games/titanfall-2/screenshot-05.jpg",
        alt: "A pilot fires a rifle during a firefight in a red industrial facility in Titanfall 2",
      },
    ],
    imageCredit:
      "Official Steam store artwork and screenshots for Titanfall 2 by Respawn Entertainment / Electronic Arts. Used for identification and commentary.",
    imageSourceUrl: "https://store.steampowered.com/app/1237970/Titanfall_2/",
    accent: "#E06D2D",
    description:
      "A fast, fluid first-person shooter built around wall-running, grappling, and the bond between a pilot and a Titan.",
    overview: [
      "Titanfall 2 is a first-person shooter about speed and scale. Pilots sprint along walls, slide under fire, and use grappling hooks to reach rooftops, while Titans are large, weaponized exosuits that change the rhythm of a fight when they arrive.",
      "The single-player campaign follows rifleman Jack Cooper after he is thrust into the role of a pilot and paired with the Titan BT-7274. It is a compact, inventive tour of the movement and combat systems, while the multiplayer turns those systems into team-based matches with pilots, Titans, and AI soldiers.",
    ],
    funFact:
      "The campaign includes a mission where Jack jumps between two time periods in the same facility, changing the terrain, enemies, and hazards around him from one moment to the next.",
    tags: [
      "fps",
      "mecha",
      "movement",
      "campaign",
      "respawn",
      "wall running",
      "multiplayer",
    ],
    featured: true,
    popularity: 92,
    relatedGames: ["helldivers-2", "half-life-2", "cyberpunk-2077"],
  },
];
