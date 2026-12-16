import type { Guide } from "@/types";
import { siteConfig } from "@/lib/site";

const EDITOR = siteConfig.author;

export const guides: Guide[] = [
  {
    slug: "cyberpunk-2077-first-ten-hours",
    title: "Cyberpunk 2077 for New Players: The First Ten Hours",
    gameSlug: "cyberpunk-2077",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A spoiler-light route through the opening hours: choose a combat identity, avoid side-job overload, and build an early routine that keeps your character useful.",
    intro:
      "Cyberpunk 2077 front-loads a lot of systems: attributes, perks, cyberware, crafting, hacking, and a map full of icons. The opening hours are easier if you treat them as a series of small decisions instead of trying to learn everything at once. This guide stays away from major story events and focuses on the first ten hours of play.",
    updatedAt: "2026-10-24",
    author: EDITOR,
    sections: [
      {
        id: "pick-a-combat-identity",
        heading: "Pick a combat identity, then commit",
        paragraphs: [
          "Your lifepath changes the opening sequence and adds dialogue options, but it does not lock you into a class. The real identity comes from the weapons and cyberware you use. Before leaving the early story behind, decide whether you want to solve problems at range, in melee, or through stealth and quickhacks.",
          "A focused build is easier to read in combat. You do not need a perfect plan, but you should know which attribute family you are investing in and why.",
        ],
        bullets: [
          "Body supports durability, melee, and heavier weapon options.",
          "Reflexes supports mobility, blades, and many gun-focused perks.",
          "Technical Ability opens up crafting, tech weapons, and cyberware capacity options.",
          "Intelligence supports quickhacks and netrunning.",
          "Cool supports stealth, throwing weapons, and precision options.",
        ],
        callout: {
          type: "tip",
          title: "Use one weapon family as your default",
          body: "Carry a backup for emergencies, but spend your early upgrades on the tool you use most. A build that does one thing well usually feels better than a build that carries five half-supported ideas.",
        },
      },
      {
        id: "follow-the-main-thread",
        heading: "Follow the main thread until the city opens up",
        paragraphs: [
          "The early main story acts as the game's tutorial. It introduces the major characters, teaches you how combat encounters are paced, and opens the wider job board. If you immediately chase every icon on the map, you can end up under-leveled for the encounters the story expects you to handle.",
          "Once the world opens, side jobs become the best way to level and find gear. Pick one district, do a handful of local gigs, and then move on. Treat the map as a menu, not a checklist you owe completion.",
        ],
        callout: {
          type: "note",
          title: "Spoiler-light by design",
          body: "This guide intentionally avoids naming story beats, endings, or major character outcomes. The goal is to help you start playing, not to pre-chew the narrative.",
        },
      },
      {
        id: "build-an-early-routine",
        heading: "Build a reliable early routine",
        paragraphs: [
          "A small routine keeps your character from falling behind. After a few jobs, check your cyberware, spend perk points, and make sure your main weapon is upgraded or replaced. Sell or disassemble gear you are not using instead of carrying it forever.",
          "Visit ripperdocs when you can afford a meaningful upgrade. Cyberware is not a cosmetic extra; it is part of how your build functions. Read the requirements carefully, because some options demand a specific attribute score.",
        ],
        bullets: [
          "Check your main weapon and armor after every two or three jobs.",
          "Spend perk points in the tree that matches your main weapon or ability.",
          "Keep a small stock of healing items before starting a story mission.",
          "Read shards and messages when they are nearby; they add context without interrupting play.",
        ],
        callout: {
          type: "warning",
          title: "Older builds may not apply",
          body: "Cyberpunk 2077 changed significantly in the 2.0 era. Guides that predate those changes can describe removed systems or outdated perk trees. Check the date on any build guide before copying it.",
        },
      },
    ],
    tags: ["beginner", "first hours", "attributes", "cyberware", "night city"],
    featured: true,
  },
  {
    slug: "cyberpunk-2077-build-planning",
    title: "Cyberpunk 2077 Build Planning: Attributes, Perks, and Cyberware",
    gameSlug: "cyberpunk-2077",
    category: "Build Guide",
    level: "Intermediate",
    excerpt:
      "How to plan a build around a combat loop, when to invest attribute points, and why cyberware should be part of the plan from the start.",
    intro:
      "A Cyberpunk 2077 build is not just a list of perks. It is a combat loop supported by attributes, cyberware, weapons, and the encounter design you enjoy. This guide explains how the pieces fit together without prescribing a single meta build.",
    updatedAt: "2026-10-02",
    author: EDITOR,
    sections: [
      {
        id: "start-with-a-fantasy",
        heading: "Start with a fantasy, not a spreadsheet",
        paragraphs: [
          "Decide how you want fights to feel. Do you want to enter a room unseen, disable cameras, and finish one target before anyone notices? Do you want to walk in with a shotgun and a sandevistan? Do you want to control the battlefield with quickhacks while your companions do the shooting?",
          "Once you have that fantasy, choose the two or three systems that make it work. A stealth netrunner needs different attributes than a close-range brawler, and the gear that supports one may be useless to the other.",
        ],
        callout: {
          type: "tip",
          title: "Build for the 80 percent case",
          body: "Most encounters involve moving through a space, dealing with several enemies, and recovering afterward. Optimize for that loop rather than a perfect single-target burst.",
        },
      },
      {
        id: "attributes-are-the-foundation",
        heading: "Attributes are the foundation; perks are the adjustments",
        paragraphs: [
          "Attributes gate perks, cyberware, and some dialogue options. They are the least flexible part of a build, so treat each point as a commitment. Check the requirements of the perks and cyberware you actually want before spreading points across every category.",
          "Perks refine a build once the foundation is in place. If you are unsure, spend points in the tree that supports the weapon or ability you are already using. You can adjust perks more easily than you can rebuild your attribute spread.",
        ],
        bullets: [
          "Choose a primary combat attribute and a secondary support attribute.",
          "Do not invest in a category only for one situational dialogue option.",
          "Check cyberware requirements before committing to a new attribute threshold.",
          "Leave room for a utility attribute if you rely on crafting or stealth.",
        ],
      },
      {
        id: "cyberware-is-part-of-the-build",
        heading: "Cyberware is part of the build",
        paragraphs: [
          "Cyberware affects armor, mobility, hacking, and survivability. It is not a late-game bonus you add after the build is finished. Plan visits to ripperdocs alongside weapon upgrades, and treat cyberware capacity as a resource to manage.",
          "The best setup depends on your difficulty and play style. A defensive build may value mitigation and healing, while a stealth build may prefer movement and detection tools. Read the descriptions carefully and test changes in a low-stakes encounter before taking them into a story mission.",
        ],
        callout: {
          type: "warning",
          title: "Avoid copying a build blindly",
          body: "A build video recorded before a major update may not reflect the current game. Use guides for principles and verify the specific numbers in your own version.",
        },
      },
      {
        id: "test-and-iterate",
        heading: "Test, then iterate",
        paragraphs: [
          "A build is not finished when the last perk point is spent. Take it into a district with ordinary enemies and see how it handles groups, cover, and unexpected angles. If one part of the loop feels unreliable, fix that part before adding another system.",
          "Keep a save before expensive respecs or gear purchases. The goal is a character you understand, not a screenshot of someone else's optimized setup.",
        ],
      },
    ],
    tags: ["build", "attributes", "perks", "cyberware", "theorycraft"],
    featured: false,
  },
  {
    slug: "elden-ring-limgrave-beginner",
    title: "Elden Ring Beginner's Guide: Surviving Limgrave",
    gameSlug: "elden-ring",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A practical start for new Tarnished: find your bearings, upgrade the right things, and learn when exploration is the answer to a difficult fight.",
    intro:
      "Elden Ring does not explain much, and that is part of the design. The opening region, Limgrave, is generous with options but easy to wander through unprepared. This guide focuses on the habits that make the first ten hours smoother, not on a fixed route.",
    updatedAt: "2026-11-02",
    author: EDITOR,
    sections: [
      {
        id: "follow-grace-and-talk",
        heading: "Follow the grace and talk to people",
        paragraphs: [
          "Sites of Grace are not just checkpoints. They give you a direction to investigate, and the first few lead you toward essential setup: your map, your horse, and the Roundtable Hold. Light them as you find them, rest when you need to, and read the prompts.",
          "NPCs in the opening area are worth talking to more than once. Some give you tools, some explain mechanics, and some simply point toward a cave or ruin that suits your level. You do not need to memorize their dialogue; just exhaust the conversation until they repeat themselves.",
        ],
        callout: {
          type: "tip",
          title: "Use the map fragments",
          body: "Map fragments reveal the shape of a region and its roads. They do not mark every secret, but they make it much easier to choose a direction and return to a landmark later.",
        },
      },
      {
        id: "upgrade-the-weapon-first",
        heading: "Upgrade your weapon before your character",
        paragraphs: [
          "Weapon upgrades are often a bigger power spike than a few levels. Smithing stones are found in tunnels, mines, and from certain enemies, and a smithing table lets you spend them. Once you reach the Roundtable Hold, you have a reliable place to upgrade.",
          "Pick a weapon whose moveset you enjoy and upgrade it as far as your stones allow. A familiar weapon at a higher level is usually better than a new weapon you have not practiced with.",
        ],
        bullets: [
          "Prioritize upgrades for your main weapon over spreading stones across several sidearms.",
          "Smithing stones have tiers; check what your next upgrade actually requires.",
          "Keep an eye out for tunnels and mines while exploring.",
          "Do not ignore shields or guard counters if you prefer a defensive style.",
        ],
      },
      {
        id: "explore-the-peninsula",
        heading: "Explore Limgrave and the Weeping Peninsula",
        paragraphs: [
          "The Weeping Peninsula to the south is a common early detour for good reason. It offers additional sites, churches, tunnels, and upgrade materials without demanding that you clear the first major legacy dungeon. Treat it as a place to build confidence and resources.",
          "Churches often contain Sacred Tears, and Golden Seeds appear near specific trees. These items improve your flask, which quietly makes every fight more forgiving. If a boss feels like a wall, improving your healing and your weapon is often more useful than grinding levels.",
        ],
        callout: {
          type: "note",
          title: "There is no wrong direction",
          body: "If an area feels too dangerous, leave. Elden Ring's open field is designed to let you find a different route, a new tool, or a few more upgrades before returning.",
        },
      },
      {
        id: "fight-with-patience",
        heading: "Fight with patience",
        paragraphs: [
          "Combat is about observing the enemy's pattern before trying to win the damage race. Roll through attacks rather than away from them when possible, and punish after the enemy's combo ends. Jump attacks are useful for breaking posture, and guard counters reward a shield-heavy approach.",
          "When you unlock Spirit Ashes, use them. They are not a difficulty cheat; the game expects you to use the tools it gives you. Summoning help or using a spirit does not make your victory less valid.",
        ],
        callout: {
          type: "tip",
          title: "Spend your runes",
          body: "Runes are only useful when spent. Level up or upgrade gear before entering a dangerous area, and accept that losing a rune pile is part of the learning process.",
        },
      },
    ],
    tags: ["beginner", "limgrave", "weeping peninsula", "upgrades", "combat"],
    featured: true,
  },
  {
    slug: "elden-ring-margit-boss-strategy",
    title: "Margit the Fell Omen: A Boss Strategy for New Players",
    gameSlug: "elden-ring",
    category: "Boss Strategy",
    level: "Intermediate",
    excerpt:
      "How to prepare for Margit, read his delayed attacks, and recognize when exploration is a better answer than another attempt.",
    intro:
      "Margit is the first major skill check for many players. He punishes panic rolling, rewards patience, and has enough delayed attacks to make the fight feel unfair until his rhythm clicks. This guide covers preparation and the habits that make the fight manageable.",
    updatedAt: "2026-10-18",
    author: EDITOR,
    sections: [
      {
        id: "prepare-before-the-gate",
        heading: "Prepare before the gate",
        paragraphs: [
          "Before walking into the fog, make sure your main weapon is upgraded, your flask is as strong as you can reasonably make it, and you have enough Vigor to survive a mistake. A few extra points in health can turn a two-hit death into a fight you can learn from.",
          "Spirit Ashes are a legitimate part of the fight. If you have the Spirit Calling Bell, bring a summon that fits your build. Summon signs outside the gate can also bring in another player, and NPC summons may be available depending on your progress and quests.",
        ],
        bullets: [
          "Upgrade your main weapon at a smithing table.",
          "Improve your flask with Golden Seeds and Sacred Tears when possible.",
          "Bring a Spirit Ash that draws aggro or adds consistent damage.",
          "Consider Margit's Shackle if you find the merchant who sells it; it can interrupt some of his attacks.",
        ],
      },
      {
        id: "read-the-rhythm",
        heading: "Read the rhythm, not the swing",
        paragraphs: [
          "Margit's attacks are deliberately delayed. The wind-up is not the moment to roll; the swing is. Watch his weapon and body rather than trying to react to the first frame of movement. When he pauses, he is usually baiting an early dodge.",
          "Stay close enough to punish the end of his combos, but not so close that you cannot see the next swing. After a long combo, you usually have time for one or two hits, not a full damage rotation. Greed is the most common way to lose this fight.",
        ],
        callout: {
          type: "tip",
          title: "Count the combo out loud",
          body: "If you are struggling, say the hits out loud as they land. It sounds strange, but it helps you stop reacting to the wind-up and start reacting to the actual attack.",
        },
      },
      {
        id: "use-the-arena",
        heading: "Use the arena",
        paragraphs: [
          "The bridge is narrow and the edges matter. Backing up without a plan can pin you against the wall or push you off. Try to circle into open space instead of retreating in a straight line.",
          "If Margit raises his hammer for a large overhead attack, moving to the side is often more reliable than rolling backward. Learn one or two safe responses rather than trying to memorize every animation at once.",
        ],
      },
      {
        id: "change-the-plan",
        heading: "If you are stuck, change the plan",
        paragraphs: [
          "Margit is not a mandatory wall at the exact moment you first find him. Explore Limgrave and the Weeping Peninsula, upgrade your weapon, improve your flask, and come back with more resources. The game expects detours.",
          "You can also try a different damage type, use consumables, or summon help. The fight is a tutorial in resource management as much as it is a test of reflexes. If one approach is not working, do not repeat it out of pride.",
        ],
        callout: {
          type: "note",
          title: "No story spoilers",
          body: "This entry focuses on combat mechanics. It does not discuss Margit's role in the wider story or the outcomes of related quests.",
        },
      },
    ],
    tags: ["boss", "margit", "limgrave", "combat", "spirit ashes"],
    featured: false,
  },
  {
    slug: "witcher-3-white-orchard-start",
    title: "The Witcher 3: A Spoiler-Light Start in White Orchard",
    gameSlug: "the-witcher-3",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Learn the systems, collect what matters, and leave the opening region prepared for the much larger map ahead.",
    intro:
      "White Orchard is a compact tutorial region that teaches almost everything The Witcher 3 expects you to know. It is tempting to rush toward the main quest, but a little patience here makes the rest of the game smoother. This guide avoids major story details.",
    updatedAt: "2026-09-30",
    author: EDITOR,
    sections: [
      {
        id: "loot-with-a-purpose",
        heading: "Loot with a purpose",
        paragraphs: [
          "The Witcher 3 throws a lot of loot at you, and carrying all of it is a quick way to become overburdened. Pick up crafting materials, alchemy ingredients, and equipment you can sell, but do not feel obliged to collect every broken rake in the region.",
          "Merchants pay different prices, and some items are worth keeping for crafting. Use your stash when you reach a major hub, and sell what you are not using. A lighter inventory makes exploration more enjoyable.",
        ],
        callout: {
          type: "tip",
          title: "Witcher senses are a reading tool",
          body: "Use them to find tracks, clues, and hidden objects, but also pay attention to the environment. The game often tells you where to look before the glowing trail appears.",
        },
      },
      {
        id: "do-the-local-quests",
        heading: "Do the local side quests",
        paragraphs: [
          "White Orchard's side content introduces meditation, Gwent, places of power, and the consequences of small choices. The contracts and conversations here are short, and they give you a feel for how the game writes its world.",
          "Places of power grant a skill point, so they are worth visiting when you are nearby. Gwent is optional, but learning the basics early makes it easier to enjoy the card game later if you choose to pursue it.",
        ],
        bullets: [
          "Visit places of power for skill points.",
          "Try the local Gwent tutorial if you want to learn the card game.",
          "Check notice boards for contracts and local leads.",
          "Meditate to pass time and refill alchemy charges when you have alcohol in your inventory.",
        ],
      },
      {
        id: "learn-preparation",
        heading: "Learn preparation",
        paragraphs: [
          "Potions, oils, and signs matter more on higher difficulties, but the habit is worth building early. Read the bestiary entry for a monster, apply the right oil, and use signs that match the situation rather than spamming one ability.",
          "You do not need to craft every potion before leaving the opening region. Learn what a few core items do, keep your equipment repaired, and experiment with the combat signs.",
        ],
        callout: {
          type: "note",
          title: "Difficulty changes the math",
          body: "On easier difficulties you can brute-force many encounters. On harder settings, preparation is essential. The guide stays useful either way because it focuses on habits rather than exact numbers.",
        },
      },
      {
        id: "dont-rush-velen",
        heading: "Don't rush toward the next region",
        paragraphs: [
          "It is fine to move on when White Orchard starts to feel repetitive. Just make sure you have a basic understanding of crafting, alchemy, and combat before the map expands. The next region is much larger and less forgiving.",
          "If you are unsure whether you missed something, check the quest log and the notice board. The game does a reasonable job of keeping optional content visible without forcing it on you.",
        ],
      },
    ],
    tags: ["beginner", "white orchard", "gwent", "alchemy", "early game"],
    featured: true,
  },
  {
    slug: "witcher-3-witcher-gear",
    title: "Witcher Gear, Crafting, and Preparation",
    gameSlug: "the-witcher-3",
    category: "Weapons & Equipment",
    level: "All levels",
    excerpt:
      "Why witcher school sets are worth the scavenger hunt, how crafting tiers work, and how to support a set with oils and skills.",
    intro:
      "The Witcher 3 has plenty of loot, but the crafted witcher sets remain some of the most reliable equipment in the game. They reward exploration, support distinct playstyles, and can be upgraded as you level. This guide explains the system without turning it into a shopping list.",
    updatedAt: "2026-09-12",
    author: EDITOR,
    sections: [
      {
        id: "why-witcher-gear",
        heading: "Why witcher gear matters",
        paragraphs: [
          "Witcher gear comes in sets with set bonuses and can be upgraded through multiple tiers. Unlike random swords and armor, the sets are designed around specific approaches: light attacks, signs, heavy armor, or a hybrid style. That makes them a useful framework for a build.",
          "Each set begins with diagrams found through scavenger hunts. Merchants sell maps that start these quests, and the diagrams themselves are hidden in marked locations. Once you have the diagrams and the required crafting materials, a blacksmith or armorer can craft the gear.",
        ],
        callout: {
          type: "tip",
          title: "Find the maps early",
          body: "Buying the scavenger hunt maps from merchants gives you named quests and markers. It is much easier than wandering the map hoping to stumble onto a diagram.",
        },
      },
      {
        id: "schools-and-styles",
        heading: "Know the schools and their styles",
        paragraphs: [
          "The Cat school favors light armor and fast attacks. Griffin emphasizes signs, Bear favors heavy armor and strong attacks, and Wolf is a flexible middle ground. The Blood and Wine expansion adds another set with its own identity.",
          "You do not need to collect every set. Choose the one that matches your build, then decide whether a second set is worth the inventory space. Mixing pieces can work, but you lose the full set bonus.",
        ],
        bullets: [
          "Cat: light armor, mobility, and fast swordplay.",
          "Griffin: sign intensity and a more technical playstyle.",
          "Bear: heavy armor, durability, and strong attacks.",
          "Wolf: a balanced set for hybrid builds.",
        ],
      },
      {
        id: "crafting-tiers",
        heading: "Crafting tiers and upgrading",
        paragraphs: [
          "Witcher gear is upgraded by crafting the next tier, which usually requires the previous piece plus additional components. This means a set you craft early can remain relevant later if you keep upgrading it.",
          "Do not panic if you cannot craft the highest tier immediately. Gather diagrams, collect materials as you explore, and upgrade when you meet the level requirement. A lower-tier set with good oils and skills is still effective.",
        ],
        callout: {
          type: "warning",
          title: "Check the required level",
          body: "Crafting a set above your level is possible, but you will not be able to equip it yet. Check the level requirement before spending rare materials.",
        },
      },
      {
        id: "support-your-set",
        heading: "Support the set with oils, signs, and skills",
        paragraphs: [
          "Gear is only one part of preparation. Apply the correct sword oil before a fight, keep repair kits on hand, and choose skills that reinforce the set's strengths. A Griffin build that never uses signs is leaving value on the table.",
          "Experiment with a few abilities before committing to a full respec. The game is generous enough that a coherent build matters more than a mathematically perfect one.",
        ],
      },
    ],
    tags: ["witcher gear", "crafting", "equipment", "oils", "scavenger hunt"],
    featured: false,
  },
  {
    slug: "witcher-3-bloody-baron-quest",
    title: "The Bloody Baron Quest: Choices, Consequences, and Content Notes",
    gameSlug: "the-witcher-3",
    category: "Quest Guide",
    level: "Intermediate",
    excerpt:
      "A careful guide to one of the game's most discussed questlines, including the Whispering Hillock decision and its consequences. Contains major spoilers.",
    intro:
      "The Bloody Baron questline is one of The Witcher 3's most memorable stories, and one of its heaviest. It deals with domestic abuse, grief, and a family falling apart, and it asks the player to make decisions without a clean moral answer. This guide contains major spoilers for the quest.",
    updatedAt: "2026-08-28",
    author: EDITOR,
    sections: [
      {
        id: "content-note",
        heading: "Content note before you start",
        paragraphs: [
          "This questline includes domestic violence, alcoholism, and the loss of a child. The game does not treat these themes lightly, but they are present throughout the Baron's story. If you are not in the mood for that subject matter, it is reasonable to postpone the quest or play a different part of the game.",
          "The guide below is written for players who have already met the Baron or do not mind being spoiled on the structure of the quest.",
        ],
        callout: {
          type: "warning",
          title: "Major spoilers ahead",
          body: "This section discusses the story's central decision and its outcomes. If you want to experience the quest blind, stop reading after this note.",
        },
      },
      {
        id: "investigation",
        heading: "The investigation",
        paragraphs: [
          "The quest begins as an investigation into the Baron's missing family. Use your witcher senses, talk to the people around the keep, and follow the leads rather than rushing toward the next marker. The quest is more rewarding when you let the conversations breathe.",
          "You will eventually learn about the Baron's wife and daughter, the family's history, and the supernatural force tied to the nearby marsh. The game is careful about revealing information in stages, so pay attention to names and locations.",
        ],
        callout: {
          type: "tip",
          title: "Explore the keep",
          body: "There are optional conversations and details inside the Baron's keep that add context to the main story. Take a moment to look around before leaving for the marsh.",
        },
      },
      {
        id: "whispering-hillock",
        heading: "The Whispering Hillock decision",
        paragraphs: [
          "The central choice involves the spirit in the Whispering Hillock. One path releases the spirit, while the other destroys it. Both paths change what happens to the Baron's family and the people connected to the marsh, and neither produces a perfect outcome.",
          "Releasing the spirit can save some lives but leads to other losses. Destroying the spirit leads to a different kind of tragedy. The game frames these as competing obligations rather than a puzzle with a correct solution.",
        ],
        bullets: [
          "Choose based on what your Geralt values, not on the promise of a flawless ending.",
          "Talk to the characters involved before committing if you want the fullest context.",
          "Consider making a manual save before the final decision so you can see the other branch later.",
        ],
        callout: {
          type: "spoiler",
          title: "No perfect answer",
          body: "The quest is designed to leave a mark. If you are aiming for a specific character outcome, look up the detailed prerequisites for that branch before deciding.",
        },
      },
      {
        id: "aftermath",
        heading: "After the decision",
        paragraphs: [
          "The aftermath changes depending on what you chose. The Baron's story continues in later conversations, and the state of his family affects how the quest concludes. Some outcomes are harder to witness than others.",
          "There is no way to undo the choice without reloading an earlier save. If you are playing for the first time, let the consequences stand. The Witcher 3 is at its best when the world remembers what you did.",
        ],
      },
    ],
    tags: ["quest guide", "bloody baron", "whispering hillock", "choices", "spoilers"],
    featured: false,
  },
  {
    slug: "baldurs-gate-3-act-one-primer",
    title: "Baldur's Gate 3: An Act 1 Systems Primer",
    gameSlug: "baldurs-gate-3",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A spoiler-light explanation of action economy, rests, concentration, and the habits that make the first act less overwhelming.",
    intro:
      "Baldur's Gate 3 is dense, but its combat follows a readable set of rules. Once you understand the action economy and how rests work, the first act becomes much less intimidating. This primer avoids story outcomes and focuses on systems.",
    updatedAt: "2026-10-30",
    author: EDITOR,
    sections: [
      {
        id: "action-economy",
        heading: "The action economy is the whole game",
        paragraphs: [
          "Each turn gives a character movement, an action, and often a bonus action. The goal is to use all three without wasting them. A character who moves into position, attacks, and then uses a bonus action to shove or drink a potion is contributing more than one who only attacks.",
          "Actions are not just attacks. Dash, disengage, hide, help, and cast a spell all compete for the same resource. Think about what the party needs this turn rather than what each character can do in isolation.",
        ],
        bullets: [
          "Use bonus actions for potions, shoves, and quick spells.",
          "Dash when movement is the bottleneck; do not walk through enemy reach for free.",
          "Help a downed ally before chasing a kill.",
          "Position ranged characters on high ground when the map allows it.",
        ],
      },
      {
        id: "rests",
        heading: "Rest is a resource",
        paragraphs: [
          "Short rests restore some resources without consuming camp supplies. Long rests restore more and advance some quests. You can typically take two short rests between long rests, so use them before burning spell slots on trivial fights.",
          "Long resting is not a failure state. The game expects you to rest, and companion conversations often happen at camp. If you are constantly out of spell slots, you are probably fighting too many encounters without resting.",
        ],
        callout: {
          type: "tip",
          title: "Loot the camp supplies",
          body: "Food and drink are rest resources. Pick them up when you see them, and check your camp storage before a long rest.",
        },
      },
      {
        id: "concentration",
        heading: "Concentration is a limited resource",
        paragraphs: [
          "Many powerful spells require concentration, and a character can only concentrate on one at a time. Casting another concentration spell ends the first. This is why a party with several casters needs a plan, not just a pile of strong spells.",
          "If a concentrating character takes damage, they may lose the spell. Position them away from the front line, use cover, and consider whether a concentration spell is worth the risk in a particular fight.",
        ],
      },
      {
        id: "fail-forward",
        heading: "Let failures become story",
        paragraphs: [
          "Baldur's Gate 3 is built to handle failed checks and unexpected outcomes. A failed persuasion attempt usually opens a different path rather than ending the quest. Reloading every failed roll can make the game feel smaller and more brittle than it is.",
          "Save before major decisions if you want to explore alternatives, but try playing through at least some failures. The companions react, the world adjusts, and the story becomes more yours.",
        ],
        callout: {
          type: "note",
          title: "No spoilers in this primer",
          body: "This guide explains mechanics only. It does not describe companion story arcs, act transitions, or quest outcomes.",
        },
      },
    ],
    tags: ["beginner", "turn based", "action economy", "rests", "concentration"],
    featured: true,
  },
  {
    slug: "baldurs-gate-3-party-composition",
    title: "Baldur's Gate 3 Party Composition and Tactical Basics",
    gameSlug: "baldurs-gate-3",
    category: "Tips & Tricks",
    level: "Intermediate",
    excerpt:
      "How to build a party that covers roles, manages concentration, and handles combat when the dice turn against you.",
    intro:
      "A Baldur's Gate 3 party does not need to be optimized, but it should be able to handle more than one kind of problem. This guide covers the roles worth covering and the tactical habits that make encounters easier without relying on a specific companion.",
    updatedAt: "2026-10-09",
    author: EDITOR,
    sections: [
      {
        id: "cover-roles",
        heading: "Cover roles, not just damage",
        paragraphs: [
          "Damage is useful, but a party that only deals damage struggles when enemies control the battlefield. Try to cover a front-line character who can take hits, a ranged damage dealer, a controller who can limit enemy actions, and a support character who can heal or enable the others.",
          "The roles can overlap. A paladin can be both front line and support, and a bard can control the battlefield while also handling conversation. The point is to know which problems your party can solve.",
        ],
        bullets: [
          "Front line: high armor class, crowd control, or durability.",
          "Ranged damage: consistent output from safety.",
          "Control: spells or abilities that limit enemy turns.",
          "Support: healing, buffs, and resource recovery.",
        ],
      },
      {
        id: "concentration-plan",
        heading: "Have a concentration plan",
        paragraphs: [
          "Before a fight, decide which concentration spell is worth maintaining. A control spell that shuts down several enemies is often more valuable than a damage-over-time spell that breaks after one hit.",
          "Keep concentrating characters out of enemy reach. Use terrain, cover, and positioning to make it expensive for enemies to break concentration. If a spell is no longer useful, drop it and cast something else.",
        ],
        callout: {
          type: "tip",
          title: "High ground is not just for damage",
          body: "Ranged characters on high ground are harder to reach and have better lines of sight. Use ladders, ledges, and platforms before the fight starts.",
        },
      },
      {
        id: "gear-and-respec",
        heading: "Build around gear and companions",
        paragraphs: [
          "A class is a starting point, not a life sentence. If a companion is not fitting your party, consider changing their subclass or build. The goal is a group that works together, not a collection of individually optimized characters.",
          "Multiclassing can be powerful, but it delays access to higher-level features. If you are new, stick with a single class until you understand how its action economy works. You can always experiment on a later run.",
        ],
        callout: {
          type: "warning",
          title: "Respect the action economy",
          body: "A multiclass build that looks strong on paper can feel clunky if it delays the abilities that make the class work. Test it in a few fights before committing to a full playthrough.",
        },
      },
      {
        id: "coop-etiquette",
        heading: "Co-op etiquette",
        paragraphs: [
          "In multiplayer, not every player can be the main character in every conversation. Decide who will handle dialogue in a given area, or let the person who initiated the scene take the lead. Combat works best when players agree on roles before the first turn.",
          "If one player wants to explore and another wants to push the story, communicate. The game is flexible, but it is not always good at waiting for everyone to finish reading.",
        ],
      },
    ],
    tags: ["party", "tactics", "concentration", "co-op", "builds"],
    featured: false,
  },
  {
    slug: "baldurs-gate-3-act-one-quest-order",
    title: "Baldur's Gate 3: A Spoiler-Light Act 1 Route",
    gameSlug: "baldurs-gate-3",
    category: "Walkthrough",
    level: "Intermediate",
    excerpt:
      "A broad route through the first act that helps you see the major areas without getting locked out of content or rushing the story.",
    intro:
      "Act 1 is wide, and some choices resolve when you move between major areas. This route is not a checklist of every encounter; it is a structure for seeing the major hubs before committing to a direction. It avoids major story outcomes.",
    updatedAt: "2026-09-21",
    author: EDITOR,
    sections: [
      {
        id: "explore-before-commit",
        heading: "Explore before you commit",
        paragraphs: [
          "When you reach a new hub, talk to the people, check the shops, and look for side quests before following the main objective. Several quests change state when you enter a new region or resolve a major conflict, and some companions have content that is easier to see early.",
          "Long rest regularly. Companion scenes often trigger at camp, and you can miss relationship content if you push forward without resting. You do not need to rest after every fight, but do not hoard camp supplies forever.",
        ],
        callout: {
          type: "note",
          title: "Spoiler-light route",
          body: "This guide names regions and broad objectives but avoids specific story outcomes, companion reveals, and ending details.",
        },
      },
      {
        id: "the-grove-and-the-camp",
        heading: "The grove and the goblin camp",
        paragraphs: [
          "The first major conflict involves a druid grove, a group of tiefling refugees, and a goblin camp. There are several ways to investigate and resolve the situation, including conversation, stealth, and open combat. Explore both sides before choosing a path.",
          "You do not need to resolve this conflict immediately. Doing nearby side content first gives you levels, gear, and context. Just be aware that some quests advance when the conflict is resolved.",
        ],
        bullets: [
          "Talk to the leaders on both sides before committing to violence.",
          "Look for non-combat solutions; the game supports them.",
          "Check the surrounding area for side quests before the main assault.",
          "Save before a major confrontation if you want to explore alternatives.",
        ],
      },
      {
        id: "underdark-and-mountain-pass",
        heading: "The Underdark and the mountain pass",
        paragraphs: [
          "Act 1 offers more than one route toward the next major region. The Underdark is a large underground area with its own factions, while the mountain pass leads through a different set of encounters. You can explore both before moving on, but entering the Shadow-Cursed Lands advances the story.",
          "If you are a completionist, clear the surface quests you care about before entering the next act. Some quests resolve or become unavailable once you cross that threshold.",
        ],
        callout: {
          type: "warning",
          title: "Watch for act transitions",
          body: "The game usually warns you before a major transition, but not every quest is equally flexible. Keep a save before entering a new region if you want to return for missed content.",
        },
      },
      {
        id: "checklist-not-script",
        heading: "Use a checklist, not a script",
        paragraphs: [
          "The best route is the one that respects your party's level and your interest in the content. If an area feels too difficult, explore somewhere else. If a quest is dragging, move on and come back later.",
          "A broad checklist of regions is more useful than a step-by-step script because the game reacts to so many variables. The goal is to see the content you care about, not to complete every possible branch in one run.",
        ],
      },
    ],
    tags: ["walkthrough", "act 1", "quest order", "underdark", "mountain pass"],
    featured: false,
  },
  {
    slug: "minecraft-first-week",
    title: "Minecraft: A Reliable First Week",
    gameSlug: "minecraft",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A practical plan for the first in-game week: shelter, tools, food, a bed, and the iron milestone that makes everything easier.",
    intro:
      "Minecraft does not tell you what to do after the first night, and that is the point. But a reliable opening routine makes the rest of the game more enjoyable. This guide covers the first in-game week in broad steps, with notes for Java and Bedrock differences.",
    updatedAt: "2026-11-08",
    author: EDITOR,
    sections: [
      {
        id: "day-one",
        heading: "Day one: wood, stone, shelter",
        paragraphs: [
          "Start by collecting wood, then craft a crafting table and a wooden pickaxe. Use the pickaxe to gather stone and upgrade to stone tools. Coal or charcoal gives you torches, and a small shelter keeps hostile mobs from interrupting your first night.",
          "You do not need a mansion on day one. A simple dug-out room in a hillside or a small wooden box is enough. Place torches inside and around the entrance, and keep your crafting table, furnace, and chest nearby.",
        ],
        bullets: [
          "Gather wood and craft a crafting table.",
          "Make wooden tools, then stone tools.",
          "Collect coal or burn wood for charcoal.",
          "Build a small shelter and light it before nightfall.",
        ],
      },
      {
        id: "food-and-bed",
        heading: "Food and a bed",
        paragraphs: [
          "Food restores hunger and, in Java, lets you regenerate health when your hunger bar is high enough. Cook meat when you can; cooked food restores more hunger than raw food. Plant seeds if you want a renewable food source later.",
          "A bed requires three wool and three planks. Wool comes from sheep, and beds set your respawn point. In Java and Bedrock, sleeping in a bed skips the night, but the bed must be placed in a safe, enclosed area to avoid interruptions.",
        ],
        callout: {
          type: "tip",
          title: "Start a farm early",
          body: "Even a small wheat farm gives you a renewable source of bread. It also gives you a reason to build a permanent base rather than wandering indefinitely.",
        },
      },
      {
        id: "iron-milestone",
        heading: "Iron is the next milestone",
        paragraphs: [
          "Iron unlocks durable tools, armor, buckets, and shields. Iron ore is common underground but requires a stone pickaxe. Bring torches, food, and a water bucket if you are exploring deep caves, and do not dig straight down without checking below you.",
          "Once you have iron, prioritize a shield, a bucket, and an iron pickaxe. These three items make exploration and building significantly safer. Save some iron for armor rather than spending all of it on tools.",
        ],
        callout: {
          type: "warning",
          title: "Mine with a way out",
          body: "Mark your route, place torches consistently, and keep a stack of blocks to bridge or climb. Getting lost is more common than dying to a mob.",
        },
      },
      {
        id: "base-routine",
        heading: "Set up a base routine",
        paragraphs: [
          "A good base is organized around a few repeated tasks: crafting, smelting, sleeping, storage, and farming. Put chests near the door, label them if you are playing with friends, and keep a dedicated furnace area away from your bed.",
          "Once the basics are stable, choose a project. A mine entrance, a farm, a small villager trading setup, or a Nether portal are all reasonable next steps. The game has no required order after the opening week.",
        ],
      },
      {
        id: "edition-notes",
        heading: "Java and Bedrock differences",
        paragraphs: [
          "Java Edition and Bedrock Edition share the core loop, but they differ in commands, redstone behavior, world generation, and some multiplayer details. Cheats work differently as well: Bedrock disables achievements in a world when cheats are enabled, while Java's advancement system is not tied to cheats in the same way.",
          "If you are following a tutorial, check which edition it was made for. A design that works in Java may need changes in Bedrock, and vice versa.",
        ],
        callout: {
          type: "note",
          title: "Version-specific details",
          body: "Minecraft changes over time. If a recipe or command does not work, check the current wiki for your edition and version rather than assuming the guide is wrong.",
        },
      },
    ],
    tags: ["beginner", "survival", "first night", "iron", "bed"],
    featured: true,
  },
  {
    slug: "minecraft-performance-settings",
    title: "Minecraft Performance and Settings Guide",
    gameSlug: "minecraft",
    category: "Performance & Settings",
    level: "All levels",
    excerpt:
      "A sensible order for troubleshooting low frame rates, from render distance and simulation distance to memory and mods.",
    intro:
      "Minecraft performance depends on the edition, the version, the hardware, and the world you are playing. There is no universal settings preset that guarantees smooth frame rates, but there is a sensible order for testing changes. This guide focuses on the settings that usually matter most.",
    updatedAt: "2026-10-15",
    author: EDITOR,
    sections: [
      {
        id: "decide-the-goal",
        heading: "Decide what you are optimizing",
        paragraphs: [
          "Before changing settings, decide whether you care about frame rate, visual quality, loading times, or stability. A large modded world has different bottlenecks than a small vanilla survival world, and a laptop with integrated graphics needs different compromises than a desktop with a dedicated GPU.",
          "Run the game with a baseline first. Note your average frame rate and where it drops. That gives you a way to judge whether a change actually helped.",
        ],
        callout: {
          type: "note",
          title: "No guaranteed results",
          body: "Hardware, drivers, and world complexity all affect performance. Treat this guide as a testing order, not a promise of a specific frame rate.",
        },
      },
      {
        id: "render-distance",
        heading: "Start with render distance and simulation distance",
        paragraphs: [
          "Render distance controls how far terrain is drawn. Simulation distance controls how far game mechanics continue to run. Lowering these settings usually has a larger effect than small graphics tweaks, especially in crowded worlds.",
          "Try reducing render distance by a few chunks and testing again. If the frame rate improves significantly, you have found a major bottleneck. If it does not, the issue may be memory, mods, or something running outside the game.",
        ],
        bullets: [
          "Lower render distance first if frame rate is the problem.",
          "Reduce simulation distance if farms or mob-heavy areas are slowing things down.",
          "Turn off fancy graphics options if you need more headroom.",
          "Test one change at a time so you know what helped.",
        ],
      },
      {
        id: "memory-and-mods",
        heading: "Java memory is not a magic fix",
        paragraphs: [
          "Allocating more memory can help a modded Java instance, but giving the game all of your system memory can make things worse. A reasonable starting point for a lightly modded instance is a few gigabytes, not the entire machine. Check your launcher's documentation for how to change it safely.",
          "Performance mods are popular in the Java community, but download them only from official or trusted project pages. A mod that promises huge gains from an unknown source is not worth the risk. Keep backups of your worlds before changing mods.",
        ],
        callout: {
          type: "warning",
          title: "Download from trusted sources",
          body: "Minecraft mods run code on your computer. Use well-known project pages and avoid random download mirrors or executables.",
        },
      },
      {
        id: "bedrock-and-general",
        heading: "Bedrock and general troubleshooting",
        paragraphs: [
          "On Bedrock, render distance and fancy graphics are the first settings to test. On Windows, update your graphics driver and close background applications that may be using the GPU. On consoles, check whether the world size or a large build is the limiting factor.",
          "If the game stutters rather than running at a consistently low frame rate, look at memory usage, storage speed, and background processes. A stable lower frame rate is often more comfortable than a high average with frequent hitches.",
        ],
        bullets: [
          "Update graphics drivers from the manufacturer.",
          "Close unnecessary background applications before benchmarking.",
          "Back up worlds before changing versions or adding mods.",
          "Test in a new world to see whether a specific build is the problem.",
        ],
      },
    ],
    tags: ["performance", "settings", "fps", "java", "bedrock", "mods"],
    featured: false,
  },
  {
    slug: "red-dead-redemption-2-chapter-two",
    title: "Red Dead Redemption 2: Slowing Down in Chapter 2",
    gameSlug: "red-dead-redemption-2",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Why the early camp chapter is the best time to learn the systems, upgrade the camp, and build a routine before the story accelerates.",
    intro:
      "Red Dead Redemption 2 is a game about pace. Chapter 2 gives you a camp, a horse, and enough freedom to learn the systems before the story starts pulling you in different directions. This guide is spoiler-light and focuses on making that chapter work for you.",
    updatedAt: "2026-10-06",
    author: EDITOR,
    sections: [
      {
        id: "learn-the-camp",
        heading: "The camp is a tutorial disguised as a home",
        paragraphs: [
          "The camp is more than a place to sleep. It is where you donate supplies, upgrade amenities, craft satchels, and talk to the people who make up the gang. Spend a little time there before rushing into the next mission.",
          "Talk to the characters around the campfire and in the wagons. Some of the best writing in the game happens in these quiet conversations, and they give context to the main story without forcing it on you.",
        ],
        callout: {
          type: "tip",
          title: "Donate before you sell",
          body: "The camp needs supplies, and donating pelts and food contributes to the group's wellbeing. Selling everything to a butcher is sometimes the right call, but keep the camp in mind.",
        },
      },
      {
        id: "upgrade-the-camp",
        heading: "Upgrade the camp early",
        paragraphs: [
          "The camp ledger lets you improve provisions, medicine, ammunition, and living quarters. These upgrades make everyday life easier, and some unlock useful conveniences. Check the ledger after a few missions and spend what you can.",
          "Do not feel obligated to buy every upgrade immediately. Prioritize the ones that match how you play. If you are constantly low on supplies, invest in the relevant camp upgrade before buying another cosmetic item.",
        ],
        bullets: [
          "Check the ledger regularly rather than hoarding camp funds.",
          "Improve supplies if you are often low on food or ammo.",
          "Upgrade living quarters for comfort and camp morale.",
          "Save money for horse care and weapon maintenance as well.",
        ],
      },
      {
        id: "hunt-and-craft",
        heading: "Hunt and craft for the satchel",
        paragraphs: [
          "Hunting is a core system, not a side activity. Perfect pelts can be donated to Pearson for camp upgrades and used to craft improved satchels. A larger satchel means you can carry more of everything, which makes exploration less frustrating.",
          "Use the right weapon for the animal, aim for a clean kill, and skin the carcass promptly. Study animals when you can to learn their quality and preferred habitat. The compendium is a useful reference, not just a checklist.",
        ],
        callout: {
          type: "note",
          title: "Horse care matters",
          body: "Feed, brush, and calm your horse regularly. A well-bonded horse responds better and is less likely to panic in dangerous situations.",
        },
      },
      {
        id: "dont-fast-travel-everywhere",
        heading: "Don't fast-travel everywhere",
        paragraphs: [
          "Fast travel is convenient, but the world is where the game's best moments happen. Random encounters, stranger missions, and small environmental details rarely appear on the map. Riding between destinations is part of the experience.",
          "That said, if you have limited time, use the tools the game gives you. There is no wrong way to play, and a shorter session is better than skipping the game entirely because the travel feels too slow.",
        ],
      },
    ],
    tags: ["beginner", "chapter 2", "camp", "hunting", "satchel"],
    featured: true,
  },
  {
    slug: "red-dead-redemption-2-horses-hunting-camp",
    title: "Red Dead Redemption 2: Horses, Hunting, and Camp Essentials",
    gameSlug: "red-dead-redemption-2",
    category: "Tips & Tricks",
    level: "All levels",
    excerpt:
      "Practical habits for horse bonding, clean hunting, and keeping the camp supplied without turning the game into a chore.",
    intro:
      "Red Dead Redemption 2 rewards routines. A well-cared-for horse, a clean hunting shot, and a camp that has what it needs make the whole game feel smoother. This guide collects the habits that matter most and explains why they work.",
    updatedAt: "2026-09-25",
    author: EDITOR,
    sections: [
      {
        id: "horse-bonding",
        heading: "Horse bonding is a relationship",
        paragraphs: [
          "Your horse is not a vehicle. Feeding, brushing, calming, and hitching it all build a bond that affects how it behaves. A bonded horse is easier to control and less likely to panic when predators or gunfire appear.",
          "Visit the stable when you can, keep your horse clean, and carry horse care items. If your horse runs off during a fight, whistling from a safe distance is usually better than chasing it into more danger.",
        ],
        bullets: [
          "Feed and brush your horse regularly.",
          "Calm it when it becomes agitated.",
          "Hitch it at camp instead of leaving it in the open.",
          "Use the stable to manage multiple horses and saddles.",
        ],
      },
      {
        id: "choose-the-right-horse",
        heading: "Pick the horse that suits the job",
        paragraphs: [
          "Horses have different stats and temperaments. Race horses are fast, war horses are steadier in combat, and work horses are reliable all-rounders. A perfect horse matters less than a horse you are comfortable riding.",
          "Do not sell a horse just because a guide ranks another one higher. Bonding takes time, and a familiar horse with good care is often more useful than an unfamiliar upgrade.",
        ],
        callout: {
          type: "tip",
          title: "Keep a spare",
          body: "If you can afford it, stable a second horse. Losing your main horse in a bad situation hurts more when you have no backup.",
        },
      },
      {
        id: "hunt-clean",
        heading: "Hunt clean",
        paragraphs: [
          "A perfect pelt starts with the right weapon and a clean shot. Study the animal, aim for a vital area, and avoid firing more shots than necessary. Damaged pelts are worth less and cannot be used for every crafting recipe.",
          "Use bait and cover when appropriate, and pay attention to the wind. Some animals are more skittish than others. If a hunt goes wrong, move on; the world has plenty of wildlife.",
        ],
        bullets: [
          "Use a weapon suited to the animal's size.",
          "Aim for a clean, vital shot.",
          "Skin the animal promptly and store pelts properly.",
          "Donate useful pelts to camp instead of selling every one.",
        ],
      },
      {
        id: "camp-chores",
        heading: "Camp chores are worth doing",
        paragraphs: [
          "Chopping wood, carrying supplies, and donating food all contribute to camp morale and honor. They are small tasks, but they make the camp feel like a place people live rather than a menu.",
          "If you are role-playing a specific kind of Arthur, camp behavior is one of the ways the game lets you express it. Being useful around camp does not lock you out of a rougher playstyle; it just gives the character more texture.",
        ],
        callout: {
          type: "note",
          title: "Honor is not a simple meter",
          body: "The game judges actions in context. Camp chores and daily interactions matter, but they are only one part of how honor and reputation develop.",
        },
      },
    ],
    tags: ["horses", "hunting", "camp", "honor", "tips"],
    featured: false,
  },
  {
    slug: "starfield-first-ten-hours",
    title: "Starfield for New Players: The First Ten Hours",
    gameSlug: "starfield",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A spoiler-light route through the opening hours: pick a background, follow the main thread, and build a ship-and-cargo routine before chasing every marker.",
    intro:
      "Starfield opens with a character creator, a ship, and a galaxy full of optional systems. The first ten hours are less about seeing everything and more about learning which parts of the sandbox you actually enjoy. This guide keeps story spoilers light and focuses on durable habits.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "choose-a-background",
        heading: "Choose a background, not a destiny",
        paragraphs: [
          "Your background gives you three starting skills and some dialogue flavor, but it does not lock you into a class. You can learn almost any skill later, and your weapon choices matter more than the label on your character sheet.",
          "Pick a combat family you want to learn first and put early skill points into it. A focused start makes the opening fights less frustrating and gives you a clear reason to experiment later.",
        ],
        bullets: [
          "Combat skills such as Ballistics, Lasers, Pistol Certification, and Rifle Certification.",
          "Ship skills such as Piloting and Targeting Systems.",
          "Utility skills such as Security, Persuasion, and Surveying.",
        ],
        callout: {
          type: "tip",
          title: "Traits are optional",
          body: "Traits add role-play constraints and bonuses, but none are required. Choose ones you will enjoy living with rather than treating the list as a difficulty setting.",
        },
      },
      {
        id: "follow-the-main-thread",
        heading: "Follow the main thread until the galaxy opens",
        paragraphs: [
          "Starfield's main quest introduces Constellation, the ship interface, and several companions. It also unlocks tools that make the rest of the game easier to read. Rushing away from it too early can leave you with a ship and a map but very little context.",
          "This is not a demand to finish the story first. Follow the thread until the game stops explaining new systems, then start taking detours. The galaxy is more interesting when you know what your ship can actually do.",
        ],
      },
      {
        id: "build-a-light-routine",
        heading: "Build a light routine before an empire",
        paragraphs: [
          "Early Starfield is about keeping your ship and inventory usable. Sell surplus gear, keep a small stock of medical items, and avoid filling every cargo slot with resources you are not using. A lighter ship is easier to manage and cheaper to upgrade.",
          "Outposts and large-scale resource chains can wait. They are a meaningful part of the game, but they demand skill points and attention that are better spent learning combat, piloting, and exploration first.",
        ],
        bullets: [
          "Keep one home base for storage instead of scattering items across the map.",
          "Survey a planet when you are already there rather than making a special trip.",
          "Upgrade ship shields and weapons before cosmetic changes.",
        ],
        callout: {
          type: "warning",
          title: "Watch your cargo",
          body: "Cargo capacity is easy to fill and slow to manage. If you are constantly overencumbered, sell or store resources before starting a mission.",
        },
      },
      {
        id: "choose-a-session-goal",
        heading: "Decide what kind of session you are playing",
        paragraphs: [
          "Starfield can be a story game, a surveying game, a ship-building game, or a loot game. None of those is wrong, but trying to do all of them in one session often ends with a lot of flying and very little progress.",
          "Before you open the map, choose one goal: a mission, a planet survey, a ship upgrade, or a faction thread. Let the other icons wait. The Settled Systems are large enough that there will always be another detour.",
        ],
      },
    ],
    tags: ["beginner", "first hours", "backgrounds", "ships", "cargo", "exploration"],
    featured: false,
  },
  {
    slug: "hogwarts-legacy-first-term",
    title: "Hogwarts Legacy: A Spoiler-Light First Term",
    gameSlug: "hogwarts-legacy",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A practical start for new students: learn utility spells, keep gear manageable, and use the Room of Requirement without turning the game into a checklist.",
    intro:
      "Hogwarts Legacy gives players a castle, a Highlands, and a long list of optional distractions. The opening term is best spent learning how its systems connect: spells, gear traits, potions, and the Room of Requirement.",
    updatedAt: "2026-11-14",
    author: EDITOR,
    sections: [
      {
        id: "learn-spells-for-problems",
        heading: "Learn spells for problems, not only damage",
        paragraphs: [
          "Hogwarts Legacy's combat is built around combining control, damage, and utility. A damage spell alone is useful, but a levitation spell followed by a basic cast or a heavier attack often does more work.",
          "Utility spells also matter outside combat. They open doors, reveal hidden objects, and solve puzzles in the castle and the Highlands. Learn them when they appear instead of treating them as optional collectibles.",
        ],
        bullets: [
          "Control spells can hold enemies in place while you reposition.",
          "Damage spells are more effective when they follow a setup.",
          "Utility spells unlock exploration routes and hidden rooms.",
        ],
        callout: {
          type: "tip",
          title: "Practice in a safe space",
          body: "Use the training dummy in the Room of Requirement to test spell combinations without spending potions or healing items.",
        },
      },
      {
        id: "keep-gear-purposeful",
        heading: "Keep gear light and purposeful",
        paragraphs: [
          "Gear in Hogwarts Legacy is a stream of small upgrades rather than a single legendary set. Check the numbers, equip the best pieces you have, and sell or discard the rest. Carrying everything makes the menu harder to use without making you stronger.",
          "Traits and upgrades matter more as the game goes on. Visit the loom when you have a piece you expect to keep, and change your appearance freely; the transmog system lets you keep the look you want without sacrificing stats.",
        ],
      },
      {
        id: "room-of-requirement-base",
        heading: "Use the Room of Requirement as a base",
        paragraphs: [
          "The Room of Requirement becomes a useful base for potions, plants, and gear upgrades. It is easy to ignore while you are exploring, but a small stock of potions and combat plants can change a difficult fight.",
          "Invest in the stations you actually use. A fully built room is satisfying, but a modest setup that keeps you supplied is more useful in the first ten hours than a decorative space you never visit.",
        ],
      },
      {
        id: "explore-the-highlands",
        heading: "Explore the Highlands between story beats",
        paragraphs: [
          "The castle is the heart of the game, but the Highlands hold hamlets, caves, Merlin trials, and optional questlines. Treat them as palate cleansers between main assignments rather than a checklist to clear in one pass.",
          "Classes and assignments unlock spells and upgrades, so it is worth returning to school regularly. If you feel underpowered, check whether a class or assignment is waiting rather than grinding random camps.",
        ],
      },
    ],
    tags: ["beginner", "spells", "gear", "room of requirement", "exploration", "hogwarts"],
    featured: true,
  },
  {
    slug: "god-of-war-first-hours",
    title: "God of War: A Spoiler-Light Guide to the First Hours",
    gameSlug: "god-of-war",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Learn the combat rhythm, keep Atreus involved, and explore the Lake of Nine without losing the thread of the story.",
    intro:
      "God of War asks players to balance a close, deliberate combat system with a wide exploration loop. The first hours are a tutorial in both, and the game is more enjoyable when you treat them as connected rather than separate.",
    updatedAt: "2026-11-13",
    author: EDITOR,
    sections: [
      {
        id: "learn-the-shield",
        heading: "Learn the shield before the axe",
        paragraphs: [
          "Kratos can block, parry, dodge, and throw the Leviathan Axe, and the game expects you to use all of those options. Holding block is safer than ignoring defense, but a well-timed parry creates space and opens enemies to follow-up attacks.",
          "Watch the attack indicators and learn which moves cannot be blocked. When an enemy flashes the warning color, dodge instead of committing to a shield stance. The goal is not to avoid every hit; it is to stay in the fight without panicking.",
        ],
        bullets: [
          "Block ordinary attacks and parry when the timing is clear.",
          "Dodge attacks that cannot be blocked.",
          "Recall the axe when an enemy is out of reach or you need a ranged option.",
        ],
        callout: {
          type: "tip",
          title: "Use the full moveset",
          body: "Light attacks, heavy attacks, and the axe throw all have different recovery times. Experiment in the first arena instead of saving new moves for a boss.",
        },
      },
      {
        id: "use-atreus",
        heading: "Use Atreus constantly",
        paragraphs: [
          "Atreus is not a passive companion. His arrows can stun enemies, interrupt attacks, and apply elemental effects as his skills develop. Keeping him active gives you breathing room and adds damage without forcing you to close distance.",
          "Upgrade Atreus alongside Kratos. It is tempting to spend every resource on weapons and armor, but a useful companion makes more difference than a small stat increase.",
        ],
      },
      {
        id: "spend-xp-deliberately",
        heading: "Spend XP on tools you use",
        paragraphs: [
          "Skills and runic attacks are expensive. Pick a few that match your habits, practice them, and upgrade them before adding more options. A small toolkit you understand is stronger than a menu full of moves you never remember.",
          "Armor is a trade-off between stats and appearance, but it also carries enchantment slots and set bonuses. Do not sell or ignore gear just because it looks plain; check what it does.",
        ],
      },
      {
        id: "explore-lake-of-nine",
        heading: "Explore the Lake of Nine in loops",
        paragraphs: [
          "The Lake of Nine opens into optional islands, shores, and realms. It is designed to be revisited as your abilities improve, so do not treat every locked path as a failure. Mark it, finish a nearby objective, and come back later.",
          "Side content in God of War is not filler. Optional areas often contain upgrades, lore, and combat challenges that make the main path more manageable. Explore until you feel the pace dip, then return to the story.",
        ],
      },
    ],
    tags: ["beginner", "combat", "parry", "atreus", "exploration", "norse"],
    featured: true,
  },
  {
    slug: "sekiro-posture-and-deflection",
    title: "Sekiro: Posture, Deflection, and the First Real Wall",
    gameSlug: "sekiro-shadows-die-twice",
    category: "Tips & Tricks",
    level: "Intermediate",
    excerpt:
      "A practical explanation of the posture system, why aggression works, and how to practice deflection without turning every fight into a panic roll.",
    intro:
      "Sekiro is not a game about draining health bars slowly. It is a game about breaking posture, and posture is built through confident, rhythmic pressure. The first wall is usually not a stat check; it is a habit check.",
    updatedAt: "2026-11-12",
    author: EDITOR,
    sections: [
      {
        id: "health-and-posture",
        heading: "Health makes posture recovery slower",
        paragraphs: [
          "Sekiro's posture meter is the real health bar in most fights. A healthy enemy recovers posture quickly; a damaged enemy recovers slowly. Chip away at health when you can, then press the advantage before the meter resets.",
          "Stealth is part of that plan. Removing a sentry or a minion before a duel lets you focus on the real threat instead of fighting with your back to the room.",
        ],
      },
      {
        id: "deflect-the-rhythm",
        heading: "Deflect the rhythm, don't chase the animation",
        paragraphs: [
          "A deflection happens when you tap guard as an attack lands. Holding guard reduces damage, but it does not build enemy posture the way a perfect deflect does. The visual spark and sound are your confirmation that the timing worked.",
          "Learn the rhythm of a combo rather than reacting to every limb. Many enemies use delayed attacks specifically to catch players who dodge or guard too early.",
        ],
        callout: {
          type: "tip",
          title: "Use the training partner",
          body: "The training partner at the Dilapidated Temple lets you practice deflection and counters without risking a real fight. Spend a few minutes there before pushing into a new area.",
        },
      },
      {
        id: "attack-until-deflected",
        heading: "Attack until you are deflected",
        paragraphs: [
          "The safest offense is a conversation. Attack until the enemy deflects you, then switch to defense. When you deflect them back, resume attacking. This loop keeps pressure on their posture while giving you a readable cue to stop mashing.",
          "If you keep attacking after an enemy deflects, you will usually eat a counter. The sound and spark of their deflect are more important than your damage numbers.",
        ],
      },
      {
        id: "stealth-and-tools",
        heading: "Use stealth and tools to set the terms",
        paragraphs: [
          "Sekiro's prosthetics are answers to specific problems, not a replacement for fundamentals. Firecrackers can interrupt animals, shuriken can punish distant enemies, and the axe can break certain shields. Switch tools when a fight asks a different question.",
          "Do not save every item for a boss. Consumables and spirit emblems are there to be used. A fight you win with a tool is still a fight you learned.",
        ],
      },
    ],
    tags: ["posture", "deflection", "combat", "stealth", "prosthetics", "tips"],
    featured: false,
  },
  {
    slug: "skyrim-clean-start-2026",
    title: "Skyrim in 2026: A Clean Start Without the Overwhelm",
    gameSlug: "the-elder-scrolls-v-skyrim",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A durable starting plan for a fifteen-year-old RPG: choose a build, follow the early main quest, and resist the urge to join every faction at once.",
    intro:
      "Skyrim can still overwhelm new players because almost every direction leads to a quest, a dungeon, or a faction. The solution is not to see everything. It is to decide what kind of character you are playing and let the rest of the province wait.",
    updatedAt: "2026-11-11",
    author: EDITOR,
    sections: [
      {
        id: "choose-a-build-direction",
        heading: "Choose a build direction early",
        paragraphs: [
          "Skyrim does not force a class, but it does limit how quickly you can do everything. A character who splits points across every skill will feel weaker than one who invests in a coherent set.",
          "Pick a primary offense and a primary defense, then add utility as you go. Race and standing stone can support that plan, but they are less important than the perks you choose.",
        ],
        bullets: [
          "Warrior: one-handed or two-handed, heavy armor, smithing.",
          "Mage: destruction or conjuration, restoration, alteration.",
          "Thief: archery, sneak, light armor, alchemy.",
        ],
        callout: {
          type: "note",
          title: "Do not fear commitment",
          body: "Skyrim is flexible, but perk points are limited. A focused start is easier to correct than a build with no plan.",
        },
      },
      {
        id: "let-the-main-quest-teach-you",
        heading: "Let the main quest teach you the map",
        paragraphs: [
          "The early main quest moves you between Whiterun, the surrounding holds, and the first dragon encounters. It is a useful orientation course, not a commitment to finish the story immediately.",
          "Once you have shouts, a home base, and a sense of the map, branch out. The province is more manageable when you know which roads connect which holds.",
        ],
      },
      {
        id: "join-one-faction",
        heading: "Join one faction, not all of them",
        paragraphs: [
          "Skyrim's major guilds each have their own questline and tone. Trying to join all of them at once can leave you with a quest log full of conflicting loyalties and no clear sense of your character.",
          "Pick the faction that fits your build and role-play, finish a meaningful chunk of it, then decide whether another belongs to this character. The others will still be there in another playthrough.",
        ],
      },
      {
        id: "mod-lightly",
        heading: "Mod lightly at first",
        paragraphs: [
          "Skyrim's mod scene is one of its greatest strengths, but a first playthrough does not need a hundred plugins. Start with stability fixes, a UI mod, and perhaps one visual change you actually notice.",
          "Read requirements, check load order, and keep a clean save before adding anything large. Some mod setups affect achievements, and a broken save is more frustrating than a plain-looking game.",
        ],
      },
    ],
    tags: ["beginner", "builds", "factions", "mods", "skyrim", "2026"],
    featured: false,
  },
  {
    slug: "stardew-valley-first-season",
    title: "Stardew Valley: A Calm and Practical First Season",
    gameSlug: "stardew-valley",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A first-spring plan that avoids min-maxing: plant a manageable mix, save for tools, and leave room for the town to surprise you.",
    intro:
      "Stardew Valley can be played as a spreadsheet or as a quiet routine. A first farm works best somewhere in between: enough planning to avoid wasted days, enough slack to follow whatever the town puts in front of you.",
    updatedAt: "2026-11-10",
    author: EDITOR,
    sections: [
      {
        id: "plant-a-varied-crop-mix",
        heading: "Plant a small, varied crop mix",
        paragraphs: [
          "Your first spring is a test of energy and cash flow. A small plot you can water every day is better than a huge field that leaves you exhausted before noon. Start with a few parsnips, then add faster-selling crops as you learn the rhythm.",
          "Keep some gold for tool upgrades, seeds for the next harvest, and a buffer for festivals. Selling every crop immediately can leave you unable to reinvest when a better opportunity appears.",
        ],
        bullets: [
          "Water crops first thing in the morning.",
          "Leave time and energy for foraging, fishing, or the mine.",
          "Save one of each crop for the Community Center.",
        ],
        callout: {
          type: "tip",
          title: "Check the calendar",
          body: "Festivals and birthdays are easy to miss. Check the calendar near your house or in town so you do not spend a day wondering why the shops are closed.",
        },
      },
      {
        id: "rainy-days",
        heading: "Use rainy days for the mine and fishing",
        paragraphs: [
          "Rain waters your crops for you, which frees up energy and time. Those are good days for the mine, fishing, or gathering materials for upgrades.",
          "The mine is dangerous but useful. Bring food, clear one elevator level at a time, and leave before your health gets low. Ore and gems feed tools, crafting, and later goals.",
        ],
      },
      {
        id: "save-one-of-everything",
        heading: "Save one of everything",
        paragraphs: [
          "The Community Center asks for items across seasons, qualities, and categories. A simple chest system makes it much easier to complete bundles without scrambling at the end of a season.",
          "Keep one of each crop, forage item, fish, and mineral you are not using. You do not need to hoard everything, but a small reserve prevents a common first-year mistake.",
        ],
      },
      {
        id: "build-relationships",
        heading: "Build relationships with intent",
        paragraphs: [
          "Talking to villagers and giving gifts raises friendship over time. You do not need to optimize every conversation, but a weekly routine helps you see heart events and learn what each character cares about.",
          "Birthdays make gifts more valuable, and loved gifts are worth more than a random item from your bag. Keep a few universal favorites on hand, and let the rest develop naturally.",
        ],
      },
    ],
    tags: ["beginner", "first spring", "crops", "community center", "fishing", "relationships"],
    featured: false,
  },
  {
    slug: "hades-first-clears",
    title: "Hades for New Players: Building Momentum Between Runs",
    gameSlug: "hades",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A spoiler-light plan for the first clears: spend meta-currency with purpose, treat boons as a build, and stop treating every death as a setback.",
    intro:
      "Hades is built around repeated escape attempts, but a run is never wasted. The game gives you permanent upgrades, new conversation, and a better understanding of each chamber even when Zagreus dies. The opening hours are easiest when you learn which progress carries forward and which choices only matter for the current run.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "make-every-death-count",
        heading: "Make every death count",
        paragraphs: [
          "Darkness, Keys, Nectar, and other rare rewards persist after a run ends. Before you start another escape, visit the Mirror of Night and spend Darkness on upgrades that support the way you actually play. More health, extra dashes, and death defiance are rarely exciting, but they buy the time needed to learn a fight.",
          "Keys unlock new weapons and Mirror talents. Nectar builds relationships and eventually gives you keepsakes, which are one of the most reliable ways to steer a run toward the gods or bonuses you want. Talk to everyone in the House between attempts; the story only moves when you do.",
        ],
        bullets: [
          "Spend Darkness before starting a new run instead of hoarding it.",
          "Unlock every weapon before chasing expensive weapon aspects.",
          "Give Nectar deliberately to characters whose keepsakes fit your plan.",
          "Check the Fated List and the House contractor for long-term goals.",
        ],
        callout: {
          type: "tip",
          title: "Death is the tutorial",
          body: "Early deaths teach enemy patterns, boss timing, and boon combinations. You are not losing progress when you lose a run; you are collecting information for the next one.",
        },
      },
      {
        id: "build-around-slots",
        heading: "Build around slots, not a single favorite boon",
        paragraphs: [
          "Most gods offer boons for your attack, special, cast, dash, and call. A strong run usually has a clear primary damage source and a few supporting effects rather than one rare boon carrying everything. Read what each slot does before accepting a choice, especially when a boon changes your attack in a way you do not enjoy.",
          "Rarity and level matter, but fit matters more. A common boon that supports your weapon's rhythm can outperform a heroic boon that pulls you into a playstyle you are not equipped to use. Use keepsakes to target a god you need, then switch keepsakes once the core of the build is in place.",
        ],
        callout: {
          type: "warning",
          title: "Do not chase every god",
          body: "Splitting your build across too many effects can leave you with several weak options. Decide what your main attack and special are doing, then take boons that make those actions better.",
        },
      },
      {
        id: "choose-doors-like-a-route",
        heading: "Choose doors like a route",
        paragraphs: [
          "Each chamber reward is a choice about the next few minutes. Darkness and Gems help long-term progression, but a Daedalus Hammer can transform your weapon and a Pom of Power can make your most important boon stronger. Health, money, and Charon shop visits are all part of the same decision.",
          "If a run is going badly, prioritize survivability and information. If it is going well, take the risk that makes the build stronger. The best door is not always the rarest reward; it is the one that answers the problem in front of you.",
        ],
        bullets: [
          "Take a Daedalus Hammer when your weapon still has room to improve.",
          "Use Poms on your main damage boon, not a utility effect.",
          "Visit Charon when you need health, boons, or a run-saving item.",
          "Treat Chaos gates as optional risks, not mandatory detours.",
        ],
      },
      {
        id: "learn-the-fight-rhythm",
        heading: "Learn the rhythm, then use the settings",
        paragraphs: [
          "Hades rewards movement more than standing still. Dash through attacks instead of away from them, use your cast to control space, and deal with the enemy that is actually threatening you rather than the one closest to the cursor. Boss fights become readable when you stop trying to win the damage race.",
          "If the action is still overwhelming, God Mode is a built-in accessibility option. It reduces incoming damage and becomes more forgiving after each failed run. Using it does not invalidate the story or the achievement of learning the game.",
        ],
        callout: {
          type: "note",
          title: "God Mode is not a cheat",
          body: "It is a supported difficulty option in the settings. Turn it on if you want to experience the story and systems without fighting the same wall for hours.",
        },
      },
    ],
    tags: ["beginner", "roguelike", "boons", "mirror of night", "god mode", "runs"],
    featured: true,
  },
  {
    slug: "hollow-knight-first-descent",
    title: "Hollow Knight Beginner's Guide: The First Descent",
    gameSlug: "hollow-knight",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "How to start Hallownest without getting lost: buy the map, spend your geo, learn the nail, and treat backtracking as part of the journey.",
    intro:
      "Hollow Knight does not hold your hand. It drops you into a ruined kingdom with a short sword, a vague sense of direction, and enemies that hit harder than they first appear. The opening hours are manageable if you build a few habits: map first, upgrades second, and curiosity with a return plan.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "map-before-adventure",
        heading: "Buy the map, then learn the map",
        paragraphs: [
          "Your first major purchase should make exploration legible. Find Iselda in Dirtmouth after meeting Cornifer, buy the map for the area you are exploring, and pick up the quill so you can update it yourself. Map pins are optional, but they make benches, stag stations, and unfinished routes easier to remember.",
          "A bench is more than a save point. Sitting restores health and respawns enemies, which means it is also a decision about when to reset a dangerous room. Use benches as anchors and explore outward from them rather than pushing deeper with no plan to return.",
        ],
        bullets: [
          "Buy area maps and the quill early.",
          "Sit on benches to save, heal, and reset a room.",
          "Use the Stag Stations to shorten long return trips.",
          "Mark a suspicious route and come back when you have the right ability.",
        ],
        callout: {
          type: "tip",
          title: "Backtracking is progress",
          body: "A dead end often means you are missing a movement ability, a key, or a different entrance. Leave a mental note and keep exploring; Hallownest is designed to loop back on itself.",
        },
      },
      {
        id: "spend-geo-before-you-lose-it",
        heading: "Spend geo before you lose it",
        paragraphs: [
          "Geo is easy to hoard and easy to lose. When you die, your shade carries your dropped geo, and you have to defeat it to recover the money. That is a fair system, but it punishes carrying a huge pile into an unknown area.",
          "Spend geo on nail upgrades, charm notches, maps, and useful charms before a risky expedition. A stronger nail shortens every fight, and extra charm notches make your build more flexible. Do not save for a distant luxury while your basic tools remain weak.",
        ],
        callout: {
          type: "warning",
          title: "Do not fight your shade while panicked",
          body: "The shade uses your own abilities and can catch you off guard. Clear nearby enemies first, approach with full health, and remember that the geo is not worth dying twice for.",
        },
      },
      {
        id: "combat-is-space-and-timing",
        heading: "Combat is space and timing",
        paragraphs: [
          "The nail has a short reach, so the safest attack is often a quick hit followed by a step back. Learn to pogo off enemies and hazards by striking downward, and use spells when a fight needs burst damage or range. Focusing soul to heal takes time; create space before you commit to it.",
          "Charms let you bend the rules, but they cannot replace fundamentals. A charm that increases nail range or spell damage is only useful if you are already comfortable with the underlying action. Swap charms for the problem in front of you instead of building one universal loadout.",
        ],
        bullets: [
          "Strike and reposition instead of trading hits.",
          "Use downward slashes to cross gaps and bounce off enemies.",
          "Spend soul on spells when healing would be too slow.",
          "Change charms for bosses, exploration, and platforming.",
        ],
      },
      {
        id: "choose-a-first-route",
        heading: "Choose a first route without rushing",
        paragraphs: [
          "The Forgotten Crossroads are a good place to learn the game's vocabulary before pushing into Greenpath. Follow the obvious paths, talk to the characters you meet, and pick up the movement ability the area is quietly teaching you to use.",
          "When a region starts feeling too dangerous, leave. Hollow Knight does not scale enemies to your level, so the correct answer to a wall is often a different route, a new upgrade, or a return trip with more health. The map is large enough that pride is a bad navigation strategy.",
        ],
        callout: {
          type: "note",
          title: "The story is in the silence",
          body: "Most of Hallownest's history is told through environments, item descriptions, and the few NPCs who speak. Slow down in new rooms; the details are the lore.",
        },
      },
    ],
    tags: ["beginner", "hallownest", "maps", "geo", "nail", "charms", "metroidvania"],
    featured: true,
  },
  {
    slug: "disco-elysium-first-case",
    title: "Disco Elysium: Starting the Case Without Breaking It",
    gameSlug: "disco-elysium",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A spoiler-light introduction to skills, checks, thoughts, and survival: build a detective with a point of view, and let failure do some of the writing.",
    intro:
      "Disco Elysium can look like a conventional detective RPG until the first skill starts arguing with you. There is no combat, no party management, and no obvious correct build. The opening hours are about learning how the detective's mind works and accepting that a failed check is often more interesting than a successful one.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "pick-a-signature-skill",
        heading: "Pick a signature skill, not a perfect build",
        paragraphs: [
          "Intellect, Psyche, Physique, and Motorics each contain six skills. Your signature skill starts higher and shapes how often that voice speaks. A detective with high Inland Empire will experience Martinaise differently from one with high Logic or Authority, even when they investigate the same case.",
          "Do not spread points evenly just to pass every check. A focused build creates a character with blind spots, and those blind spots are part of the role-play. You can raise skills later, wear clothing that changes them, and use thoughts to reshape your strengths.",
        ],
        bullets: [
          "Choose a signature skill that matches the detective you want to play.",
          "Invest in two or three related skills rather than all 24.",
          "Use clothing as a temporary skill tool, not just fashion.",
          "Read what each skill voice says about the world and about you.",
        ],
        callout: {
          type: "tip",
          title: "A failed check is content",
          body: "Disco Elysium often gives you something more revealing when you fail. Do not reload every white check; let the detective be bad at something and see where it leads.",
        },
      },
      {
        id: "checks-are-branches",
        heading: "Treat checks as story branches",
        paragraphs: [
          "White checks can often be retried after you improve the relevant skill or learn something new. Red checks are one-time opportunities. Before a risky red check, make a manual save if you care about the outcome, but resist the urge to save-scum every conversation.",
          "The game's writing is built to absorb failure. A missed clue can close one route and open another, and a humiliating answer can reveal more about the detective than a clean success. Think of checks as branches in a conversation, not as locks on the real content.",
        ],
        callout: {
          type: "warning",
          title: "Health and morale are real",
          body: "The detective can be taken out by physical damage or morale loss during dialogue. Carry healing items, keep an eye on both meters, and do not start a dangerous conversation with an empty tank.",
        },
      },
      {
        id: "keep-the-case-moving",
        heading: "Keep the case moving without rushing it",
        paragraphs: [
          "Talk to everyone, read the tasks in your journal, and revisit people after major discoveries. Disco Elysium rewards attention to ordinary details: a pair of boots, a ledger, a song lyric, or the way someone avoids a question. The case advances through accumulation, not through a single action sequence.",
          "Time passes as you talk and explore. Some events are tied to the day, so it is worth checking in with key characters and locations rather than wandering without purpose. You do not need to see everything in one playthrough; the game is designed to support different detectives and different omissions.",
        ],
        bullets: [
          "Read the journal and keep track of active tasks.",
          "Revisit NPCs after discoveries or time changes.",
          "Internalize thoughts that fit your character, not just useful bonuses.",
          "Leave some side content for a second playthrough.",
        ],
      },
      {
        id: "let-the-detective-be-a-person",
        heading: "Let the detective be a person",
        paragraphs: [
          "The game's political and personal identities are not a menu of correct answers. Your detective can be a believer, a cynic, a disaster, or something harder to name. The story works best when you commit to a point of view and let the consequences accumulate.",
          "You will not pass every check or solve every problem. That is not a failure of the build; it is the premise. Disco Elysium is less interested in whether you are a good detective than in what kind of person you become while trying to be one.",
        ],
        callout: {
          type: "note",
          title: "No combat, still dangerous",
          body: "The absence of a battle system does not make the game safe. Words, memories, and bad decisions can hurt the detective just as effectively.",
        },
      },
    ],
    tags: ["beginner", "skills", "checks", "thought cabinet", "revachol", "role play"],
    featured: true,
  },
  {
    slug: "fallout-new-vegas-goodsprings-start",
    title: "Fallout: New Vegas: Leaving Goodsprings Without Missing the Point",
    gameSlug: "fallout-new-vegas",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A practical start for a fifteen-year-old RPG: build a courier with opinions, take the road seriously, and understand reputation before choosing a faction.",
    intro:
      "Fallout: New Vegas opens with a gunshot, a tutorial, and a desert full of directions. The game is old enough that some of its rough edges are part of the experience, but its core ideas still hold up: your skills decide what you can say and do, and every major faction has a version of the future it wants you to accept.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "build-for-your-answers",
        heading: "Build for the way you solve problems",
        paragraphs: [
          "New Vegas uses SPECIAL attributes, tagged skills, and skill points to define a courier. Combat is only one path. Speech, Barter, Lockpick, Science, Repair, and Medicine all open dialogue options, alternate routes, and better rewards. A character who can talk their way out of a fight is not missing the game.",
          "Pick a primary combat skill and one or two utility skills that match your curiosity. Do not ignore Speech entirely unless you are deliberately playing a silent problem-solver. The game frequently asks who your courier is, and the answer is often a skill check.",
        ],
        bullets: [
          "Choose a primary weapon skill: Guns, Energy Weapons, Melee, or Unarmed.",
          "Add Speech or Barter if you want more diplomatic routes.",
          "Lockpick and Science open doors, terminals, and optional caches.",
          "Repair and Medicine reduce the cost of keeping yourself alive.",
        ],
        callout: {
          type: "tip",
          title: "Specialize, then branch",
          body: "A courier who is decent at everything will struggle with the game's harder checks. Build a clear strength first, then add utility as the Mojave demands it.",
        },
      },
      {
        id: "take-the-road-seriously",
        heading: "Take the road out of Goodsprings seriously",
        paragraphs: [
          "The route south through Primm, the Mojave Outpost, Nipton, and Novac is a guided introduction to the game's factions and dangers. You can try to head straight for the Strip, but the wasteland is not scaled to your level and the trip will test whether you understand its economies of ammo and health.",
          "Use the early towns to learn how weapon condition, ammo types, and companion commands work. Talk to people before accepting a job for a faction, and pay attention to reputation messages. New Vegas tracks how groups feel about you, not just whether you are generally good or evil.",
        ],
        callout: {
          type: "warning",
          title: "Reputation is not a morality meter",
          body: "Helping one group can make another group suspicious. That is not a bug. Decide which loyalties your courier can live with, and keep a save before a major faction decision.",
        },
      },
      {
        id: "maintain-your-gear",
        heading: "Maintain your gear like it matters",
        paragraphs: [
          "Weapons degrade with use, and a damaged weapon is less accurate and less effective. Repair kits, duplicate weapons, and merchants keep your main tools working. Ammo types add another layer: armor-piercing rounds, hollow points, and specialty ammunition all change how a fight plays out.",
          "Carry food, water, and healing items even if you are not playing Hardcore mode. The desert is long, and a courier who runs out of supplies between settlements has to make choices that a prepared courier avoids.",
        ],
        bullets: [
          "Repair your main weapon before a long expedition.",
          "Carry a backup that uses different ammo.",
          "Use specialty ammunition for armored or dangerous enemies.",
          "Sell excess gear instead of carrying everything you find.",
        ],
      },
      {
        id: "choose-a-future-deliberately",
        heading: "Choose a future deliberately",
        paragraphs: [
          "The NCR, Caesar's Legion, Mr. House, and an independent Vegas all offer different answers to the same question: who gets to decide what happens next? Each path has costs, and the game is strongest when you understand those costs before committing.",
          "You do not need to pick a side immediately. Do quests, listen to arguments, and notice how each faction treats the people who live in the Mojave. When the story forces a choice, make it as the courier you have been playing, not as a completionist trying to keep every door open.",
        ],
        callout: {
          type: "note",
          title: "Old game, new warnings",
          body: "New Vegas is a large, old RPG with known stability quirks. Save often, keep backup saves, and treat community patches as optional tools rather than required downloads.",
        },
      },
    ],
    tags: ["beginner", "goodsprings", "reputation", "factions", "speech", "mojave"],
    featured: true,
  },
  {
    slug: "nier-automata-route-a-start",
    title: "NieR:Automata: A Spoiler-Light Start Through Route A",
    gameSlug: "nier-automata",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "How to start the war without rushing the story: learn the combat loop, use chips with intent, and understand why the first credits are only a curtain.",
    intro:
      "NieR:Automata begins as a stylish action game about androids fighting machines, then keeps changing the shape of the story. The opening hours are easier if you learn the combat vocabulary, treat saves as precious, and accept that the first ending is not the whole game.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "learn-the-combat-loop",
        heading: "Learn the combat loop before optimizing it",
        paragraphs: [
          "Combat uses light attacks, heavy attacks, a pod, and a dodge with a generous window. The most important habit is to keep moving and cancel attacks into a dodge when an enemy winds up. Weapon sets can be swapped on the fly, and different weapon types change reach, speed, and combo routes.",
          "You do not need a perfect combo to finish Route A. Learn a few reliable strings, use the pod for chip damage and crowd control, and practice dodging through attacks rather than running away from them.",
        ],
        bullets: [
          "Equip two weapons and switch sets when a fight changes shape.",
          "Use the pod's ranged attack while closing distance.",
          "Dodge through attacks and punish the recovery.",
          "Lock on when a fight becomes visually crowded.",
        ],
      },
      {
        id: "chips-are-the-build",
        heading: "Chips are the build",
        paragraphs: [
          "Plug-in chips determine much of your combat power and survivability. Damage, defense, movement, healing, and even automatic assistance all compete for limited capacity. Fuse duplicates to make stronger chips, and sell or ignore chips that do not fit your approach.",
          "Auto chips are a supported accessibility feature, not a lesser way to play. If you want to focus on exploration and story, they can handle parts of combat while you learn the rest. Higher difficulties remove some assistance, so check the difficulty description before committing.",
        ],
        callout: {
          type: "tip",
          title: "Keep a balanced chip set",
          body: "Offense is satisfying, but a little defense and healing often makes the difference between a clean fight and a long walk back from the last save.",
        },
      },
      {
        id: "the-first-credits-are-not-the-end",
        heading: "The first credits are not the end",
        paragraphs: [
          "NieR:Automata is structured around multiple routes and perspectives. Finishing the first route unlocks another, and the later route changes how you understand earlier events. Do not stop at the first set of credits or assume you have seen the whole story.",
          "The game will eventually offer chapter select and other tools for revisiting content. That makes it easier to complete side material later, but it does not make the first playthrough disposable. Pay attention the first time; the game is designed to be reread.",
        ],
        callout: {
          type: "note",
          title: "Spoiler-light on purpose",
          body: "This guide avoids naming major reveals or ending outcomes. The route structure itself is part of the game's design, not a secret to hide from new players.",
        },
      },
      {
        id: "protect-your-save",
        heading: "Protect your save and your time",
        paragraphs: [
          "Save manually when you can, keep more than one slot, and do not treat autosaves as a safety net. The game has a late, optional choice that can erase save data; if that possibility matters to you, back up your save before making it.",
          "Side quests are not filler. They are where the game's machines, androids, and ordinary people get to complicate the war. Take detours, read the requests, and let the world slow down between story missions.",
        ],
        bullets: [
          "Save manually before entering a new area or major encounter.",
          "Keep a backup save before the final stretch.",
          "Do side quests when they appear; some are time-sensitive.",
          "Use chapter select later to revisit missed content, not to erase your first experience.",
        ],
        callout: {
          type: "warning",
          title: "The save warning is real",
          body: "Do not make a permanent choice with your only save file. Back up your data before the game asks you to make an irreversible decision.",
        },
      },
    ],
    tags: ["beginner", "route a", "combat", "chips", "multiple endings", "save data"],
    featured: true,
  },
  {
    slug: "resident-evil-4-remake-first-hours",
    title: "Resident Evil 4 Remake: The First Hours, Combat, and Inventory",
    gameSlug: "resident-evil-4",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A practical opening for the village: aim to stagger, treat the attaché case as a budget, and stop treating the knife like a permanent tool.",
    intro:
      "Resident Evil 4 is a survival-horror game dressed as an action game. Leon can shoot, parry, and kick his way out of trouble, but every one of those actions spends a resource. The first hours are about learning which resource to spend and when to run.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "aim-to-stagger",
        heading: "Aim to stagger, not just to kill",
        paragraphs: [
          "A headshot or a shot to the knee can make an enemy stumble, opening a prompt for a melee follow-up. That melee hit saves ammunition, creates space, and can knock down nearby enemies. Aim deliberately instead of emptying a magazine into the nearest body.",
          "The knife is part of the combat loop, not just a stealth tool. It can parry certain attacks, finish downed enemies, and break free from grabs, but it has limited durability. Use it to prevent damage and save bullets; do not spend it on every corpse.",
        ],
        bullets: [
          "Aim for heads and knees to create melee openings.",
          "Use the knife to parry, escape grabs, and finish stunned enemies.",
          "Back away from groups instead of backing into a corner.",
          "Save heavy ammunition for enemies that resist small arms.",
        ],
        callout: {
          type: "tip",
          title: "Running is a valid tactic",
          body: "You are not required to kill every villager. If a fight is draining your resources, break line of sight and move toward the objective.",
        },
      },
      {
        id: "treat-the-case-as-a-budget",
        heading: "Treat the attaché case as a budget",
        paragraphs: [
          "Inventory space is limited, and crafting materials compete with healing items, ammo, and treasure. Keep a small buffer of each resource rather than hoarding a single type. Gunpowder and resources can be crafted into the ammunition you actually use.",
          "The merchant is part of the inventory plan. Upgrading a weapon you use is usually better than buying another weapon you will not fire. The case's size and organization matter too; keep frequently used items in predictable slots so you are not shuffling during a fight.",
        ],
        bullets: [
          "Craft ammo for your main weapon rather than every weapon.",
          "Carry at least one healing item before a new area.",
          "Sell treasure when you need space or upgrade money.",
          "Upgrade the weapons you actually use.",
        ],
        callout: {
          type: "warning",
          title: "Do not over-craft",
          body: "Crafting converts one resource into another. If you turn every material into handgun ammo, you may have nothing left for the fight that needs something heavier.",
        },
      },
      {
        id: "knife-and-space-are-resources",
        heading: "Knife and space are resources",
        paragraphs: [
          "The knife's durability changes how you approach stealth, parries, and finishing blows. Repair it when the merchant allows, and do not assume you can parry every attack forever. When the knife is low, prioritize distance and bullets.",
          "Space is the resource players forget. A doorway can funnel enemies, a table can buy a second, and a stairwell can turn a crowd into a line. Look for exits before you look for cover, and keep a route behind you.",
        ],
      },
      {
        id: "explore-with-a-reason",
        heading: "Explore with a reason",
        paragraphs: [
          "The village hides treasures, requests, and upgrades, but wandering without a plan can bleed your supplies. Check the map for side paths, complete merchant requests when they are nearby, and return to locked routes later when you have the right item.",
          "If the game is too tense, Assisted difficulty is a legitimate choice. It offers more generous aim assistance and resource behavior without removing the game's structure. The best difficulty is the one that keeps you playing.",
        ],
        callout: {
          type: "note",
          title: "Save rooms are breathing room",
          body: "Use save rooms to reorganize the case, check your weapons, and decide what you are actually prepared to carry into the next area.",
        },
      },
    ],
    tags: ["beginner", "village", "combat", "inventory", "knife", "resource management"],
    featured: true,
  },
  {
    slug: "gta-iv-liberty-city-start",
    title: "GTA IV for New Players: Finding Your Feet in Liberty City",
    gameSlug: "grand-theft-auto-iv",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A practical start for Niko's story: learn the weight of the cars, fight from cover, and treat Liberty City's friendships as part of the job.",
    intro:
      "Grand Theft Auto IV is a slower, heavier game than the later entries in the series. Cars take time to stop, gunfights punish standing in the open, and the story is built around Niko's relationships rather than a single rise to power. The opening hours are easier when you stop playing it like a modern arcade sandbox.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "drive-with-weight",
        heading: "Drive like the car has weight",
        paragraphs: [
          "Liberty City's vehicles have a strong sense of mass. Brake before a turn instead of during it, avoid slamming the handbrake at speed, and give yourself room to stop in traffic. The camera and handling take adjustment, especially if you are used to GTA V.",
          "For long trips, call a taxi. It is faster than learning every shortcut, and it keeps you from arriving at a mission with a damaged car. When you do drive, use the GPS line as a guide rather than a racing line; the city's grid is not always the quickest route.",
        ],
        bullets: [
          "Brake early and steer smoothly.",
          "Use taxis for long trips across the city.",
          "Keep a getaway car in reasonable condition before a mission.",
          "Check the minimap for police positions after a wanted level starts.",
        ],
        callout: {
          type: "tip",
          title: "The taxi is a fast-travel button",
          body: "Hail a taxi, choose a destination, and skip the ride if you have already seen the route. This is especially useful when a mission is on the other side of Liberty City.",
        },
      },
      {
        id: "fight-from-cover",
        heading: "Fight from cover, not in the open",
        paragraphs: [
          "Gunfights are built around cover, aim, and short bursts of movement. Use hard cover, lean out to take a shot, and move when an enemy flanks or reloads. Blind firing is a last resort; it wastes ammunition and rarely hits what you need.",
          "Keep your health and armor topped up before a mission. Body armor is not optional, and a visit to a hospital or a hot dog stand is cheaper than restarting a long shootout. The wanted system is persistent, so breaking line of sight and leaving the area is often smarter than fighting every officer.",
        ],
        callout: {
          type: "warning",
          title: "Do not treat every fight as a last stand",
          body: "If a mission goes sideways, retreat, heal, and re-engage from a better angle. The game gives you a city to use; it does not expect you to hold one piece of cover forever.",
        },
      },
      {
        id: "friends-and-favors",
        heading: "Keep your friends close, but not on a timer",
        paragraphs: [
          "Roman, Little Jacob, Brucie, and other contacts can offer useful perks through friendship. Those perks are real, but the phone calls and invitations can become a second job if you accept everything. Treat social plans as optional content, not a checklist that must be cleared before the next mission.",
          "Answer calls when you want the perk or the conversation, and let the rest wait. Relationships in GTA IV are part of the story's texture, but they are not a moral test. Your first priority is the mission rhythm that keeps the story moving.",
        ],
        bullets: [
          "Friendship can unlock useful services and discounts.",
          "Accept invitations when they fit your session, not every time the phone rings.",
          "Check your phone for mission messages after sleeping or saving.",
          "Do not spend all your money on clothes before buying armor.",
        ],
      },
      {
        id: "save-and-experiment",
        heading: "Save often and try the expansions later",
        paragraphs: [
          "GTA IV is an older PC release with some rough edges. Save after major missions, keep a manual save before expensive decisions, and do not assume the autosave has you covered. If a mission feels unstable because of a vehicle or a scripted chase, retry from a clean save rather than fighting a broken state.",
          "The Complete Edition includes The Lost and Damned and The Ballad of Gay Tony. Both are worth playing, but they are better as a change of perspective after the main story than as a detour in the middle of Niko's campaign. Finish one story, then let Liberty City show you another side.",
        ],
        callout: {
          type: "note",
          title: "Older game, older habits",
          body: "Manual saves, a full armor bar, and a reliable car solve more problems than heroics. Treat the city as a system and it becomes much less punishing.",
        },
      },
    ],
    tags: ["beginner", "liberty city", "niko bellic", "driving", "cover shooting", "rockstar"],
    featured: true,
  },
  {
    slug: "gta-v-story-mode-start",
    title: "GTA V Story Mode: A Practical Start for New Players",
    gameSlug: "grand-theft-auto-v",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A spoiler-light route through the opening hours: learn the three leads, plan heists instead of improvising them, and keep Story Mode separate from GTA Online.",
    intro:
      "Grand Theft Auto V can feel like several games at once: a character drama, a heist simulator, a driving sandbox, and a satirical tour of Los Santos. Story Mode is easiest to enjoy when you follow its structure instead of trying to complete every icon on the map before the first big job.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "learn-the-three-leads",
        heading: "Learn the three leads before chasing 100 percent",
        paragraphs: [
          "Michael, Franklin, and Trevor have different skills, homes, and social circles. The story switches between them for a reason. Pay attention to their special abilities and to the way missions use all three roles; that rhythm is the heart of the campaign.",
          "Do not try to max every character's stats in the opening hours. Let the story introduce their corners of the map, then spend money and time on the activities that fit the character you are playing. The game gives you plenty of room to come back.",
        ],
        bullets: [
          "Switch characters between missions to hear different conversations and see different parts of the city.",
          "Use each character's special ability when a chase or shootout starts to go wrong.",
          "Keep a weapon loadout that suits your usual range.",
          "Do not spend all your money on cosmetic upgrades before a heist.",
        ],
        callout: {
          type: "tip",
          title: "The map is not a to-do list",
          body: "Los Santos is full of side activities, but the main story already moves you around the map. Follow the narrative first and let optional content fill the gaps later.",
        },
      },
      {
        id: "plan-the-heists",
        heading: "Treat heists as plans, not just shootouts",
        paragraphs: [
          "Heists ask you to choose an approach and a crew. Cheaper crew members may take a smaller cut, but their performance can change how the job unfolds. Read the setup text before committing; the game usually tells you what each choice buys you.",
          "During a heist, follow the prompts and use the character you are controlling rather than trying to do every job yourself. The game is designed around switching roles, and a plan that fits the crew is more reliable than one that assumes everyone is interchangeable.",
        ],
        callout: {
          type: "warning",
          title: "Do not judge every crew member by price",
          body: "A cheap specialist can be a false economy if their skill does not match the role. Balance cost against competence, especially on the jobs that matter.",
        },
      },
      {
        id: "spend-money-with-a-plan",
        heading: "Spend money with a plan",
        paragraphs: [
          "Story Mode's economy is generous compared with GTA Online. Buy armor, ammunition, and a reliable vehicle before a major mission, then consider property and businesses when the story slows down. Properties generate income and side missions, but they are not required to finish the campaign.",
          "Do not buy every weapon in the shop just because you can. Carry the tools you use, keep enough money for heist prep, and leave the exotic purchases for after the main story if you are curious. The stock market is a separate game; treat it as optional and risky.",
        ],
        bullets: [
          "Keep armor and health items stocked before a mission.",
          "Upgrade the vehicles you actually drive.",
          "Use property income for long-term purchases, not impulse buys.",
          "Save before a major investment or a heist commitment.",
        ],
      },
      {
        id: "story-and-online",
        heading: "Keep Story Mode and GTA Online separate",
        paragraphs: [
          "GTA Online is a different economy, progression track, and social space. Your Story Mode money and properties do not carry over, and the online version expects different habits: public sessions, co-op jobs, and a much longer grind.",
          "If you want the single-player story, start there and ignore the online prompts for now. If you want to try GTA Online later, treat it as its own game and check the current onboarding flow before spending real money. The two modes share a map, not a save file.",
        ],
        callout: {
          type: "note",
          title: "Cheats have a cost",
          body: "Story Mode cheat codes can change the experience and may block achievements while active. This hub does not list them; keep a clean save if achievements matter to you.",
        },
      },
    ],
    tags: ["beginner", "los santos", "story mode", "heists", "gta online", "rockstar"],
    featured: true,
  },
  {
    slug: "la-noire-crime-scene-basics",
    title: "L.A. Noire: Reading a Crime Scene Without Guessing",
    gameSlug: "la-noire",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "How to search for evidence, handle interrogations, and use intuition without turning every case into a save-scumming exercise.",
    intro:
      "L.A. Noire is less about shooting than about attention. A case can turn on a discarded receipt, a bruise, or a witness's hesitation. The game gives you tools to find those details, but it rarely points at the answer directly. The first few cases are a lesson in slowing down.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "search-the-scene",
        heading: "Search the scene, not the minimap",
        paragraphs: [
          "At a crime scene, walk the perimeter before touching the obvious clues. Cole will inspect objects when you approach them, and the notebook records what matters. Look for inconsistencies: a body in the wrong position, a missing item, a witness who knows too much.",
          "The game's audio and controller cues can help, but they are not a substitute for reading the scene. If you are playing with headphones, listen for the low musical sting that often signals a clue, then confirm what it is before moving on.",
        ],
        bullets: [
          "Walk the whole scene before leaving.",
          "Inspect objects from several angles when the prompt allows it.",
          "Read the notebook after a search; it connects evidence to questions.",
          "Do not chase every collectible during a case.",
        ],
        callout: {
          type: "tip",
          title: "Let the scene breathe",
          body: "Rushing to the next objective can skip dialogue and context. L.A. Noire rewards the detective who stands still for a few extra seconds.",
        },
      },
      {
        id: "interrogations-are-tests",
        heading: "Interrogations are evidence tests",
        paragraphs: [
          "Each interrogation response should follow from what you have found. If a witness says something that contradicts a piece of evidence, challenge it. If the evidence is incomplete, press for more detail instead of accusing. The game is asking whether you can connect the two.",
          "The labels differ by version: the original uses Truth, Doubt, and Lie, while later releases use Good Cop, Bad Cop, and Accuse. The underlying logic is the same. Match the response to the evidence, not to the tone you feel like using.",
        ],
        callout: {
          type: "warning",
          title: "Do not guess at a lie",
          body: "Accusing a witness requires evidence that proves the lie. If you do not have it, press the statement or move on and come back with more information.",
        },
      },
      {
        id: "driving-and-action",
        heading: "Driving and action are secondary",
        paragraphs: [
          "Chases and shootouts are part of the job, but L.A. Noire is not a cover shooter at heart. Use your partner's driving when the game offers it, keep your distance in a tail, and avoid damaging the car you may need later.",
          "In combat, take cover and aim for controlled shots. The game's health system is forgiving compared with modern action games, but a failed chase can still cost you evidence or a clean conclusion. If an action sequence goes badly, the story usually continues; you do not need a perfect run.",
        ],
        bullets: [
          "Let your partner drive when you want to review the case.",
          "Keep a safe distance during tailing sequences.",
          "Use cover before returning fire.",
          "Check the case file before starting a new sequence.",
        ],
      },
      {
        id: "use-intuition-sparingly",
        heading: "Use intuition without erasing the detective",
        paragraphs: [
          "Intuition points can remove a wrong response or reveal a clue. They are a safety net, not the main event. Save them for a question where you have a strong theory but cannot find the supporting evidence, rather than spending them on every uncertainty.",
          "The game is more interesting when you get some calls wrong. A bad accusation can close a line of inquiry or change how a partner sees you. If you want a clean case, use saves and intuition deliberately; if you want the story, let the mistakes stand.",
        ],
        callout: {
          type: "note",
          title: "Version differences matter",
          body: "L.A. Noire has been re-released with different control and interrogation labels. Check the on-screen prompts for your version rather than following a guide written for another edition.",
        },
      },
    ],
    tags: ["beginner", "detective", "interrogation", "evidence", "los angeles", "noir"],
    featured: true,
  },
  {
    slug: "yakuza-0-first-chapters",
    title: "Yakuza 0: Starting Two Crime Sagas at Once",
    gameSlug: "yakuza-0",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A practical start for Kiryu and Majima: learn both combat styles, spend money on abilities, and leave room for the city's strangest side stories.",
    intro:
      "Yakuza 0 begins with two protagonists in two cities, each with his own fighting style, problems, and nightlife. The game is generous with distractions, but its story is structured in chapters. The easiest way to start is to follow those chapters and treat the side content as a reward rather than a second job.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "follow-the-chapters",
        heading: "Follow the chapter structure",
        paragraphs: [
          "The game alternates between Kazuma Kiryu in Tokyo and Goro Majima in Osaka. Each chapter gives you a location, a problem, and a reason to explore. Finish the current thread before trying to max out both characters' side content; the story assumes you are paying attention to the city around you.",
          "The map is dense but not huge. Use the taxi to move between districts, check the objective marker, and talk to the people the chapter points you toward. If you wander into a high-level fight, leave and come back after upgrading.",
        ],
        bullets: [
          "Follow the main objective until a chapter opens up side content.",
          "Check both protagonists' upgrade menus when control switches.",
          "Use taxis to cross the city without wasting time.",
          "Save at phone booths before entering a long story sequence.",
        ],
        callout: {
          type: "tip",
          title: "The city is the tutorial",
          body: "Walking through the streets introduces restaurants, arcades, and substories. You do not have to sample everything, but the detours explain why the characters care about these places.",
        },
      },
      {
        id: "learn-both-fighting-styles",
        heading: "Learn both fighting styles",
        paragraphs: [
          "Kiryu and Majima each have multiple combat styles. Kiryu's Brawler, Rush, and Beast styles trade speed, mobility, and power differently; Majima's Thug, Slugger, and Breaker styles do the same with different rhythms. Switching styles mid-fight is part of the combat, not a menu formality.",
          "Do not ignore heat actions. They are flashy, but they also control groups and finish fights quickly. Learn the prompts for environmental heat actions and use them when a crowd starts surrounding you.",
        ],
        callout: {
          type: "warning",
          title: "Do not fight every group",
          body: "Street fights can be useful for money and practice, but they are not mandatory. If you are trying to reach a story objective, keep moving unless the encounter gives you something you need.",
        },
      },
      {
        id: "money-is-the-upgrade-system",
        heading: "Money is the upgrade system",
        paragraphs: [
          "Yakuza 0's economy is deliberately exaggerated. Cash is everywhere, and the game wants you to spend it on abilities, equipment, and the real-estate or cabaret-club minigames. Hoarding money does not make the story easier; investing in your character does.",
          "Learn which upgrades matter for your preferred style, then branch out. Health and heat generation are always useful. Damage upgrades help against bosses, but the ability to control a crowd is often more valuable in ordinary street fights.",
        ],
        bullets: [
          "Upgrade health and heat capacity early.",
          "Spend on the styles you actually use.",
          "Try the business minigames when a chapter slows down.",
          "Keep enough money for healing items and equipment.",
        ],
      },
      {
        id: "leave-room-for-the-weird",
        heading: "Leave room for the weird",
        paragraphs: [
          "Yakuza 0's substories range from sentimental to absurd, and they are one of the reasons the game's world feels alive. Some reward useful items or abilities; others are simply funny. Doing a few in each chapter keeps the pace from becoming a straight crime drama.",
          "Minigames such as karaoke, arcade games, and Pocket Circuit are optional, but they also teach you what the characters are like when they are not fighting for their lives. The story is serious; the city is not. Both matter.",
        ],
        callout: {
          type: "note",
          title: "Save before a long detour",
          body: "Yakuza 0 uses phone booths for manual saves. Save before a substory chain or a minigame tournament so you can leave without losing progress.",
        },
      },
    ],
    tags: ["beginner", "kiryu", "majima", "combat styles", "money", "substories", "sega"],
    featured: false,
  },
  {
    slug: "bioshock-rapture-first-visit",
    title: "BioShock Remastered: A First Visit to Rapture",
    gameSlug: "bioshock-remastered",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "How to explore Rapture with purpose: listen for diaries, conserve EVE, and choose plasmids that answer the room rather than the tier list.",
    intro:
      "BioShock is a first-person shooter, but its best moments are quiet: a corridor lit by a failing sign, a voice on an audio diary, a vending machine that sounds almost cheerful. The combat is real, but the game is also asking you to pay attention to the city. A patient first visit is more rewarding than a sprint.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "explore-for-diaries",
        heading: "Explore for audio diaries and supplies",
        paragraphs: [
          "Rapture is built from rooms that reward curiosity. Search desks, lockers, and corpses for audio diaries, ammunition, and healing items. Diaries are not just collectibles; they carry the arguments and personal histories that the main plot only hints at.",
          "Do not ignore food, cigarettes, and alcohol just because they have drawbacks. Some restore health or EVE, and the penalties can be managed. Read the description before consuming something you do not need.",
        ],
        bullets: [
          "Pick up and play every audio diary you find.",
          "Search containers before leaving a room.",
          "Keep a small reserve of healing items and EVE.",
          "Read the effects of consumables before using them.",
        ],
        callout: {
          type: "tip",
          title: "The city is the story",
          body: "A poster, a shop sign, or a recorded argument can tell you more about Rapture than a cutscene. Slow down in new areas.",
        },
      },
      {
        id: "switch-plasmids-and-weapons",
        heading: "Switch plasmids and weapons for the room",
        paragraphs: [
          "Plasmids give you tools beyond a gun: electricity can stun, fire can damage over time, telekinesis can throw objects, and other powers control space. The right plasmid can turn a dangerous room into an manageable one, especially when you use the environment.",
          "EVE is a resource. Do not spam expensive powers on a single enemy, and look for EVE hypos before a big fight. Weapons have their own ammo pools and upgrade paths, so carry a reliable fallback rather than relying on one exotic gun.",
        ],
        callout: {
          type: "warning",
          title: "Do not ignore hacking",
          body: "Hacking security cameras, turrets, and vending machines can save resources and turn a room's defenses against its occupants. It is worth the time when you are not in immediate danger.",
        },
      },
      {
        id: "spend-adam-deliberately",
        heading: "Spend ADAM deliberately",
        paragraphs: [
          "ADAM is the currency for plasmids and tonics. You will find Little Sisters and Big Daddies throughout Rapture, and the choices around them affect your resources and the story's tone. Do not rush a Big Daddy fight without a plan; they are designed to be dangerous.",
          "Tonics are passive upgrades, and some of the best ones are quiet: more health, more EVE, better hacking, or reduced damage. Read the full description before buying. A build that supports your favorite plasmid is usually stronger than a scattered collection of powers.",
        ],
        bullets: [
          "Fight Big Daddies only when you are prepared.",
          "Buy tonics that support your preferred playstyle.",
          "Keep enough ADAM for a meaningful upgrade rather than small impulse buys.",
          "Save before a major choice if you want to see another outcome.",
        ],
      },
      {
        id: "use-the-remaster-options",
        heading: "Use the remaster's options",
        paragraphs: [
          "The remaster includes updated visuals, a developer commentary track, and the usual difficulty options. If you are here for the story, do not feel obligated to play on hard. If you want the commentary, treat it as a second playthrough feature so it does not interrupt your first visit.",
          "Save often, especially before a new district or a Big Daddy encounter. Older PC releases can have technical quirks, and a clean manual save is a better remedy than replaying a long section.",
        ],
        callout: {
          type: "note",
          title: "The twist is part of the conversation",
          body: "BioShock's reputation rests partly on a major story turn. This guide avoids naming it; the game is more interesting when you let the narrative unfold on its own.",
        },
      },
    ],
    tags: ["beginner", "rapture", "plasmids", "eve", "adam", "audio diaries", "bioshock"],
    featured: true,
  },
  {
    slug: "portal-2-puzzle-basics",
    title: "Portal 2: Thinking With Portals Without Getting Stuck",
    gameSlug: "portal-2",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A spoiler-light primer on surfaces, momentum, gels, and co-op communication, plus a few habits that make Aperture's tests less frustrating.",
    intro:
      "Portal 2 rarely punishes you for experimenting. It punishes you for assuming a room works the way it looks. The solution is usually a change of perspective, a different surface, or a second portal placed somewhere you dismissed. The game is funniest when you stop treating it like a test and start treating it like a conversation with a malicious building.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "read-the-room",
        heading: "Read the room before placing a portal",
        paragraphs: [
          "Look for the surfaces that accept portals, then trace where a second portal would take you. Height matters. A portal on the floor can change a fall into a launch, and a portal on a wall can turn a dead end into a shortcut.",
          "If a chamber feels impossible, walk the whole room before trying the obvious solution. The exit may be visible from a different angle, or a button may be reachable through a portal you have not placed yet. Portal 2 hides solutions in plain sight.",
        ],
        bullets: [
          "Identify portal surfaces before experimenting.",
          "Look up; ceiling portals are often part of the answer.",
          "Check whether a button, cube, or exit is reachable from another height.",
          "Step back and look at the room from the entrance again.",
        ],
        callout: {
          type: "tip",
          title: "When stuck, invert the problem",
          body: "Ask where you need to come out rather than where you need to go in. Place the exit portal first, then work backward to the entrance.",
        },
      },
      {
        id: "momentum-is-a-tool",
        heading: "Momentum is a tool",
        paragraphs: [
          "Portals preserve speed. Falling through one portal and emerging from another can launch you across a gap, and later test chambers add gels, light bridges, and excursion funnels that change the route entirely. You do not need to understand the physics to use the result.",
          "Experiment with height and timing. A long fall into a floor portal often gives you more distance than a short one. If a jump looks impossible, check whether a nearby ledge or funnel can give you the speed you need.",
        ],
        callout: {
          type: "warning",
          title: "Do not fight the animation",
          body: "If a fling or gel sequence keeps failing, reset the chamber and try a different setup. Portal 2's physics are consistent; repeated failure usually means the route is wrong, not the timing.",
        },
      },
      {
        id: "co-op-is-its-own-campaign",
        heading: "Co-op is its own campaign",
        paragraphs: [
          "The co-op campaign is not a second-player add-on to the solo tests. It has separate rooms, a separate story, and puzzles that require two portal guns. Both players can place portals, which means a solution can be split between two viewpoints.",
          "Talk to your partner, use the ping tool, and agree on who is placing which portal. If you are stuck, describe what you can see from your side of the room. Portal 2's co-op is a communication game disguised as a physics game.",
        ],
        bullets: [
          "Use the ping tool to point at surfaces and objects.",
          "Agree on portal ownership before a timed sequence.",
          "Split up to inspect different sides of a chamber.",
          "Do not assume your partner can see what you can see.",
        ],
      },
      {
        id: "commentary-and-challenge",
        heading: "Commentary is for the second pass",
        paragraphs: [
          "Portal 2 includes developer commentary nodes in the campaign. They are fascinating, but they interrupt the pacing and sometimes discuss design solutions. Save them for a second playthrough or for rooms you have already solved.",
          "Challenge mode and community test chambers extend the game after the credits. They are optional, but they are a good way to see how the portal mechanics can be pushed. There is no need to complete them before the story; Portal 2 is generous with credits and endings.",
        ],
        callout: {
          type: "note",
          title: "No combat, still precise",
          body: "Portal 2 has no conventional gunfights, but its movement and timing are still exact. A calm approach and a clean save are usually better than rushing a chamber.",
        },
      },
    ],
    tags: ["beginner", "portals", "puzzles", "co-op", "aperture science", "valve"],
    featured: true,
  },
  {
    slug: "dark-souls-iii-first-hours",
    title: "Dark Souls III for New Players: The First Hours in Lothric",
    gameSlug: "dark-souls-iii",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A spoiler-light start for new Ashen Ones: choose a comfortable weapon, spend souls with purpose, and learn when a fight is telling you to explore elsewhere.",
    intro:
      "Dark Souls III can feel hostile before it feels fair. The opening hours are not about mastering every enemy; they are about building a character you understand and learning how the game communicates danger. This guide stays close to the early game and avoids story spoilers.",
    updatedAt: "2026-11-16",
    author: EDITOR,
    sections: [
      {
        id: "start-with-a-comfortable-kit",
        heading: "Start with a kit that fits your instincts",
        paragraphs: [
          "Your starting class is a set of beginning stats and gear, not a permanent job. Pick the one whose weapon and armor feel natural. A shield with decent stability makes early encounters easier to read, while a faster weapon gives you more chances to recover from a mistimed swing.",
          "Do not worry about the perfect build yet. The important early decision is whether you prefer blocking, rolling, or keeping distance. Once you know that, you can spend levels in the stats that support the weapon you actually enjoy using.",
        ],
        bullets: [
          "Test the weapon speed before committing to a long upgrade path.",
          "Keep your equipment load below the point where your roll becomes heavy.",
          "Buy a few basic consumables instead of hoarding every soul.",
          "Read item descriptions; they often explain a weapon's scaling or a nearby danger.",
        ],
        callout: {
          type: "tip",
          title: "Stamina is a defensive stat",
          body: "A larger stamina bar gives you another roll or swing in reserve. Early on, that extra margin is often more valuable than a small damage increase.",
        },
      },
      {
        id: "upgrade-the-boring-things",
        heading: "Upgrade the boring things first",
        paragraphs: [
          "Vigor and endurance make every encounter more forgiving. A larger health pool lets you survive a mistake, and more stamina lets you disengage. Weapon upgrades matter too, but a +2 weapon with a comfortable health bar is usually better than a fragile character with a slightly stronger blade.",
          "Look for Estus Shards and Undead Bone Shards as you explore. More healing charges and stronger flasks improve every route. If you feel stuck, check whether you missed a shard before assuming you need to grind levels.",
        ],
        bullets: [
          "Raise Vigor when ordinary enemies can kill you in two hits.",
          "Raise Endurance if you frequently run out of stamina while blocking or rolling.",
          "Upgrade one main weapon rather than spreading materials across several.",
          "Save rare upgrade materials for a weapon you have tested in real fights.",
        ],
      },
      {
        id: "death-is-a-route",
        heading: "Treat death as a route, not a verdict",
        paragraphs: [
          "Lothric is built from shortcuts. A door you open or a lift you activate can turn a long dangerous walk into a short safe one. When a route keeps killing you, look for a side path before throwing yourself at the same fight again.",
          "Bosses are pattern tests. Spend a few attempts learning the timing of one attack instead of trying to win immediately. If the damage feels impossible, leave, explore another area, and return with more health, a better weapon, or a summon sign.",
        ],
        callout: {
          type: "warning",
          title: "Do not ignore the ember",
          body: "Embering increases your maximum health but also opens you to online invasions. If you want a quieter first run, play unembered while you learn an area and ember before a boss you want help with.",
        },
      },
      {
        id: "know-when-to-leave",
        heading: "Know when to leave a fight",
        paragraphs: [
          "Dark Souls III rarely requires you to beat one specific enemy before you can progress. If a detour keeps appearing, take it. Optional areas often provide upgrade materials, Estus Shards, and useful rings that make the main path more manageable.",
          "This is not a difficulty skip; it is how the world is designed. The game expects you to assemble a route, a build, and a set of tools. Patience with exploration is part of the combat loop.",
        ],
        bullets: [
          "Leave a boss after a few attempts if you are not learning anything new.",
          "Explore side paths for shards and upgrade materials.",
          "Check your weapon's condition and upgrade level before a long attempt.",
          "Use summons if you want help; they are part of the intended online system.",
        ],
      },
    ],
    tags: ["beginner", "first hours", "lothric", "builds", "bosses", "soulslike"],
    featured: true,
  },
  {
    slug: "mass-effect-legendary-edition-new-player",
    title: "Mass Effect Legendary Edition: A New Player's Roadmap",
    gameSlug: "mass-effect-legendary-edition",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "How to approach a three-game continuity, build a Shepard you can sustain, and keep the Normandy's crew and choices from slipping past you.",
    intro:
      "The Legendary Edition is a trilogy, not a single campaign. That is exciting, but it also means a new player needs a plan for continuity. This guide focuses on durable habits: how to build Shepard, how to use the Normandy, and how to live with choices that carry forward.",
    updatedAt: "2026-11-15",
    author: EDITOR,
    sections: [
      {
        id: "play-in-order",
        heading: "Play in order and keep one continuity",
        paragraphs: [
          "Start with the first Mass Effect and import your save into each sequel. The trilogy is designed around continuity: characters remember earlier conversations, and decisions can return much later. Jumping between games or starting a sequel without an import changes the context.",
          "Each game has a different combat rhythm and interface, so expect an adjustment period when moving between them. The first entry is the most RPG-heavy; the sequels are more direct. That shift is part of the trilogy's history, not a sign that you are playing them wrong.",
        ],
        callout: {
          type: "tip",
          title: "Name your saves clearly",
          body: "Use a consistent save naming habit and keep a manual save before major missions. The trilogy rewards continuity, and a clear save history makes it easier to revisit a choice without replaying an entire game.",
        },
      },
      {
        id: "build-a-sustainable-shepard",
        heading: "Build a Shepard you can sustain",
        paragraphs: [
          "Choose a class based on the combat loop you enjoy. Soldiers lean on weapons and durability, while classes with biotics or tech powers add crowd control and utility. You do not need to optimize for the hardest difficulty on a first run; you need a character whose tools you will actually use.",
          "Squad composition matters as much as Shepard's class. Bring one companion who can strip shields and another who can handle armor, or build around crowd control if you prefer to control the pace of a fight. Read power descriptions and test them in low-stakes encounters.",
        ],
        bullets: [
          "Pick a class whose signature power you will use every fight.",
          "Keep one squadmate for defense and one for a damage type you lack.",
          "Upgrade a small set of powers rather than spreading points thin.",
          "Use cover deliberately; standing in the open is still a bad plan.",
        ],
      },
      {
        id: "use-the-normandy",
        heading: "Treat the Normandy as a checklist",
        paragraphs: [
          "After major missions, walk the ship and talk to your crew. Conversations unlock context, side missions, and relationships that the main plot does not always surface. The Normandy is also where upgrades and loadout changes happen, so make a pass before leaving for a new cluster.",
          "Read the codex when a term is unclear, but do not feel obligated to memorize it. The game is good at surfacing the information you need in dialogue. The codex is there for the parts you want to understand more deeply.",
        ],
        callout: {
          type: "note",
          title: "Choices are not a checklist",
          body: "You do not need to make the same decisions as a guide. The trilogy is built to absorb different Shepards. Make choices you can explain, and let the consequences become part of your version of the story.",
        },
      },
      {
        id: "expect-a-long-arc",
        heading: "Expect a long arc, not a single story",
        paragraphs: [
          "The trilogy's emotional weight comes from accumulation. Crew relationships, faction outcomes, and small conversations matter because they return across three games. Rushing toward the finale can make the payoffs feel abrupt.",
          "Take breaks between games if you need them. Each entry has its own beginning, middle, and ending, and the Legendary Edition is generous enough to let you treat them as separate chapters of one long mission.",
        ],
        bullets: [
          "Finish side conversations before advancing the main plot.",
          "Keep a save before missions that clearly signal a major decision.",
          "Rotate squadmates to hear different perspectives.",
          "Do not treat the first game as a tutorial for the second; it is its own story.",
        ],
      },
    ],
    tags: ["beginner", "trilogy", "commander shepard", "choices", "squad", "normandy"],
    featured: false,
  },
  {
    slug: "persona-5-royal-first-palace",
    title: "Persona 5 Royal: A Spoiler-Light Guide to Your First Palace",
    gameSlug: "persona-5-royal",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "A practical start for your first Palace: protect your calendar, learn the weakness loop, and build confidants without trying to optimize every day.",
    intro:
      "Persona 5 Royal gives you a calendar, a dungeon, and a social life, then asks you to balance all three. The first Palace is a tutorial in disguise, but it is also where new players form habits that last the whole year. This guide avoids story spoilers and focuses on the systems.",
    updatedAt: "2026-11-14",
    author: EDITOR,
    sections: [
      {
        id: "protect-the-calendar",
        heading: "Protect the calendar",
        paragraphs: [
          "Palace deadlines are real. Do not wait until the last day to finish a dungeon, because the game will not always give you a clean reset. Enter early, map the route, and leave yourself time for equipment, healing, and story scenes.",
          "Days are a resource, but they are not a score. You do not need to maximize every afternoon. A steady routine is better than burning out on a perfect schedule. If a deadline is approaching, prioritize the Palace over optional hangouts.",
        ],
        callout: {
          type: "warning",
          title: "Do not save only inside the Palace",
          body: "Keep a save from before a Palace deadline and another from a safe room. If you find yourself underprepared, a clean save gives you room to retreat and return with better items.",
        },
      },
      {
        id: "learn-the-weakness-loop",
        heading: "Learn the weakness loop",
        paragraphs: [
          "Combat is built around hitting weaknesses, knocking enemies down, and passing turns to allies. The first Palace teaches you to experiment with elemental attacks rather than repeating the same action. If an enemy resists one element, try another or use status effects.",
          "Do not hoard every consumable. SP-restoring items and elemental attack items are tools for finishing a Palace route, not trophies. Use them when they save a trip or prevent a wipe. You can always earn more later.",
        ],
        bullets: [
          "Target weaknesses before using raw damage.",
          "Use baton passes to chain turns when an enemy is down.",
          "Keep a few SP recovery items for long Palace runs.",
          "Switch Personas when a fight calls for a different element.",
        ],
      },
      {
        id: "build-confidants-deliberately",
        heading: "Build confidants deliberately",
        paragraphs: [
          "Confidants unlock abilities that make both combat and daily life smoother. Prioritize the people whose abilities match how you want to play, and carry a matching Persona when you spend time with them. You do not need to max everyone in one run.",
          "Royal adds new confidants and a new semester, so leaving room in your schedule matters more than chasing every available scene. Treat relationships as long-term investments rather than a checklist to clear before the next deadline.",
        ],
        callout: {
          type: "tip",
          title: "Carry the right Persona",
          body: "When you hang out with a confidant, carrying a Persona of the matching arcana can increase the relationship progress. This is one of the easiest efficiency gains in the game.",
        },
      },
      {
        id: "fuse-and-experiment",
        heading: "Fuse, do not hoard",
        paragraphs: [
          "Personas are meant to be fused. A full roster of low-level favorites is less useful than a smaller set that covers different elements and support roles. Use the Velvet Room regularly, and do not be afraid to sacrifice a Persona you are not using.",
          "Royal adds extra tools that make fusion and combat more flexible. Read the descriptions as they unlock, but do not let the systems overwhelm the first Palace. The core loop is still simple: find a weakness, exploit it, and keep your SP above zero.",
        ],
        bullets: [
          "Fuse duplicates and unused Personas instead of hoarding them.",
          "Keep at least one Persona with healing or support skills.",
          "Check fusion results before committing to an expensive combination.",
          "Do not spend all your money on cosmetic gear early; save for useful equipment.",
        ],
      },
    ],
    tags: ["beginner", "first palace", "combat", "confidants", "calendar", "jrpg"],
    featured: true,
  },
  {
    slug: "monster-hunter-world-first-hunts",
    title: "Monster Hunter: World — How to Prepare for Your First Hunts",
    gameSlug: "monster-hunter-world",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Choose a weapon by feel, pack a real item loadout, and learn the monster's tells before worrying about the perfect build.",
    intro:
      "Monster Hunter: World is less about rushing a monster and more about turning a hunt into a plan. The first few hours are a tutorial in preparation, weapon feel, and reading the environment. This guide covers the habits that make every later hunt easier.",
    updatedAt: "2026-11-13",
    author: EDITOR,
    sections: [
      {
        id: "pick-a-weapon-by-feel",
        heading: "Pick a weapon by feel, not by tier list",
        paragraphs: [
          "All 14 weapon types are viable, but they ask for different rhythms. A great sword is about commitment and timing; a dual blades user wants openings and stamina management; a bow user is managing distance and coatings. Spend time in the training area and take a few low-risk hunts before deciding.",
          "It is normal to switch weapons early. The goal is to find a move set that makes sense to you, not to pick the strongest option before you understand the game. Once you choose, upgrade one or two weapons rather than spreading materials across everything.",
        ],
        callout: {
          type: "tip",
          title: "Learn one combo and one recovery",
          body: "You do not need to memorize every move. Start with a reliable damage combo and a safe way to disengage. Those two habits carry you through most early hunts.",
        },
      },
      {
        id: "pack-for-the-hunt",
        heading: "Pack for the hunt",
        paragraphs: [
          "Before leaving Astera, check your item pouch. Bring healing, stamina recovery, traps, and the consumables that support your weapon. A hunt that fails because you ran out of items is usually a preparation problem, not a skill problem.",
          "Eat a meal before a quest for useful buffs, and check your armor skills. Early armor is less about raw defense than the skills attached to it. Health Boost, divine protection, and stamina-related skills can make learning a new monster much less punishing.",
        ],
        bullets: [
          "Bring more healing than you think you need.",
          "Carry traps and tranq bombs if you want to capture monsters.",
          "Check your armor skills before a new hunt.",
          "Use the item box to restock between quests.",
        ],
      },
      {
        id: "read-the-monster",
        heading: "Read the monster before you attack it",
        paragraphs: [
          "Every monster has tells: a wind-up, a turn, a roar, a tail sweep. Spend the first minute watching rather than trading hits. Learn which side is safe, when the monster is exhausted, and where your weapon can reach a weak point.",
          "The environment is part of the fight. Ledges, slopes, environmental traps, and other monsters can change the pace. A turf war is not a cutscene; it is an opportunity. Use the terrain and let the ecosystem do some of the work.",
        ],
        callout: {
          type: "warning",
          title: "Do not chase the monster blindly",
          body: "If a monster runs, sharpen, heal, and check your item pouch before following. Arriving at the next area with low health or a dull blade is how a good hunt turns into a cart.",
        },
      },
      {
        id: "learn-multiplayer-etiquette",
        heading: "Learn multiplayer etiquette",
        paragraphs: [
          "Online hunts are cooperative, but they still require timing. Do not wake a sleeping monster with a weak hit if someone is setting up a big attack. Share buffs, avoid crowding the same weak point, and use the chat or stickers to coordinate.",
          "SOS flares are a normal part of the game. Joining a hunt means accepting someone else's pace. If you are learning a monster, say so or start with solo hunts until you know the tells. A calm team is usually faster than a chaotic one.",
        ],
        bullets: [
          "Let the team set up before waking a sleeping monster.",
          "Bring items that help the group, not just yourself.",
          "Do not carve while a teammate is still fighting.",
          "Use the training area to learn a new weapon before joining a hunt.",
        ],
      },
    ],
    tags: ["beginner", "hunting", "weapons", "preparation", "co-op", "monster hunter"],
    featured: false,
  },
  {
    slug: "half-life-2-new-player",
    title: "Half-Life 2: A New Player's Guide to City 17",
    gameSlug: "half-life-2",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "How to read the environment, use physics as a weapon, and appreciate a campaign that rarely takes the camera away from you.",
    intro:
      "Half-Life 2 is old enough that its conventions have been copied many times, but it still has a specific rhythm. The game wants you to look around, listen, and use the space. This guide is spoiler-light and focuses on habits that make the campaign smoother.",
    updatedAt: "2026-11-12",
    author: EDITOR,
    sections: [
      {
        id: "use-the-environment",
        heading: "Use the environment",
        paragraphs: [
          "Half-Life 2's physics are not decoration. Crates, barrels, radiators, and debris can be picked up and thrown. Explosive barrels are weapons. A stack of objects can become cover or a step. When a room looks like a straightforward firefight, check whether the props offer a better answer.",
          "The gravity gun is the signature tool for a reason. It lets you solve puzzles and fight without spending ammunition. Practice picking up and launching objects early, when the stakes are low, so the tool feels natural later.",
        ],
        callout: {
          type: "tip",
          title: "Look for the alternate route",
          body: "If a fight feels too direct, scan the edges of the room. Vents, ledges, and movable props often provide a way around the obvious path.",
        },
      },
      {
        id: "manage-the-vehicle-sections",
        heading: "Manage the vehicle sections",
        paragraphs: [
          "The airboat and buggy chapters are longer than they first appear. Stop when you see a supply crate or a safe building, and do not treat the vehicle as invulnerable. A few seconds spent topping up health and ammunition can save a long replay.",
          "Vehicle sections are also exploration sections. Pull over when a side path looks interesting; the game often hides supplies, resistance hideouts, or environmental storytelling just off the main route.",
        ],
        bullets: [
          "Save before long vehicle stretches if you are playing on a harder difficulty.",
          "Check buildings and side paths for supplies.",
          "Use the vehicle's weapons deliberately; ammunition is finite.",
          "Do not ignore on-foot sections between driving segments.",
        ],
      },
      {
        id: "listen-to-the-silence",
        heading: "Listen to the silence",
        paragraphs: [
          "Half-Life 2 tells much of its story through NPC dialogue, radio chatter, and the environment. Characters talk while you move, and the game rarely stops to deliver a traditional cutscene. If you rush through a room, you can miss context that makes the next area click.",
          "The sound design is also a gameplay tool. Combine radios, distant gunfire, and creature noises tell you what is ahead. Headphones help, especially in the quieter resistance sections and the darker chapters.",
        ],
        callout: {
          type: "note",
          title: "No need to cheat the first run",
          body: "The campaign is generous with saves and checkpoints. If you want to use the developer console later, treat it as a second-playthrough tool rather than a requirement for finishing the game.",
        },
      },
      {
        id: "take-the-pacing-seriously",
        heading: "Let the pacing breathe",
        paragraphs: [
          "Half-Life 2 alternates between claustrophobic corridors, wide outdoor spaces, and puzzle-driven detours. That variety is the point. If a chapter feels slow, it is often setting up the next change in rhythm.",
          "Play in longer sessions if you can. The campaign's sense of continuity comes from moving through spaces without constant interruptions. A rushed hour-by-hour approach can make the transitions feel more abrupt than they are.",
        ],
        bullets: [
          "Explore rooms before triggering the obvious fight.",
          "Use quick saves before platforming or physics puzzles.",
          "Keep an eye on your health and suit charge between encounters.",
          "Play with sound on; audio cues are part of the navigation.",
        ],
      },
    ],
    tags: ["beginner", "city 17", "physics", "gravity gun", "fps", "valve"],
    featured: true,
  },
  {
    slug: "subnautica-first-days",
    title: "Subnautica: Surviving Your First Days on 4546B",
    gameSlug: "subnautica",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Stabilize oxygen and supplies, scan before you build, and resist the urge to swim straight into the dark.",
    intro:
      "Subnautica opens with a crash and a very large ocean. The first days are about turning panic into a routine: secure water, food, and oxygen, then expand your range one safe step at a time. This guide is spoiler-light and focuses on early survival habits.",
    updatedAt: "2026-11-11",
    author: EDITOR,
    sections: [
      {
        id: "stabilize-the-basics",
        heading: "Stabilize oxygen, food, and water",
        paragraphs: [
          "Your first priority is a repeatable supply of breathable air, food, and water. The safe shallows around the lifepod contain materials for basic tools, and the fabricator turns those materials into equipment. Do not swim into deeper biomes until you can reliably return with oxygen to spare.",
          "Catch fish, collect salt, and learn which local plants and materials are useful. A small routine is better than a risky expedition. If you hear your oxygen warning, turn back immediately; the surface is always the fallback.",
        ],
        callout: {
          type: "tip",
          title: "Build the Seaglide early",
          body: "The Seaglide improves travel speed and gives you a light source. It changes how far you can safely explore and makes returning to the lifepod much less stressful.",
        },
      },
      {
        id: "scan-before-you-build",
        heading: "Scan fragments before you build",
        paragraphs: [
          "Blueprints come from scanning fragments and damaged technology. When you find a wreck or a debris field, scan what you can before leaving. A single fragment can unlock a tool or habitat piece that makes the next trip safer.",
          "Your first base does not need to be impressive. A small habitat with power, storage, and a fabricator is enough. Build near a reliable resource area, and expand only when you have a clear reason. Mobility matters more than a perfect layout in the early game.",
        ],
        bullets: [
          "Scan every new fragment you can reach safely.",
          "Build storage before your inventory becomes a mess.",
          "Use solar power in shallow water and check power output before expanding.",
          "Mark useful resource spots with beacons.",
        ],
      },
      {
        id: "respect-the-deep",
        heading: "Respect the deep",
        paragraphs: [
          "Subnautica's danger is often audible before it is visible. If a new biome feels wrong, leave. You do not need to fight every creature, and most early threats are better avoided than confronted. The game gives you tools for distraction and escape; use them.",
          "Depth is a progression gate. Your oxygen supply, vehicle depth rating, and equipment all need to match the environment. If you are constantly turning back, you are not failing; you are learning where the current boundary is.",
        ],
        callout: {
          type: "warning",
          title: "Do not chase a leviathan",
          body: "If something enormous appears, move away calmly and put terrain between you and it. Trying to get a closer look is how a routine supply run becomes a rescue mission.",
        },
      },
      {
        id: "follow-the-signals",
        heading: "Follow the signals at your pace",
        paragraphs: [
          "Radio messages and distress signals provide direction, but Subnautica rarely imposes a timer. Explore, build, and upgrade until you feel ready. The story is designed to be discovered between survival trips, not rushed through in one sitting.",
          "Keep notes or use beacons for anything you want to revisit. The ocean is dense, and a landmark that feels obvious now can be hard to find again after a long expedition. A little navigation discipline makes the whole game calmer.",
        ],
        bullets: [
          "Listen to radio messages when they arrive.",
          "Use beacons for wrecks, bases, and resource clusters.",
          "Return to base before your inventory is completely full.",
          "Upgrade oxygen and depth capacity before pushing into a new biome.",
        ],
      },
    ],
    tags: ["beginner", "survival", "oxygen", "base building", "exploration", "ocean"],
    featured: false,
  },
  {
    slug: "fallout-4-first-hours",
    title: "Fallout 4: A Spoiler-Light Start in the Commonwealth",
    gameSlug: "fallout-4",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Choose a role for your survivor, follow the early trail without clearing every map icon, and make settlements work for you instead of the other way around.",
    intro:
      "Fallout 4 gives you a gun, a dog, and an entire ruined region to wander into. The opening hours are less about doing everything and more about establishing a character who can handle the fights you actually enjoy. This guide stays away from major story turns and focuses on durable early-game habits.",
    updatedAt: "2026-11-16",
    author: EDITOR,
    sections: [
      {
        id: "choose-a-role",
        heading: "Choose a role, not a perfect build",
        paragraphs: [
          "Your SPECIAL stats and perks matter, but you do not need a spreadsheet before leaving the vault. Pick one primary weapon family and one secondary answer, then spend early perks on the things that support that plan. A rifle character who can pick locks and craft better gear is more useful than a character who spreads points across every stat.",
          "Perks unlock through stat thresholds, so decide which attributes you want to raise first. If you want more carrying capacity, better crafting, or stronger stealth, invest with that long-term goal in mind rather than chasing every tempting perk at once.",
        ],
        bullets: [
          "Pick a default weapon range: close, mid, or long.",
          "Keep one fallback weapon for enemies your main tool handles poorly.",
          "Raise the SPECIAL stat that unlocks the perks you actually want.",
          "Do not ignore Armorer, Gun Nut, or the crafting perks if you plan to use modified gear.",
        ],
        callout: {
          type: "tip",
          title: "A focused character is easier to equip",
          body: "Ammo, mods, and perk investment all compete for attention. Choosing a main weapon family early makes it much easier to know which loot is worth carrying home.",
        },
      },
      {
        id: "follow-the-early-trail",
        heading: "Follow the early trail without clearing the map",
        paragraphs: [
          "The opening main quest is a useful tutorial for the game's tone, combat pacing, and settlement systems. Follow it until the wider Commonwealth opens up, then start taking local detours. You do not need to clear every building you pass, and you do not need to finish every side quest before the next story beat.",
          "Treat map icons as possibilities rather than obligations. A short detour that gives you a better weapon, a new companion, or a useful settlement is usually worth more than a long march to an icon that turns out to be another empty basement.",
        ],
        callout: {
          type: "note",
          title: "Let the story teach you the systems",
          body: "The early quests introduce crafting, companions, and settlement basics at a manageable pace. Rushing past them can leave you with a lot of systems and very little context.",
        },
      },
      {
        id: "make-settlements-work",
        heading: "Make settlements support your adventures",
        paragraphs: [
          "Settlements can become a second job if you let them. Early on, you only need one reliable base with water, food, beds, defense, and a workshop. That gives you a place to store junk, craft, and recover without turning every settlement into a construction project.",
          "Useful junk is the real currency of the settlement system. Mark components you need for weapon mods or building materials, and drop off heavier loot before a long trip. A settlement does not need to be beautiful to be useful.",
        ],
        bullets: [
          "Build one base before trying to develop every location.",
          "Keep water, food, beds, and defense above the settlement's needs.",
          "Store junk at a workshop so it is available for crafting.",
          "Use local leaders and supply lines only when they solve a real problem.",
        ],
      },
      {
        id: "explore-in-loops",
        heading: "Explore in short loops and protect your save",
        paragraphs: [
          "The Commonwealth is most manageable in short loops: leave base with a clear goal, clear one location, and return before your inventory is full. This keeps you close to safety and makes it easier to remember where useful resources are.",
          "Save before entering a new dungeon or starting a risky fight. Fallout 4 is generous with loot and dangerous with unexpected explosions, so a recent save is often more valuable than another piece of armor. Rotate a few save slots rather than relying on one.",
        ],
        callout: {
          type: "warning",
          title: "Do not carry every piece of junk",
          body: "Loot is heavy. Check what a weapon or armor piece scraps into before hauling it across the map, and leave the low-value clutter behind.",
        },
      },
    ],
    tags: ["beginner", "commonwealth", "settlements", "perks", "exploration", "bethesda"],
    featured: false,
  },
  {
    slug: "portal-first-test-chambers",
    title: "Portal: How to Read a Test Chamber",
    gameSlug: "portal",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Learn the two-surface rule, use falling momentum instead of fighting it, and treat every test chamber as a small system with one missing idea.",
    intro:
      "Portal is short, but it is not simple. The early chambers teach a handful of rules that remain useful for the rest of the game. If a puzzle feels impossible, the answer is usually a surface you have not checked, a fall you have not used, or a cube you have not carried far enough. This guide stays spoiler-light and focuses on how to think rather than what to do in each room.",
    updatedAt: "2026-11-16",
    author: EDITOR,
    sections: [
      {
        id: "the-two-surface-rule",
        heading: "Start with surfaces and line of sight",
        paragraphs: [
          "A portal only sticks to a valid surface, and in Portal that usually means a white wall panel. Before moving anything, scan the room for white surfaces and ask where a portal on each one would take you. A surface can be useful even if it is high up or behind a glass window.",
          "You also need line of sight to place a portal. If a surface is valid but you cannot see it from where you are standing, move until you can. Many early puzzles are less about aiming and more about finding the one angle where two useful surfaces are visible at the same time.",
        ],
        bullets: [
          "Look for white panels before touching buttons or cubes.",
          "Check ceilings and high walls, not just floor-level surfaces.",
          "Place one portal, then move to see where the other one should go.",
          "If a surface rejects a portal, assume the puzzle expects a different route.",
        ],
      },
      {
        id: "use-momentum",
        heading: "Use falling momentum instead of fighting it",
        paragraphs: [
          "Portals preserve momentum. If you fall into one portal, you leave the other with the same speed. The game later turns this into the fling: place one portal on the floor and another on a distant wall, then fall through the floor portal to launch yourself across the room.",
          "You do not need to calculate the physics. Build the fall first, then adjust the exit portal. If you are not moving fast enough, look for a higher drop or a longer run-up. If you overshoot, move the exit portal rather than trying to steer in mid-air.",
        ],
        callout: {
          type: "tip",
          title: "Set the exit before the fall",
          body: "Place the exit portal where you want to land before committing to the drop. Changing it after you are already falling is much harder than planning the route first.",
        },
      },
      {
        id: "read-the-room",
        heading: "Read the room before you move",
        paragraphs: [
          "Portal's chambers are full of signage, observation windows, cameras, and buttons that tell you what the room expects. The signs are not just decoration; they often show the intended sequence or warn you about a hazard. The same is true of the cube dispensers and the buttons they activate.",
          "GLaDOS is also part of the puzzle language. Her commentary tells you when you have done something unexpected, and the environment changes when a test is complete. Pay attention to doors, lights, and moving panels rather than sprinting toward the next corridor.",
        ],
        bullets: [
          "Check the signs for arrows, hazard symbols, and chamber numbers.",
          "Use the portal gun's view to inspect surfaces you cannot reach yet.",
          "Listen for turret sounds before stepping into a new room.",
          "If a door is closed, look for the button or cube that controls it.",
        ],
      },
      {
        id: "experiment-in-small-steps",
        heading: "Experiment in small steps",
        paragraphs: [
          "Portal rewards quick, cheap experiments. Try one portal placement, see what changes, and reset if the idea fails. You do not need to solve the entire chamber in your head before touching anything. The game is designed to let you test a hypothesis in seconds.",
          "If you are stuck, step back and describe the room out loud: what is the exit, what is blocking it, and what tools are available? That simple inventory often reveals the missing surface or the object you forgot you could pick up.",
        ],
        callout: {
          type: "note",
          title: "Stuck is usually a missing observation",
          body: "Most Portal puzzles do not require precise execution. They require noticing one valid surface, one cube, or one fall that you have been ignoring.",
        },
      },
    ],
    tags: ["beginner", "puzzle", "portals", "momentum", "aperture science"],
    featured: false,
  },
  {
    slug: "left-4-dead-2-coop-basics",
    title: "Left 4 Dead 2: Co-op Habits That Keep the Team Alive",
    gameSlug: "left-4-dead-2",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Stay close, listen for special Infected, fight from cover, and treat every safe room as a chance to reset instead of a finish line.",
    intro:
      "Left 4 Dead 2 is a cooperative game first and a shooter second. The Director will punish a team that splits up, ignores audio cues, or panics in open ground. These habits are simple, but they are the difference between a clean campaign run and a rescue closet full of regrets.",
    updatedAt: "2026-11-16",
    author: EDITOR,
    sections: [
      {
        id: "stay-together",
        heading: "Stay together and share the pace",
        paragraphs: [
          "The team should move as a group, but that does not mean standing shoulder to shoulder. Keep enough distance to avoid one grenade or Spitter acid hitting everyone, and close enough to help when a Smoker or Jockey grabs someone. If one player keeps sprinting ahead, the team is already split.",
          "Check the scoreboard and voice chat, but also watch the actual bodies. A player who is lagging behind may be carrying a medkit, healing, or watching a flank. The team should slow down for that player instead of leaving them to the horde.",
        ],
        bullets: [
          "Move at the pace of the slowest healthy player.",
          "Do not enter a new area while someone is still healing.",
          "Call out when you are reloading, healing, or out of throwables.",
          "Use the safe room as a regroup point, not a race finish.",
        ],
      },
      {
        id: "listen-for-specials",
        heading: "Listen before you look",
        paragraphs: [
          "Special Infected have distinct audio cues: the Smoker's cough, the Hunter's scream, the Charger's roar, the Jockey's laugh, the Spitter's wet rattle. Learning those sounds gives the team a head start before the threat is visible.",
          "When you hear a special, stop spraying and identify the direction. A team that turns toward the sound can often kill a Smoker before it grabs anyone. A team that keeps shooting at common Infected usually finds out about the special when someone is already being dragged.",
        ],
        callout: {
          type: "tip",
          title: "Call the threat, not the panic",
          body: "Short callouts work best: 'Smoker left,' 'Hunter roof,' 'Charger behind.' The team needs the location and the threat, not a full paragraph.",
        },
      },
      {
        id: "fight-from-cover",
        heading: "Fight from cover, not from the open",
        paragraphs: [
          "Common Infected are dangerous in numbers because they surround. Put a wall, a doorway, or a counter at your back so you only need to watch one or two directions. Fighting in the middle of an open street lets the horde attack from every angle at once.",
          "When a horde starts, look for a corner or a choke point before you start firing. A doorway can turn a chaotic swarm into a manageable line. Just remember that a doorway also traps the team if a Spitter or Boomer lands in the middle of it.",
        ],
        bullets: [
          "Use doorways and corners to limit attack angles.",
          "Do not stand in the open during a horde.",
          "Leave room to back up when a special Infected arrives.",
          "Watch the floor for Spitter acid before committing to a corner.",
        ],
      },
      {
        id: "reset-in-safe-rooms",
        heading: "Reset supplies and positions in safe rooms",
        paragraphs: [
          "Safe rooms are more than checkpoints. They are the best place to heal, share supplies, and decide who carries what before the next chapter. If one player has two medkits and another has none, fix that before the door opens.",
          "Do not waste the calm. Reload, heal, pick up throwables, and check the team's health. The next stretch may start with a horde, and a team that enters it with full health and a plan is much harder for the Director to break.",
        ],
        callout: {
          type: "warning",
          title: "Do not heal through friendly fire",
          body: "If a teammate is shooting through you, move out of the line of fire before healing. A medkit does not help if you are standing in the middle of a panic spray.",
        },
      },
    ],
    tags: ["beginner", "co-op", "survival", "special infected", "safe room"],
    featured: false,
  },
  {
    slug: "oblivion-first-hours",
    title: "Oblivion: A Clean Start in Cyrodiil",
    gameSlug: "the-elder-scrolls-iv-oblivion",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Build around one weapon and one magic school, follow the main quest until the province opens, and stop treating every bandit cave as mandatory.",
    intro:
      "Oblivion is an enormous game with a small, clear opening: escape the prison, deliver the amulet, and step into a province full of guilds and side quests. The first hours are easiest when you decide what your character actually does in a fight and resist the urge to clear every map marker before you have a reliable build.",
    updatedAt: "2026-11-16",
    author: EDITOR,
    sections: [
      {
        id: "pick-a-fighting-identity",
        heading: "Pick a weapon and a magic school",
        paragraphs: [
          "Oblivion's class system is flexible, but combat still rewards focus. Choose one primary weapon family, such as blades, blunt weapons, or bows, and one magic school that supports it. Destruction is direct damage, Restoration keeps you alive, Illusion controls fights, and Alteration adds utility. You do not need every school.",
          "Your major skills determine how quickly you level, but they do not lock you out of anything. If you want a simple start, pick a class that matches the weapon you enjoy and spend your first levels improving the skills you actually use.",
        ],
        bullets: [
          "Choose one primary weapon and practice with it.",
          "Pick one defensive or utility magic school to support it.",
          "Keep a backup ranged option for enemies you cannot reach.",
          "Do not spread your major skills across every playstyle at once.",
        ],
      },
      {
        id: "follow-the-main-quest",
        heading: "Follow the main quest until the province opens",
        paragraphs: [
          "The main quest introduces the Oblivion crisis, the importance of the Amulet of Kings, and the role of the Blades. It also gives you a reason to travel between cities and see how the province is organized. Follow it until you have a clear sense of the world, then start branching into guilds and local quests.",
          "You can ignore the main quest for long stretches, but leaving it completely can make the world feel like a collection of unrelated caves. The main story provides context for the gates and the political situation; the side quests provide the texture.",
        ],
        callout: {
          type: "tip",
          title: "Use the difficulty slider",
          body: "Oblivion's difficulty slider changes enemy damage and health without rebuilding your character. If the game feels too punishing or too easy, adjust it instead of restarting.",
        },
      },
      {
        id: "leveling-without-stress",
        heading: "Level without turning it into a spreadsheet",
        paragraphs: [
          "Oblivion's leveling system rewards efficient skill increases, but you do not need to optimize every level to finish the game. The difficulty slider and gear upgrades give you room to play naturally. If you want a smoother curve, focus on the skills that keep your character effective rather than chasing a perfect attribute spread.",
          "Enemies scale with your level, so a character who levels without improving combat skills can feel weaker over time. Make sure your weapon skill, armor skill, and one source of healing keep pace with your character level.",
        ],
        bullets: [
          "Raise the combat skill that matches your main weapon.",
          "Keep one healing method current, whether that is Restoration or potions.",
          "Upgrade armor and weapons when you find better gear.",
          "Use the difficulty slider if the scaling feels wrong.",
        ],
      },
      {
        id: "explore-with-purpose",
        heading: "Explore with a purpose",
        paragraphs: [
          "Oblivion's map is full of ruins, caves, and shrines, and not every one is worth clearing. Pick a destination, do the quest or dungeon attached to it, and return to town before your inventory is full. This keeps you from burning out on low-value loot runs.",
          "Join a guild early if you want a steady source of quests and training. The Fighter's Guild and Mages Guild are the most straightforward starting points, while the Thieves Guild and Dark Brotherhood are better once you understand the game's stealth and crime systems.",
        ],
        callout: {
          type: "warning",
          title: "Watch your stolen goods",
          body: "Guards and merchants treat stolen items differently. Keep stolen loot separate from your normal inventory until you know where you can sell it.",
        },
      },
    ],
    tags: ["beginner", "cyrodiil", "classes", "leveling", "guilds", "bethesda"],
    featured: false,
  },
  {
    slug: "the-sims-4-first-household",
    title: "The Sims 4: Building a First Household That Works",
    gameSlug: "the-sims-4",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Start with a small house, a sustainable routine, and a clear story goal instead of trying to build a perfect family and a perfect home at the same time.",
    intro:
      "The Sims 4 can feel overwhelming because it gives you a household, a house, a career, a social life, and a build catalog all at once. The first household is easier if you treat it as a small project: choose a few goals, build only what you need, and let the routines create the story.",
    updatedAt: "2026-11-16",
    author: EDITOR,
    sections: [
      {
        id: "give-the-household-a-goal",
        heading: "Give the household a clear goal",
        paragraphs: [
          "A household without a goal becomes a cycle of eating, sleeping, and repairing the sink. Pick one or two aspirations or story goals before you start: a Sim who wants to finish a career, a couple trying to build a family, a student who wants to master a skill, or a builder who wants to renovate the neighborhood one house at a time.",
          "Traits and aspirations shape which interactions feel natural, but they are not a straitjacket. Use them as prompts for the story rather than rules. If a Sim's traits suggest a messy life, let the house get messy and see what happens.",
        ],
        bullets: [
          "Choose one main aspiration for each Sim.",
          "Pick a household story you can describe in one sentence.",
          "Leave room for at least one Sim to have a different goal.",
          "Do not try to complete every aspiration at once.",
        ],
      },
      {
        id: "build-small-first",
        heading: "Build small first",
        paragraphs: [
          "A small, efficient house is easier to afford, easier to navigate, and easier to change later. Start with the essentials: a bed, a bathroom, a kitchen, a table, and a place to sit. Add skill objects and decoration only when you have a reason for them.",
          "Build mode rewards planning, but it also rewards iteration. If a room feels wrong, change it. The house is part of the story, not a final exam. A floor plan that supports the household's routine is more useful than a perfect exterior.",
        ],
        callout: {
          type: "tip",
          title: "Use the room tool",
          body: "Draw rooms as complete shapes instead of placing individual walls. It is faster, easier to resize, and keeps flooring and wall treatments consistent.",
        },
      },
      {
        id: "routines-over-micro",
        heading: "Manage needs with routines",
        paragraphs: [
          "Constant micromanagement makes the game feel like a chore. Build a simple daily rhythm instead: wake up, eat, handle the most urgent need, work or skill-build, and leave room for one social activity. A routine gives Sims enough autonomy to surprise you.",
          "Queue actions instead of hovering over every decision. If a Sim is hungry, send them to the kitchen and let them finish. If a need is not critical, let the Sim handle it while you focus on the household's larger goal.",
        ],
        bullets: [
          "Keep a prepared meal or quick food option available.",
          "Upgrade beds and bathrooms before buying decorative objects.",
          "Queue several actions so the household keeps moving.",
          "Pause when you need to make a real decision, not for every step.",
        ],
      },
      {
        id: "leave-room-for-stories",
        heading: "Leave room for stories",
        paragraphs: [
          "The best Sims stories usually come from interruptions. A promotion, a breakup, a surprise guest, or a badly timed fire can send a household in a new direction. Do not over-plan the next ten Sim days; give the game room to introduce a problem.",
          "If you want a calmer run, use the game's options and cheats deliberately rather than constantly. A stable household with a few clear goals is still a story. It just has fewer emergency repairs.",
        ],
        callout: {
          type: "note",
          title: "A perfect house is not the goal",
          body: "The Sims 4 is a sandbox. A house with mismatched furniture and a chaotic family can be more memorable than a flawless build with no story inside it.",
        },
      },
    ],
    tags: ["beginner", "households", "building", "routines", "aspirations", "sandbox"],
    featured: false,
  },
  {
    slug: "age-of-empires-2-de-first-economy",
    title: "Age of Empires II: The First Economy You Actually Need",
    gameSlug: "age-of-empires-ii-definitive-edition",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Keep the Town Center working, spend resources before they pile up, and learn one clean opening instead of trying to memorize every civilization.",
    intro:
      "Age of Empires II looks like a game about armies, but the first ten minutes are an economy test. New players usually lose because the Town Center stops producing villagers, resources sit unspent, or the first military plan arrives too late. This guide focuses on the habits that survive every civilization and every map.",
    updatedAt: "2026-11-16",
    author: EDITOR,
    sections: [
      {
        id: "keep-the-town-center-busy",
        heading: "Keep the Town Center producing villagers",
        paragraphs: [
          "Villagers are the engine of everything else. Every idle Town Center is lost gathering time, and those losses compound over a match. Queue villagers continuously in the early game, then use the queue as a buffer while you manage scouting and build orders.",
          "You do not need to keep production running forever at maximum speed. The goal is to avoid long gaps. If you are about to fight or move your attention to a new base, queue a few villagers first so the economy keeps improving while you are busy.",
        ],
        bullets: [
          "Queue villagers before you scout or micro an army.",
          "Do not let the Town Center sit idle for long stretches.",
          "Balance food and wood so villagers do not stall production.",
          "Build houses before you need them.",
        ],
      },
      {
        id: "spend-resources",
        heading: "Spend resources before they pile up",
        paragraphs: [
          "A bank of unspent resources is not savings; it is production you have not started. Spend food on villagers and age advancement, wood on houses and farms, and gold on the units or technology your plan needs. If a resource is piling up, ask what you are waiting for.",
          "New players often save for a perfect army while the opponent spends on a smaller army, map control, and upgrades. A smaller force with a stronger economy behind it is usually in a better position than a large force that arrives too late.",
        ],
        callout: {
          type: "tip",
          title: "Build production before the army",
          body: "A barracks or stable with no units is not a plan. Add production buildings when you can keep them working, not just because they look reassuring.",
        },
      },
      {
        id: "scout-and-wall",
        heading: "Scout with a purpose",
        paragraphs: [
          "Your scout is not just a tourist. Use it to find nearby resources, identify the opponent's opening, and spot whether an attack is coming. A quick look at the opponent's base can tell you whether they are massing archers, cavalry, or infantry before those units arrive at your door.",
          "Walls are a tool, not a guarantee. A small wall around vulnerable villagers can buy time, but a wall that traps your army or ignores a gap is worse than no wall. Build with a plan for where your army will fight.",
        ],
        bullets: [
          "Find your starting resources before exploring far.",
          "Check the opponent's base early.",
          "Wall vulnerable villagers, not every open space.",
          "Leave a gate or opening for your own army.",
        ],
      },
      {
        id: "learn-one-opening",
        heading: "Learn one opening, then adapt",
        paragraphs: [
          "Build orders are useful because they remove early uncertainty. Pick one straightforward opening that matches a civilization you enjoy, practice it against the AI, and learn why each step matters. Once you can execute it without thinking, you can start adapting to the map and the opponent.",
          "Do not try to memorize every civilization at once. Pick a civ with a clear bonus, learn its power spike, and build a small set of responses. Game knowledge grows faster when you can compare new information to a plan you already understand.",
        ],
        callout: {
          type: "note",
          title: "The AI is a practice partner",
          body: "Use skirmish games to rehearse villager production, scouting, and one opening. Increase the difficulty when the basics feel automatic, not before.",
        },
      },
    ],
    tags: ["beginner", "economy", "build order", "villagers", "scouting", "rts"],
    featured: false,
  },
  {
    slug: "doom-eternal-first-campaign",
    title: "DOOM Eternal: Surviving the First Campaign Missions",
    gameSlug: "doom-eternal",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Build the combat loop before chasing upgrades: keep moving, use the chainsaw for ammo, and treat every demon as a resource problem with teeth.",
    intro:
      "DOOM Eternal is faster and more demanding than it first looks. The opening missions teach a combat loop that never really stops: damage enemies to open glory kills, use the chainsaw to refill ammunition, and keep swapping weapons instead of waiting for one reload. This guide stays spoiler-light and focuses on the habits that make the campaign manageable.",
    updatedAt: "2026-11-24",
    author: EDITOR,
    sections: [
      {
        id: "learn-the-resource-loop",
        heading: "Learn the resource loop",
        paragraphs: [
          "Health, armor, and ammunition all come from aggression. Glory kills restore health, the flame belch makes enemies drop armor, and the chainsaw refills ammo. If you are low on a resource, the game is usually telling you to get closer and use the tool that produces it rather than retreating to a corner.",
          "The chainsaw has fuel that recharges over time. You do not need to save every charge for a large demon; using one pip on a minor enemy is a normal way to keep your guns loaded. The flame belch and grenade are similarly practical tools, not emergency buttons.",
        ],
        bullets: [
          "Use the chainsaw regularly instead of treating it as a finisher.",
          "Flame belch groups of enemies before a fight to generate armor.",
          "Glory kill when health is low, but do not ignore nearby threats.",
          "Keep moving while you wait for a cooldown to return.",
        ],
        callout: {
          type: "tip",
          title: "The floor is not a home",
          body: "Standing still to line up a perfect shot is how a clean fight becomes a death. Fire while strafing, swap weapons, and use the dash to leave a bad angle.",
        },
      },
      {
        id: "swap-weapons",
        heading: "Swap weapons instead of reloading in place",
        paragraphs: [
          "DOOM Eternal rewards switching between weapons because each one has a role and a reload. The super shotgun handles close pressure, the rocket launcher punishes groups, and the plasma rifle is useful against shields and exposed weak points. A quick swap can keep damage flowing while another gun reloads.",
          "You do not need to memorize a complicated combo before the first mission. Learn one reliable opener for each weapon and practice moving between two of them. The combat system becomes much more readable once you stop treating each gun as a separate loadout.",
        ],
        callout: {
          type: "note",
          title: "Difficulty is a real choice",
          body: "The campaign is demanding on every setting. If you are learning the loop, a lower difficulty is a legitimate way to practice without turning every arena into a wall.",
        },
      },
      {
        id: "target-weak-points",
        heading: "Target weak points and dangerous enemies first",
        paragraphs: [
          "Many demons have a weak point or a weapon that can be destroyed. A well-placed shot can remove a cannon, a turret, or a ranged attack before it becomes a problem. Prioritize the enemies that control space, such as flying demons and heavies, rather than emptying magazines into the closest imp.",
          "The codex and the weapon mod descriptions explain what each tool is good at. Read them when a new enemy type appears, and use the right mod for the problem. A crowd-control mod can be more valuable than raw damage when the arena is already crowded.",
        ],
        bullets: [
          "Remove ranged weapons and turrets when you can.",
          "Use the appropriate mod for groups, shields, or exposed weak points.",
          "Clear flying enemies before they force you out of position.",
          "Do not spend all your heavy ammo on a single minor demon.",
        ],
      },
      {
        id: "upgrade-with-purpose",
        heading: "Upgrade with a purpose",
        paragraphs: [
          "Weapon mods, suit upgrades, and runes all compete for attention. Pick a small set that supports your combat loop: mobility, armor generation, ammo efficiency, or crowd control. A focused upgrade path is easier to use than a scattered collection of small bonuses.",
          "Explore missions for secrets, but do not let collection turn the campaign into a checklist. The combat arenas are the main event. If you are stuck, practice the resource loop and improve one weapon rather than restarting the mission for a different route.",
        ],
        callout: {
          type: "warning",
          title: "Slayer Gates are optional pressure",
          body: "Slayer Gates are difficult optional encounters. They are worth trying, but you can leave and return later. Do not let an optional challenge convince you that the main campaign is impossible.",
        },
      },
    ],
    tags: ["beginner", "combat loop", "chainsaw", "weapon swapping", "weak points", "fps"],
    featured: true,
  },
  {
    slug: "terraria-first-week",
    title: "Terraria: A Reliable First Week in a New World",
    gameSlug: "terraria",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Get a house, a bed, and a stable mining route before chasing bosses. A calm first week prevents a lot of unnecessary gravestones.",
    intro:
      "Terraria gives you almost no instructions and a world that can kill you in several directions. The first week is not about seeing everything; it is about turning a patch of dirt into a base and building enough equipment to survive the first real boss. This guide covers a durable early routine and avoids late-game spoilers.",
    updatedAt: "2026-11-24",
    author: EDITOR,
    sections: [
      {
        id: "secure-a-base",
        heading: "Secure a base before you explore far",
        paragraphs: [
          "Pick a spot near the spawn point and build a small house with walls, a door, a table, a chair, and a light source. Those pieces make it a valid NPC house, which is how Terraria's guide and merchant population begins. A bed sets your spawn point, so place one as soon as you can craft it.",
          "Do not worry about style yet. The first base is a workshop, storage room, and respawn point. Keep chests near the crafting area, put a furnace and anvil nearby, and leave room for NPC rooms as more characters arrive.",
        ],
        bullets: [
          "Build walls, not just a frame; NPC houses need enclosed space.",
          "Craft a bed and set your spawn before exploring underground.",
          "Keep a chest for ores, one for building materials, and one for gear.",
          "Place torches around the base to reduce enemy spawns nearby.",
        ],
        callout: {
          type: "tip",
          title: "Let the Guide help",
          body: "The Guide can show you crafting recipes when you talk to him and place an item in the crafting slot. Use him to learn what a new material can become before you sell it.",
        },
      },
      {
        id: "build-a-mining-route",
        heading: "Build a safe mining route",
        paragraphs: [
          "Early ore is underground, but a vertical shaft without a way back is a trap. Dig a sloped or stepped tunnel, place torches as you go, and keep a stack of blocks for bridging. A simple horizontal route from your base gives you a reliable place to farm stone, ore, and chests without getting lost.",
          "Listen for the sound of caves and water, and watch for pressure plates and traps in older underground structures. If a tunnel opens into a dark cavern, place a torch before stepping through. Light does not make you safe, but it makes danger visible.",
        ],
        callout: {
          type: "warning",
          title: "Do not dig straight down",
          body: "A straight shaft is fast until you fall into lava or a cave full of enemies. Use steps, platforms, or a sloped route so you can climb back out.",
        },
      },
      {
        id: "upgrade-the-basics",
        heading: "Upgrade tools, armor, and healing",
        paragraphs: [
          "Copper and iron are the first meaningful upgrade tier. Replace your starting tools with metal versions, craft a set of armor, and make a few healing potions from mushrooms and gel. A reinforced weapon and a stack of potions matter more than a house full of decorative furniture.",
          "Chests in the surface and underground layers often contain accessories that change movement or defense. Keep what fits your playstyle and store the rest. You do not need to carry every item you find; inventory space is a resource.",
        ],
        bullets: [
          "Upgrade your pickaxe and weapon before expanding the base.",
          "Craft armor for the damage tier you are facing.",
          "Carry healing potions and a stack of torches underground.",
          "Save accessories that improve movement or defense.",
        ],
      },
      {
        id: "prepare-for-the-first-boss",
        heading: "Prepare for the first boss instead of stumbling into it",
        paragraphs: [
          "Terraria's first bosses are triggered by items or events, not by a single story mission. Build an arena before you summon one: a flat area with platforms, campfires, and enough space to move. A prepared arena turns a chaotic fight into a readable one.",
          "Read the summoning item's description and ask the Guide what it does. If a boss appears at night and you are not ready, retreat to your base and wait for morning. The world will still be there, and so will the boss.",
        ],
        callout: {
          type: "note",
          title: "Progression is a ladder",
          body: "Each boss unlocks a new material or event. If a fight feels impossible, explore another biome or upgrade your gear before trying again. Terraria is designed for detours.",
        },
      },
    ],
    tags: ["beginner", "first week", "base building", "mining", "bosses", "survival"],
    featured: true,
  },
  {
    slug: "celeste-first-climb",
    title: "Celeste: Learning the Climb Without Punishing Yourself",
    gameSlug: "celeste",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Treat each screen as a small problem, build a reliable dash-and-climb rhythm, and use Assist Mode if the difficulty stops being interesting.",
    intro:
      "Celeste is a precise platformer, but precision is not the same thing as speed. The game teaches one movement idea at a time, then asks you to combine it with everything you already know. The first chapters are easiest when you slow down, read the room, and stop measuring every death as a failure.",
    updatedAt: "2026-11-23",
    author: EDITOR,
    sections: [
      {
        id: "one-screen-at-a-time",
        heading: "Solve one screen at a time",
        paragraphs: [
          "Each room in Celeste is a self-contained puzzle. Before you move, identify the exit, the hazards, and the one or two objects that change how you can move. You do not need to plan the whole chapter; you need a route through the screen in front of you.",
          "When a room feels impossible, stop attempting the full route and practice the first hard transition. Break the screen into two or three smaller movements. Once the opening is reliable, the rest of the room usually becomes easier to read.",
        ],
        bullets: [
          "Look for the exit before you start moving.",
          "Identify springs, moving platforms, and dash crystals first.",
          "Practice the first difficult jump before the full route.",
          "Pause after a death and name what went wrong.",
        ],
        callout: {
          type: "tip",
          title: "Death is a reset, not a score",
          body: "Celeste respawns you almost instantly for a reason. The game expects repetition. A short attempt that teaches you one timing is progress.",
        },
      },
      {
        id: "dash-and-climb",
        heading: "Build a reliable dash-and-climb rhythm",
        paragraphs: [
          "Madeline can run, jump, climb, and dash once before landing or touching a crystal. The dash is the core verb. It can be aimed in eight directions, and it refills when you land, grab a crystal, or touch certain objects.",
          "Climbing costs stamina. You can hold a wall for a short time, but you cannot hang forever. If a route depends on a long climb, look for a ledge, a jump, or a dash that resets your position instead of trying to outlast the stamina bar.",
        ],
        bullets: [
          "Aim the dash deliberately instead of mashing a direction.",
          "Land or touch a crystal to refill the dash.",
          "Climb in short bursts and jump before stamina runs out.",
          "Use the grab button to slow down, not to solve every room.",
        ],
      },
      {
        id: "assist-mode-is-a-tool",
        heading: "Use Assist Mode without apology",
        paragraphs: [
          "Assist Mode can slow the game, add extra dashes, or make Madeline invincible. It is available from the save-file screen and does not remove the story. If the difficulty is preventing you from enjoying the climb, turn it on and adjust it to your needs.",
          "The option is not a lesser version of the game. Celeste's story is about persistence and self-compassion; forcing yourself through a difficulty setting that makes you miserable misses the point. You can always turn assists off later if you want a harder run.",
        ],
        callout: {
          type: "note",
          title: "Accessibility is part of the design",
          body: "Assist Mode is a built-in feature, not a mod or a cheat. The game is designed to be finished by players with different needs and skill levels.",
        },
      },
      {
        id: "strawberries-are-optional",
        heading: "Leave the strawberries for later",
        paragraphs: [
          "Strawberries are optional collectibles, and many of them require a detour that is harder than the main route. You do not need them to finish the story. If a strawberry is making you hate a room, skip it and come back after you have more practice.",
          "The same goes for B-Sides and C-Sides. They are challenge content for players who want more. Finish the main climb first, then decide whether the harder versions are interesting. Celeste is generous about letting you choose your own difficulty.",
        ],
        callout: {
          type: "warning",
          title: "Do not grind a single room forever",
          body: "If a room has stopped being fun, take a break or move on. A fresh attempt after a pause is often better than another twenty minutes of frustration.",
        },
      },
    ],
    tags: ["beginner", "platforming", "dash", "climb", "assist mode", "strawberries"],
    featured: true,
  },
  {
    slug: "factorio-first-factory",
    title: "Factorio: The First Factory You Actually Need",
    gameSlug: "factorio",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Automate the boring steps first, leave room to expand, and stop hand-feeding furnaces before the factory has a chance to grow.",
    intro:
      "Factorio's opening hour is a negotiation between ambition and inventory space. The game gives you a crashed ship, a few resources, and a very large map. The fastest way to learn is to build a small factory that works, then improve the parts that slow you down instead of designing a perfect megabase before you have automated your first plates.",
    updatedAt: "2026-11-23",
    author: EDITOR,
    sections: [
      {
        id: "automate-the-first-steps",
        heading: "Automate the first steps",
        paragraphs: [
          "Your first goal is not a rocket. It is a reliable supply of iron plates, copper plates, and coal. Place miners on the ore patches, feed furnaces with belts and inserters, and route the output into chests or directly into the next machine. Hand-feeding furnaces teaches the system, but leaving them hand-fed teaches nothing.",
          "Once plates are moving, automate the ingredients you use constantly: belts, inserters, gears, and copper wire. A small assembler making belts saves more time than a large assembler making a weapon you rarely use.",
        ],
        bullets: [
          "Put miners directly on ore and belt the output to furnaces.",
          "Use inserters to move fuel and ore automatically.",
          "Automate belts, inserters, and gears before niche items.",
          "Store a buffer of plates so construction does not stall.",
        ],
        callout: {
          type: "tip",
          title: "Build for the next size up",
          body: "Leave space between production lines. A factory that can grow by adding another furnace or assembler is more useful than a compact design that must be torn down every hour.",
        },
      },
      {
        id: "belts-and-ratios",
        heading: "Learn a few ratios, not all of them",
        paragraphs: [
          "Factorio is full of ratios: furnaces per belt, assemblers per science pack, boilers per steam engine. You do not need to memorize the entire spreadsheet. Start with one rule: if a machine is waiting for input, add upstream production; if it is backing up with output, either use the item or stop building more of it.",
          "Belts have two lanes, and inserters can take from either side. A lane that looks full may still be starving one side of a machine. Watch the actual flow and adjust the layout rather than assuming a ratio is correct because it worked in a video.",
        ],
        callout: {
          type: "note",
          title: "Bottlenecks move",
          body: "The first bottleneck is usually mining, then smelting, then power, then logistics. Expect the problem to change as the factory grows. That is the game.",
        },
      },
      {
        id: "power-and-defense",
        heading: "Keep power and defense ahead of demand",
        paragraphs: [
          "Steam power is enough for the opening base, but it needs fuel and water. If the factory starts slowing down, check the power graph before assuming a belt is broken. Add boilers and engines when demand approaches capacity, not after a blackout stops the fuel supply.",
          "Biters are attracted by pollution. A few turrets around the mining outposts and a wall at the most exposed side are usually enough early on. Do not build a fortress around every inch of the base; spend that iron on production and keep the defended area manageable.",
        ],
        bullets: [
          "Check the power graph when machines slow down.",
          "Keep coal supplied to boilers automatically.",
          "Defend the pollution-facing side of the base first.",
          "Repair turrets and walls before expanding further.",
        ],
      },
      {
        id: "dont-overbuild",
        heading: "Do not overbuild before you understand the problem",
        paragraphs: [
          "A common first-factory mistake is building a huge production block for an item you do not need yet. Build a small version, watch where it backs up, and expand the part that matters. The factory should teach you what it needs next.",
          "Save before a large redesign and keep a manual backup of important saves. Factorio is stable, but a bad belt layout can take longer to fix than to rebuild. Iteration is faster when you are not afraid to demolish a line.",
        ],
        callout: {
          type: "warning",
          title: "The factory can wait",
          body: "If you are tired, stop. Factorio is very good at making one more belt feel urgent. A clear head is a better optimization tool than another hour of tired rebuilding.",
        },
      },
    ],
    tags: ["beginner", "automation", "belts", "power", "ratios", "factory"],
    featured: true,
  },
  {
    slug: "slay-the-spire-first-runs",
    title: "Slay the Spire: Building a Deck That Can Actually Win",
    gameSlug: "slay-the-spire",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Keep the deck small, pick cards for the fight in front of you, and stop treating every reward screen as a mandatory addition.",
    intro:
      "Slay the Spire is a card game about editing. The cards you add matter, but so do the cards you skip, the relics you build around, and the route you choose. The first runs are easier when you stop trying to collect every shiny card and start asking what your deck is trying to do.",
    updatedAt: "2026-11-22",
    author: EDITOR,
    sections: [
      {
        id: "keep-the-deck-small",
        heading: "Keep the deck small and focused",
        paragraphs: [
          "A smaller deck draws its best cards more often. Every card you add dilutes the chance of seeing the card that actually solves the fight. If a reward does not improve your current plan, skipping it is a legitimate choice, not a wasted opportunity.",
          "Look for a small number of strong interactions rather than a pile of individually decent cards. A deck built around strength gain, poison, or block can be powerful, but it needs enough support to function consistently. Adding every theme at once usually makes all of them weaker.",
        ],
        bullets: [
          "Skip card rewards that do not fit the deck.",
          "Remove basic Strikes and Defends when you can.",
          "Choose a main plan and let the deck support it.",
          "Do not add a card only because it is rare.",
        ],
        callout: {
          type: "tip",
          title: "Removing is a reward",
          body: "A removal at a shop can be more valuable than a new card. A tighter deck draws its key cards more reliably.",
        },
      },
      {
        id: "build-for-the-act",
        heading: "Build for the act in front of you",
        paragraphs: [
          "The Spire asks different questions in each act. Early fights reward cheap damage and block. Later fights punish decks that cannot scale or handle multiple enemies. Take cards that solve the next few fights, not the theoretical final boss.",
          "Elites are dangerous but rewarding. If your deck can handle an elite, the relic can define the run. If it cannot, take the safer path and build toward a later power spike. The map is a planning tool, not a straight line.",
        ],
        callout: {
          type: "note",
          title: "The route is part of the deck",
          body: "A campfire can upgrade a key card, a shop can remove a weak one, and an elite can add a relic. Choose the path that gives your deck what it needs.",
        },
      },
      {
        id: "read-the-enemy",
        heading: "Read the enemy before you play",
        paragraphs: [
          "Enemy intents tell you what is coming. Check whether the enemy will attack, block, buff, or debuff before committing a turn. A well-timed block can save more health than a greedy attack, especially when the next turn is dangerous.",
          "Card order matters too. Play setup cards before payoff cards, and use potions when they prevent a bad turn rather than saving them for a perfect moment. A potion that keeps a run alive is worth more than one held until the final boss.",
        ],
        bullets: [
          "Check enemy intent every turn.",
          "Use potions to prevent damage, not just to chase kills.",
          "Play powers and setup cards before attacks when the fight allows it.",
          "Do not forget relic effects; they often change the best line.",
        ],
      },
      {
        id: "learn-from-losses",
        heading: "Treat a lost run as information",
        paragraphs: [
          "A death is not wasted time. Look at the deck, the relics, and the fight that ended the run. Did the deck lack damage, block, card draw, or scaling? Did you take a route your deck could not handle? The answer is usually a specific gap, not a vague lack of skill.",
          "Unlocks and ascension levels add more content over time, but you do not need to chase them immediately. Learn one character, one main strategy, and a few reliable answers. The game opens up when the basics stop feeling random.",
        ],
        callout: {
          type: "warning",
          title: "Do not force a build",
          body: "If the cards for your favorite strategy never appear, adapt. The best deck is the one the Spire is actually offering you.",
        },
      },
    ],
    tags: ["beginner", "deckbuilding", "cards", "relics", "routes", "roguelike"],
    featured: true,
  },
  {
    slug: "kingdom-come-first-hours",
    title: "Kingdom Come: Deliverance — A Spoiler-Light Start in Bohemia",
    gameSlug: "kingdom-come-deliverance",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Train with real weapons, keep a save supply, and treat reputation and clothing as part of the build rather than cosmetic extras.",
    intro:
      "Kingdom Come: Deliverance is an RPG that asks you to live inside its rules. Henry is not a superhero, combat is deliberately awkward at the start, and the world remembers how you behave. The opening hours are easier if you accept that training, preparation, and a clean shirt matter as much as a good sword.",
    updatedAt: "2026-11-22",
    author: EDITOR,
    sections: [
      {
        id: "train-before-you-fight",
        heading: "Train before you pick a fight",
        paragraphs: [
          "Henry begins with almost no combat skill. The training ring is not a tutorial you can skip; it is where you learn the timing of strikes, blocks, and clinches without risking a real save. Spend time with the combat trainer before wandering into bandit camps.",
          "Combat is about stance, distance, and stamina. Watch the opponent's weapon and body, not just the health bar. A wild swing that leaves you exhausted is worse than a measured attack and a step back. Run away from fights you cannot win; the game does not reward pride.",
        ],
        bullets: [
          "Complete the basic combat training before exploring dangerous roads.",
          "Keep an eye on stamina; exhaustion turns a fair fight into a quick loss.",
          "Use the correct weapon for your skill level.",
          "Retreat and heal instead of forcing a losing duel.",
        ],
        callout: {
          type: "tip",
          title: "Practice is progress",
          body: "The training arena lets you repeat the basics without losing gear or time. Use it until the controls feel less like a struggle.",
        },
      },
      {
        id: "plan-your-saves",
        heading: "Plan your saves around Saviour Schnapps",
        paragraphs: [
          "Manual saving is tied to Saviour Schnapps, and sleep can also save the game in some circumstances. That makes save management part of the adventure. Carry a small supply, but do not drink it constantly just to undo every conversation.",
          "If you are about to enter a new town, a major fight, or a suspicious quest, save deliberately. If you are experimenting with theft or a risky dialogue, know what you are willing to lose. The game is more interesting when saves are a resource rather than a rewind button.",
        ],
        callout: {
          type: "warning",
          title: "Alcohol has a cost",
          body: "Saviour Schnapps is alcoholic. Drinking several in a row can affect Henry's state. Treat it as a tool with a side effect, not a free checkpoint.",
        },
      },
      {
        id: "reputation-and-clothing",
        heading: "Reputation and clothing are part of the build",
        paragraphs: [
          "People react to Henry's appearance, reputation, and behavior. Bloody, dirty, or expensive clothing sends a different message than clean peasant clothes. Washing, repairing gear, and choosing the right outfit can change how a conversation starts.",
          "Reputation is local. Helping one village does not automatically make another trust you. Pay attention to how guards, merchants, and ordinary people respond, and avoid treating every town as the same set of shopkeepers. The social system is part of the simulation, not a cosmetic layer.",
        ],
        bullets: [
          "Keep a change of clothes for towns and formal meetings.",
          "Wash and repair gear before important conversations.",
          "Do not assume a good deed travels with you to the next town.",
          "Read the dialogue and choose responses that fit Henry's situation.",
        ],
      },
      {
        id: "learn-a-trade",
        heading: "Learn a trade and make friends",
        paragraphs: [
          "Henry is not a blank slate with a sword. Alchemy, lockpicking, hunting, reading, and combat all improve through use. Pick one or two skills that match your idea of the character and practice them deliberately rather than spreading every evening across the whole map.",
          "Side quests often teach a system or introduce a person who can help later. They are also where the game's tone lives: small disputes, local politics, and ordinary people trying to survive a war. Do a few, but leave room for the main road when you are ready to move on.",
        ],
        callout: {
          type: "note",
          title: "No chosen-one shortcut",
          body: "Henry becomes capable through training, equipment, and relationships. If a challenge feels impossible, the answer is usually preparation, not a hidden power.",
        },
      },
    ],
    tags: ["beginner", "bohemia", "combat", "saving", "reputation", "historical"],
    featured: true,
  },
  {
    slug: "undertale-first-run",
    title: "Undertale: A Spoiler-Light First Run",
    gameSlug: "undertale",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "How to start Undertale without grinding, how mercy works, and why your save file is part of the story.",
    intro:
      "Undertale is short enough to finish in a weekend, but it is built around choices that change what the game remembers. This guide covers the first few hours without naming endings, major twists, or specific story events.",
    updatedAt: "2026-11-30",
    author: EDITOR,
    sections: [
      {
        id: "read-the-battle-menu",
        heading: "Read the battle menu before you choose a route",
        paragraphs: [
          "Every encounter opens with four options: FIGHT, ACT, ITEM, and MERCY. FIGHT is the obvious one, but ACT lets you check an enemy, talk to it, or perform a specific action. MERCY is how you end a fight without killing, though sparing usually requires the right conditions rather than pressing the button immediately.",
          "Pay attention to enemy dialogue and the flavor text. Those lines are hints. If an enemy is not ready to be spared, keep using ACT, survive the bullet patterns, and look for a change in the text. The game is teaching you its rules through the encounter itself.",
        ],
        callout: {
          type: "tip",
          title: "Check first, act second",
          body: "The Check option costs a turn but tells you what you are dealing with. Information is usually worth more than an extra hit.",
        },
      },
      {
        id: "choose-a-route",
        heading: "Choose a route with intention",
        paragraphs: [
          "Undertale tracks how you resolve encounters. A pacifist run avoids killing, a neutral run mixes choices, and a violent route commits to killing. You do not need a step-by-step checklist to start; the important thing is to decide what kind of run you want and be consistent.",
          "If you are aiming for pacifism, do not grind random encounters for levels. Fight only when you have to and use ACT and MERCY to end battles. If you change your mind later, the game will respond, but some consequences are not undone by a simple reset.",
        ],
        callout: {
          type: "note",
          title: "Spoilers are part of the design",
          body: "The game's best moments depend on surprise. A guide that lists every event can flatten the experience, so this one stays at the level of systems.",
        },
      },
      {
        id: "explore-at-your-own-pace",
        heading: "Treat exploration as pacing",
        paragraphs: [
          "The Underground is full of puzzles, signs, and small conversations. Save points heal you and mark progress, so touch them when you find them. Talk to NPCs more than once; some of the best jokes and hints are optional.",
          "Do not hoard healing items for a perfect run. If a fight is wearing you down, use what you have and move on. The game is not built around resource scarcity, and a comfortable inventory makes experimentation easier.",
        ],
        bullets: [
          "Save at every save point you pass.",
          "Talk to NPCs until their dialogue starts repeating.",
          "Use items when they solve a problem; they are not trophies.",
          "Leave a route if it stops being fun and start a new file.",
        ],
      },
      {
        id: "protect-the-surprise",
        heading: "Keep a clean save and protect the surprise",
        paragraphs: [
          "Undertale is short, and its routes are different enough to justify a second file. Keep one save for your main run and start a separate file if you want to experiment. Before a major decision, know whether you are willing to live with the result.",
          "Avoid reading full route guides on your first pass. If you get stuck, look up the specific room or battle rather than the whole ending. The game is more interesting when you have to interpret its signals yourself.",
        ],
        callout: {
          type: "warning",
          title: "Resetting is not always a clean slate",
          body: "The game may remember more than a normal save file suggests. That is intentional, and it is part of the experience.",
        },
      },
    ],
    tags: ["beginner", "pacifist", "mercy", "battle system", "spoiler light", "rpg"],
    featured: true,
  },
  {
    slug: "valheim-first-viking",
    title: "Valheim: Your First Viking, First Base, and First Boss",
    gameSlug: "valheim",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Start with food, a roof, and a plan for the first boss instead of sprinting into the Black Forest with an empty stomach.",
    intro:
      "Valheim is generous with freedom and stingy with explanations. The first hours are about turning a patch of meadow into a place you can return to, then using that base to push into the next biome without losing everything.",
    updatedAt: "2026-11-30",
    author: EDITOR,
    sections: [
      {
        id: "build-small-first",
        heading: "Build a small base before a big one",
        paragraphs: [
          "A workbench, a bed, a fire, and a roof are the first real milestones. The bed sets your respawn point, the fire keeps you warm, and the workbench unlocks repairs and early crafting. A small enclosed room with a door and a chimney is enough for the first nights.",
          "Smoke needs a way out. A fire indoors without ventilation can fill the room and hurt you. Leave a gap in the roof or build a chimney, and keep the bed close to the fire so the comfort bonus is easy to maintain. Do not expand until you have a stable food supply.",
        ],
        callout: {
          type: "tip",
          title: "Repair before you explore",
          body: "The workbench can repair your gear without consuming materials. Make a habit of topping up before every trip; a broken weapon is worse than a full inventory.",
        },
      },
      {
        id: "food-is-a-budget",
        heading: "Food is a budget, not a buffet",
        paragraphs: [
          "Valheim's food system uses three slots, each with health and stamina values. Cooked meat, berries, mushrooms, and honey are early staples. Raw meat is a poor use of a slot; cooking it improves the values and makes the next fight more forgiving.",
          "Eat before a dangerous trip, not after. A stamina-heavy meal helps with running, chopping, and dodging, while a health-heavy meal helps you survive a mistake. Carry a stack of cooked food and do not let the slots sit empty.",
        ],
        bullets: [
          "Cook meat on a spit instead of eating it raw.",
          "Mix one stamina food with two health foods for general exploring.",
          "Keep a spare meal in the boat or base chest.",
          "Do not save your best food for a boss you have not scouted yet.",
        ],
      },
      {
        id: "respect-the-biome-order",
        heading: "Respect the biome order",
        paragraphs: [
          "The Meadows teach the basics. The Black Forest introduces harder enemies and the first boss, Eikthyr. Summon Eikthyr at the altar with two deer trophies, prepare a clear fighting area, and use the abilities it unlocks to push into the next biome. Skipping ahead usually means losing a corpse run.",
          "Each biome adds a resource wall: tin and copper, then iron, then silver. Build the next tier of tools before treating a new biome as a normal place to explore. If enemies take too many hits, you are probably in the wrong biome or using the wrong gear.",
        ],
        callout: {
          type: "warning",
          title: "Corpse runs compound mistakes",
          body: "If you die far from home with your best gear, do not immediately run back into the same fight. Craft a backup weapon, eat properly, and clear the route first.",
        },
      },
      {
        id: "sail-with-a-plan",
        heading: "Sail with a plan, not a whim",
        paragraphs: [
          "Boats are how Valheim becomes an open-world game. A raft is slow and fragile; a karve is a better first proper ship. Carry materials for a portal, keep food and a spare weapon on board, and do not overload a small ship in rough water.",
          "Mark your home on the map and note any useful coastline. Sailing at night or in a storm is dramatic, but it is also how cargo ends up at the bottom of the ocean. Travel during the day until you know the route.",
        ],
        callout: {
          type: "note",
          title: "The sea is not a safe shortcut",
          body: "Weather, currents, and serpents can turn a short crossing into a recovery operation. A longer coastal route is often faster than losing a ship and its cargo.",
        },
      },
    ],
    tags: ["beginner", "base building", "food", "eikthyr", "sailing", "survival"],
    featured: true,
  },
  {
    slug: "project-zomboid-first-week",
    title: "Project Zomboid: Surviving the First Week",
    gameSlug: "project-zomboid",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Find a safe house, manage noise, and avoid the fight you do not need. A spoiler-light plan for the first seven days.",
    intro:
      "Project Zomboid does not give you a hero's toolkit. You start with a house, a few supplies, and a world that is already ending. The first week is about building a routine that keeps you alive long enough to learn the systems.",
    updatedAt: "2026-11-30",
    author: EDITOR,
    sections: [
      {
        id: "choose-a-safe-house",
        heading: "Choose a safe house, not a fortress",
        paragraphs: [
          "Look for a house with a second floor, at least two exits, and a water source nearby. Curtains matter: they block line of sight and make a room less attractive to zombies. A small, controllable space is better than a large building with too many windows.",
          "Do not barricade every opening on day one. You need a way out if a horde finds you, and a house that traps you is a coffin. Secure the room you sleep in first, then expand outward as you find tools and materials.",
        ],
        bullets: [
          "Prefer a second-floor bedroom with a window escape.",
          "Cover windows with sheets before the first night.",
          "Keep a weapon and a bag near the bed.",
          "Clear the immediate block before moving in.",
        ],
      },
      {
        id: "water-and-food",
        heading: "Water and food are infrastructure",
        paragraphs: [
          "Collect pots, pans, water bottles, and canned food early. A can opener is worth carrying, and a cooking pot lets you purify water and prepare meals. Utilities will not last forever, so treat every working sink and refrigerator as a temporary resource.",
          "Eat regularly and cook when you can. A full stomach supports healing and stamina, while hunger weakens everything else. Do not eat unknown food just because it is available; food poisoning is a bad way to lose a run.",
        ],
        callout: {
          type: "tip",
          title: "Fill containers before the water stops",
          body: "Bottles, pots, and bathtubs can hold water for later. When the taps run dry, a stocked house is worth more than a fancy weapon.",
        },
      },
      {
        id: "noise-is-the-enemy",
        heading: "Noise is the real enemy",
        paragraphs: [
          "Running, breaking windows, car alarms, and gunshots all carry. Zombies are attracted to sound, and a single noisy mistake can pull a block's worth of them toward you. Crouch when moving through dangerous areas and close doors behind you.",
          "Melee combat is quieter than firearms, but it is not silent. Fight one or two zombies at a time, use fences and windows to control approach angles, and retreat when a group starts to gather. A survivor who runs away lives to loot another day.",
        ],
        callout: {
          type: "warning",
          title: "Do not fire a gun to solve a small problem",
          body: "Guns are loud and can turn a manageable street into a horde. Save them for emergencies or for situations where the alternative is certain death.",
        },
      },
      {
        id: "scratches-and-infection",
        heading: "Treat every scratch as serious",
        paragraphs: [
          "Injuries need cleaning and bandaging, and bites can transmit the infection. A scratch is not automatically fatal, but it is dangerous enough to change your plans. Rest, keep the wound clean, and watch for symptoms instead of pretending a bad roll did not happen.",
          "Carry bandages and disinfectant when you can. If you are injured, avoid unnecessary fights and prioritize a safe place to recover. The game is designed around consequences; a survivor who ignores a wound often loses the run to a later mistake.",
        ],
        callout: {
          type: "warning",
          title: "Infection changes the plan",
          body: "If you are bitten, do not assume you have unlimited time. Secure your base, sort your gear, and decide what you want to do with the run.",
        },
      },
      {
        id: "build-a-daily-routine",
        heading: "Build a daily routine",
        paragraphs: [
          "Loot in the morning, return before dark, and leave enough time to cook, clean, and repair. A routine reduces the number of decisions you make while tired or hungry, and it makes it easier to notice when something is wrong.",
          "Check your moodles, your weapon condition, and your exits before you sleep. Keep a small go-bag with food, water, bandages, and a backup weapon. The goal is not to clear the map; it is to make it to tomorrow with options.",
        ],
        bullets: [
          "Loot nearby houses first and expand your radius slowly.",
          "Return home before sunset while you are still learning.",
          "Repair or replace your main weapon before it breaks.",
          "Keep one bag packed for an emergency evacuation.",
        ],
      },
    ],
    tags: ["beginner", "safe house", "noise", "infection", "survival", "knox country"],
    featured: true,
  },
  {
    slug: "rimworld-first-colony",
    title: "RimWorld: A First Colony That Does Not Collapse",
    gameSlug: "rimworld",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Prioritize food, shelter, and a stockpile before you recruit everyone. A practical start for a small colony.",
    intro:
      "RimWorld is less about winning than about managing a chain of problems. The first colony should be small, stable, and boring enough to survive its first raids. This guide focuses on the decisions that keep a settlement from collapsing in its first season.",
    updatedAt: "2026-11-30",
    author: EDITOR,
    sections: [
      {
        id: "choose-a-storyteller",
        heading: "Choose a storyteller you can learn from",
        paragraphs: [
          "The storyteller controls the pace and size of events. Cassandra Classic builds toward escalating challenges, Phoebe Chillax gives more breathing room, and Randy Random is unpredictable by design. For a first colony, a lower difficulty and a predictable storyteller make it easier to see the consequences of your decisions.",
          "You can play on reload-anytime while learning. Commitment mode is dramatic, but it is a harsh teacher when you are still figuring out how food, temperature, and raids interact.",
        ],
        callout: {
          type: "tip",
          title: "Boring is a valid strategy",
          body: "A colony that spends its first week cooking, building, and researching is not falling behind. Stability is what lets you survive the first real crisis.",
        },
      },
      {
        id: "first-priorities",
        heading: "First priorities: food, shelter, and a stockpile",
        paragraphs: [
          "Start with a small growing zone, a place to store food, and simple bedrooms. Rice grows quickly; potatoes and corn are useful in different climates. Build a table and chairs, because eating without a table creates unnecessary mood penalties.",
          "Keep your stockpile indoors and out of the rain. Set up a butcher table and a simple kitchen when you can, and make sure your cook is not also your only researcher and builder. The first base does not need to be beautiful, but it does need to function.",
        ],
        bullets: [
          "Plant a small crop before expanding the base.",
          "Build a roofed stockpile for food and materials.",
          "Give every colonist a bed and a place to eat.",
          "Keep a reserve of simple meals.",
        ],
      },
      {
        id: "work-priorities",
        heading: "Work priorities beat micromanagement",
        paragraphs: [
          "Open the work tab and assign jobs deliberately. A colonist who is good at cooking should cook; a colonist who cannot fight should not be your first line of defense. Manual priorities let you put critical jobs ahead of low-value tasks without constantly dragging pawns around.",
          "Bills are your friend. Set a target number of meals, keep a small stock of components, and avoid queueing enormous projects that consume all your materials. A colony with clear priorities runs itself; a colony with none needs constant attention.",
        ],
        callout: {
          type: "note",
          title: "Specialists are fragile",
          body: "A single cook or doctor is a single point of failure. Train a backup before you need one, and do not send your only skilled colonist into every fight.",
        },
      },
      {
        id: "defense-is-part-of-the-base",
        heading: "Defense is part of the base",
        paragraphs: [
          "Raids are not an interruption; they are part of the design. Build with chokepoints, keep cover available, and make attackers come through a controlled approach rather than an open field. Sandbags, walls, and doors shape the fight before it starts.",
          "Draft colonists when a raid arrives, position them behind cover, and focus fire on the most dangerous target. Keep medicine and a clean hospital area ready. Do not wall off the entire map early; a smaller, defensible base is easier to protect than a sprawling one.",
        ],
        bullets: [
          "Create one clear approach to your base.",
          "Put cover where colonists can use it.",
          "Keep a stock of medicine and herbal medicine.",
          "Do not send unarmed colonists into melee.",
        ],
      },
      {
        id: "mood-health-wealth",
        heading: "Mood, health, and wealth are connected",
        paragraphs: [
          "Colonists need food, sleep, recreation, beauty, and reasonable rooms. Mood breaks are easier to prevent than to fix, so check the needs tab before a crisis. A beautiful dining room and a few recreational objects can carry a colony through a hard week.",
          "Wealth affects raid size. Stockpiling enormous amounts of silver or unused equipment makes the colony a bigger target. Build what you need, sell what you do not, and keep your defenses growing alongside your resources.",
        ],
        callout: {
          type: "warning",
          title: "Do not ignore infections",
          body: "A minor wound can become a serious infection without a doctor and medicine. Treat injuries early, and keep your hospital clean and stocked.",
        },
      },
    ],
    tags: ["beginner", "colony", "work priorities", "defense", "mood", "food"],
    featured: true,
  },
  {
    slug: "dead-cells-first-runs",
    title: "Dead Cells: What to Learn From Your First Runs",
    gameSlug: "dead-cells",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Treat each death as information. Here is how to read builds, scrolls, and enemy patterns without grinding.",
    intro:
      "Dead Cells is designed to kill you, but it is also designed to teach you something each time. The first runs are not a test of reflexes alone; they are a lesson in reading the build, the route, and the fight in front of you.",
    updatedAt: "2026-11-30",
    author: EDITOR,
    sections: [
      {
        id: "build-around-one-color",
        heading: "Build around one color",
        paragraphs: [
          "Weapons and skills scale with Brutality, Tactics, or Survival. Scrolls raise one of those stats and increase the damage of matching gear. Spreading scrolls across all three colors usually leaves you with a collection of weak tools instead of a build.",
          "Pick the color that matches the weapon you enjoy, then favor scrolls and gear in that color. A strong melee build wants Brutality; a ranged or turret build leans Tactics; a shield-heavy, high-health build leans Survival. You can still carry an off-color utility item, but your damage should have a clear home.",
        ],
        callout: {
          type: "tip",
          title: "Synergy beats raw numbers",
          body: "A weapon that applies a status effect and a skill that punishes that status can outperform two individually stronger items. Read the affixes before you sell or recycle.",
        },
      },
      {
        id: "health-is-a-route-resource",
        heading: "Health is a route resource",
        paragraphs: [
          "Your health flask is limited, and healing between biomes is not guaranteed. Every fight you take is a trade between loot, cells, and the health you might lose. Avoid unnecessary enemies when your flask is low, and do not open a cursed chest unless you can clear the curse safely.",
          "Route choices matter. Timed doors reward speed, while kill doors reward thorough clearing. Neither is mandatory. Pick the route that matches your build and your current health, not the one a speedrunner would choose.",
        ],
        bullets: [
          "Do not fight every enemy in a biome.",
          "Save at least one flask charge for the boss.",
          "Clear curses before opening another cursed chest.",
          "Choose timed or kill doors based on your build.",
        ],
      },
      {
        id: "learn-patterns",
        heading: "Learn enemy patterns before chasing damage",
        paragraphs: [
          "Most enemies telegraph their attacks. Learn the wind-up, the range, and the recovery window before trying to squeeze in extra hits. Dodging through an attack is often safer than backing away, and a shield can turn a defensive read into a parry.",
          "Do not panic-roll. Rolling has a recovery window, and repeated rolls can leave you out of position. Stay calm, watch the enemy, and punish the opening you understand. A slower fight you survive is better than a fast fight you lose.",
        ],
        callout: {
          type: "warning",
          title: "Elites change the rules",
          body: "Elite enemies have extra abilities and can punish autopilot. Clear the room first, keep an escape route, and do not assume a normal enemy pattern applies.",
        },
      },
      {
        id: "spend-cells-with-purpose",
        heading: "Spend cells and unlock with purpose",
        paragraphs: [
          "Cells are lost if you die before spending them. Bank them at the collector when you can, and prioritize permanent upgrades that improve every run. The Legendary Forge is a long-term investment; blueprints add variety, but variety is not always power.",
          "Unlock new weapons to find a playstyle you like, but do not feel obligated to use everything. Boss Cells add difficulty for players who want it, and Assist Mode is available if you want to adjust the experience. Neither choice is a moral failing.",
        ],
        bullets: [
          "Spend cells before a boss if you are likely to die.",
          "Prioritize permanent health and flask upgrades early.",
          "Unlock weapons selectively instead of flooding the loot pool.",
          "Use Assist Mode if the base difficulty is not fun.",
        ],
      },
    ],
    tags: ["beginner", "builds", "scrolls", "routes", "boss cells", "roguelike"],
    featured: true,
  },
  {
    slug: "cuphead-first-bosses",
    title: "Cuphead: Learning the First Bosses Without Rage-Quitting",
    gameSlug: "cuphead",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Read telegraphs, use the right shot, and treat each phase as a separate problem.",
    intro:
      "Cuphead is difficult, but it is rarely unfair. The bosses are built from readable patterns, and most deaths come from trying to deal damage before you understand the phase. This guide covers the habits that make the early fights manageable.",
    updatedAt: "2026-11-30",
    author: EDITOR,
    sections: [
      {
        id: "pick-the-right-shot",
        heading: "Pick the right shot for the phase",
        paragraphs: [
          "The Peashooter is reliable, the Spread is powerful at close range, the Chaser trades damage for ease of use, and the Lobber rewards positioning. Different phases favor different weapons, so switch when the fight asks for it instead of forcing one gun through everything.",
          "Parry pink objects whenever you can. Parries build your super meter and often open a safer path through a pattern. If a pink object is in the way, treat it as a resource rather than an obstacle.",
        ],
        callout: {
          type: "tip",
          title: "Damage is not the first goal",
          body: "Spend the first attempts learning where the safe spots are. Once you can survive a phase, the damage window becomes obvious.",
        },
      },
      {
        id: "learn-one-phase",
        heading: "Learn one phase at a time",
        paragraphs: [
          "Bosses usually change patterns partway through. Do not try to learn the whole fight at once. Focus on surviving the current phase, note the cue that ends it, and treat the next phase as a new problem.",
          "If you keep dying at the same moment, stop attacking and watch. The tell is usually there: a wind-up, a sound, a change in the background. Cuphead rewards attention more than raw reaction speed.",
        ],
        bullets: [
          "Watch the boss, not just your character.",
          "Learn the transition cue before trying to skip it.",
          "Use the retry button instead of restarting the whole run.",
          "Take a break when attempts start blurring together.",
        ],
      },
      {
        id: "use-parry-and-super",
        heading: "Use the parry and super meter",
        paragraphs: [
          "The super meter fills as you deal damage and parry pink objects. Do not hoard it for a perfect moment; a well-timed super can delete a dangerous phase or give you the breathing room to finish a fight.",
          "Parrying is also a movement tool. It can carry you over hazards, reset your jump, and create space. Practice it on early enemies until the timing feels natural.",
        ],
        callout: {
          type: "warning",
          title: "Do not panic-fire",
          body: "Holding the shoot button is fine, but spraying while dodging can pull you into a hitbox. Aim with intent, especially in the tighter phases.",
        },
      },
      {
        id: "simple-mode-and-coop",
        heading: "Simple Mode and co-op are tools",
        paragraphs: [
          "Simple Mode changes boss patterns and difficulty, and it is a legitimate way to learn a fight. Some progress and rewards require Regular difficulty, so use Simple Mode as practice rather than as a permanent shortcut.",
          "Local co-op adds a second player and a revive mechanic, but it also adds chaos. If you are learning a boss, solo attempts may be clearer. If you are playing for fun, co-op is one of the best ways to experience the game.",
        ],
        callout: {
          type: "note",
          title: "No cheat codes required",
          body: "Cuphead has no official cheat console. Practice, weapon switching, and Simple Mode are the supported ways to make the game easier.",
        },
      },
    ],
    tags: ["beginner", "bosses", "parry", "weapons", "simple mode", "co-op"],
    featured: true,
  },
  {
    slug: "outer-wilds-first-loop",
    title: "Outer Wilds: How to Start Without Spoiling the Mystery",
    gameSlug: "outer-wilds",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Follow the signals, keep notes, and treat the time loop as a schedule rather than a failure.",
    intro:
      "Outer Wilds is a game about being curious in a place that is designed to be investigated. It gives you very little direction on purpose. This guide covers the habits that make the first loops productive without naming the discoveries you are meant to make yourself.",
    updatedAt: "2026-12-01",
    author: EDITOR,
    sections: [
      {
        id: "let-curiosity-choose",
        heading: "Let curiosity pick the first destination",
        paragraphs: [
          "Talk to the Hearthians around the village before you leave. They introduce the solar system, the ship, and the equipment you will use. Once you launch, the ship log records what you have seen and hints at what is still unresolved.",
          "You do not need to visit every planet in a fixed order. Pick the signal or landmark that interests you, go there, and follow the thread until it runs out. The game is built so that several mysteries can be pursued at once.",
        ],
        callout: {
          type: "tip",
          title: "Use the ship log's rumor mode",
          body: "The log connects clues and marks places with more to find. Check it after each loop instead of relying on memory alone.",
        },
      },
      {
        id: "treat-the-loop-as-a-schedule",
        heading: "Treat the 22-minute loop as a schedule",
        paragraphs: [
          "The supernova is not a punishment. It is a timer that changes what is possible. Some locations are only accessible early in the loop, while others open up as the planets move. Rest at a campfire if you need to pass time quickly.",
          "If you are close to a discovery when the loop ends, you still keep the knowledge. The next version of you can go straight back with a better plan. Do not feel pressure to finish everything in one attempt.",
        ],
      },
      {
        id: "take-notes-outside-the-game",
        heading: "Take notes outside the game",
        paragraphs: [
          "The ship log is good, but a notebook is better for connecting clues across planets. Write down names, symbols, locations, and the time of day when something happens. The game rewards players who notice patterns.",
          "Avoid reading a full walkthrough on the first playthrough. If you are stuck, look up the specific planet or mechanic you are missing rather than the solution to the whole mystery. The discoveries are the reward.",
        ],
        bullets: [
          "Note which planet or moon each clue belongs to.",
          "Record time-sensitive observations.",
          "Revisit places after learning new information.",
          "Ask a traveler or read a Nomai wall again when a clue stops making sense.",
        ],
      },
      {
        id: "learn-your-equipment",
        heading: "Learn your equipment early",
        paragraphs: [
          "The jetpack, landing camera, scout launcher, and translator are your main tools. Practice matching velocity and landing gently before you attempt tricky maneuvers. A clumsy landing can end a loop before you reach the mystery.",
          "The translator is central to the game. Read both the text and the diagrams on Nomai walls; many clues are visual as well as verbal. The scout launcher can mark locations and test environments, so experiment with it.",
        ],
        callout: {
          type: "note",
          title: "No upgrades, no shame",
          body: "There is no gear treadmill here. If a route feels impossible, you are probably missing a piece of knowledge rather than a power-up.",
        },
      },
    ],
    tags: ["beginner", "time loop", "ship log", "exploration", "notes", "spoiler light"],
    featured: true,
  },
  {
    slug: "binding-of-isaac-first-runs",
    title: "The Binding of Isaac: Rebirth - First Runs Without a Wiki",
    gameSlug: "binding-of-isaac-rebirth",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Learn the floor loop, respect your hearts, and stop treating every item as an automatic upgrade.",
    intro:
      "The Binding of Isaac: Rebirth throws a huge item pool at new players and expects them to learn by dying. The first runs are easier when you focus on survival, map reading, and a few durable habits instead of trying to memorize every item at once.",
    updatedAt: "2026-12-01",
    author: EDITOR,
    sections: [
      {
        id: "learn-the-floor-loop",
        heading: "Learn the floor's rhythm",
        paragraphs: [
          "Each floor is a small map of rooms. Clear a room to open its doors, collect pickups, and look for the treasure room, shop, and boss room. Keys, bombs, and coins are route currency: a key spent on a treasure room is usually better than a key spent on a low-value chest.",
          "Do not rush straight to the boss. Exploring a floor gives you items, coins, and health, and it helps you learn the room types. If a room looks too dangerous or your health is low, leave it and come back on a later run.",
        ],
        bullets: [
          "Check the map after every room.",
          "Save keys for treasure rooms and important doors.",
          "Use bombs on tinted rocks and blocked paths when you have spares.",
          "Leave a floor if you are low on health and the boss is optional.",
        ],
      },
      {
        id: "survival-stats-matter",
        heading: "Survival stats are real stats",
        paragraphs: [
          "Damage is satisfying, but health, speed, and tears are what keep a run alive. A slow character with one red heart is fragile even if the damage number is high. Speed helps you dodge tear patterns; tears determine how often you can attack; health buys mistakes.",
          "Be careful with deals that cost hearts. A powerful item is not worth a run if it leaves you one hit from death. Learn to recognize when an item improves your current situation instead of chasing a perfect synergy.",
        ],
        callout: {
          type: "tip",
          title: "One heart is not a build",
          body: "If an item costs health, check your current hearts and the next floor before accepting. The best item is the one that lets you keep playing.",
        },
      },
      {
        id: "items-are-context",
        heading: "Items are context, not just power",
        paragraphs: [
          "Items in Rebirth can change your tears, add familiars, alter your movement, or transform your body. Some are straightforward damage upgrades; others are situational tools. Read the effect and think about how it fits the run you actually have.",
          "Active items share a charge slot, so carrying three actives usually means using none of them well. Trinkets are smaller, but they can still shape a run. Try things, notice what changed, and do not assume a familiar face is always a weak pick.",
        ],
        callout: {
          type: "note",
          title: "You do not need the wiki for every item",
          body: "Pick up unfamiliar items and watch what happens. A few surprising runs will teach you more than memorizing a tier list.",
        },
      },
      {
        id: "dying-is-the-content",
        heading: "Dying is the content",
        paragraphs: [
          "Unlocks are tied to completing runs with different characters and routes. Every death adds to the pool of things you have seen, even if the run did not finish. The game expects hundreds of short attempts, not a single careful campaign.",
          "Try a new character after a few runs, but do not feel pressured to unlock everything immediately. Repentance and Repentance+ add alternate paths and more complex secrets. Those are long-term goals, not requirements for enjoying the basement.",
        ],
        bullets: [
          "Treat each run as a scouting trip.",
          "Try one new item or room type per run.",
          "Unlock characters gradually instead of grinding one goal.",
          "Take a break when runs start to blur together.",
        ],
      },
    ],
    tags: ["beginner", "floors", "items", "health", "unlocks", "roguelike"],
    featured: true,
  },
  {
    slug: "darkest-dungeon-first-expedition",
    title: "Darkest Dungeon: Your First Expedition and a Roster That Survives",
    gameSlug: "darkest-dungeon",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Build a party with clear roles, treat stress as a second health bar, and learn when to retreat.",
    intro:
      "Darkest Dungeon is a game about attrition. A successful expedition is not the one that kills the most monsters; it is the one that returns with a party still able to go back out. This guide covers the habits that keep a roster alive through the early game.",
    updatedAt: "2026-12-01",
    author: EDITOR,
    sections: [
      {
        id: "party-roles-and-rank",
        heading: "Build a party with roles, not favorites",
        paragraphs: [
          "Heroes have preferred positions in the formation. A Crusader wants to be near the front, a Vestal wants to stay in the back and heal, and a Plague Doctor wants to sit behind the front line. Check where each skill can be used before you enter the dungeon.",
          "A balanced early party usually has a front-line damage dealer, a healer, a stress healer or utility hero, and a ranged damage dealer. You do not need the perfect composition, but you do need a way to heal health and stress as well as deal damage.",
        ],
        bullets: [
          "Place heroes where their skills can reach.",
          "Bring a healer and a stress healer when you can.",
          "Keep at least one hero who can hit the enemy back line.",
          "Do not send a party with no provisions.",
        ],
      },
      {
        id: "stress-is-a-second-health-bar",
        heading: "Stress is the real health bar",
        paragraphs: [
          "Stress accumulates from darkness, traps, enemy attacks, and unpleasant events. At high stress, a hero becomes afflicted and starts behaving badly; at full stress, they can suffer a heart attack. Stress does not disappear when the mission ends, so recovery in the hamlet is part of the loop.",
          "Leave room in your provisions for stress relief. A Jester or Flagellant can help manage stress on the road, and the Abbey or Tavern can repair it between runs. Do not push a party with high stress into a boss fight just because the monsters are almost dead.",
        ],
        callout: {
          type: "warning",
          title: "Afflictions are contagious",
          body: "An afflicted hero can stress the rest of the party and refuse healing. If a run starts to spiral, retreat before the whole roster pays for it.",
        },
      },
      {
        id: "torchlight-and-provisions",
        heading: "Torchlight and provisions are part of the strategy",
        paragraphs: [
          "Bright light reduces the chance of being surprised and lowers stress damage. Darker runs are more dangerous, though they can increase some rewards. For early expeditions, keep your torch level up until you are comfortable with the dungeon.",
          "Pack food, shovels, torches, bandages, and keys. A shovel is not a luxury in a dungeon full of obstacles, and running out of food at the end of a run can turn a victory into a loss. Buy provisions based on the length of the expedition, not the size of your purse.",
        ],
        callout: {
          type: "tip",
          title: "Retreat is a button, not a failure",
          body: "Abandoning a quest costs some rewards, but it preserves the heroes and their gear. A living roster is worth more than a failed run's loot.",
        },
      },
      {
        id: "hamlet-is-part-of-the-run",
        heading: "The hamlet is part of the run",
        paragraphs: [
          "Between expeditions, upgrade the Guild and Blacksmith so fresh heroes and veteran heroes stay useful. The Sanitarium removes quirks and diseases, while the Stage Coach brings in replacements. The hamlet is where a roster recovers and grows.",
          "Do not spread upgrades evenly just to make the numbers go up. Decide which heroes are part of your core team and invest in them. Keep a few lower-level heroes available for easier missions so your veterans do not have to carry every expedition.",
        ],
        bullets: [
          "Upgrade the Guild and Blacksmith early.",
          "Use the Sanitarium to remove dangerous quirks.",
          "Recruit replacements before you need them.",
          "Retire or dismiss heroes who are too costly to maintain.",
        ],
      },
    ],
    tags: ["beginner", "party", "stress", "torchlight", "provisions", "hamlet"],
    featured: true,
  },
  {
    slug: "xcom-2-first-campaign",
    title: "XCOM 2: A First Campaign Without Losing the Avenger",
    gameSlug: "xcom-2",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Manage the Avatar clock, fight from cover, and build a squad instead of a collection of rookies.",
    intro:
      "XCOM 2 asks you to run a resistance movement and a tactical squad at the same time. The strategic layer controls how much time you have; the tactical layer decides whether the people you sent come back. This guide covers the first campaign without assuming perfect play.",
    updatedAt: "2026-12-01",
    author: EDITOR,
    sections: [
      {
        id: "watch-the-avatar-clock",
        heading: "The strategic layer sets the clock",
        paragraphs: [
          "The Avatar Project is the alien victory timer. It advances through story events and dark events, and it can end the campaign if it fills. You do not need to panic at the first red blocks, but you should always know how much time you have and which missions can reduce the project.",
          "Build resistance contacts and radio relays to open new regions, and use the Geoscape to plan your next move. A campaign that ignores the strategic layer will eventually drown in alien upgrades even if the tactical missions are going well.",
        ],
        callout: {
          type: "tip",
          title: "Progress, not perfection",
          body: "You do not need to complete every mission or scan every site. Prioritize the ones that reduce the Avatar clock or improve your squad.",
        },
      },
      {
        id: "cover-and-action-economy",
        heading: "Cover and action economy win missions",
        paragraphs: [
          "Every soldier usually gets two actions. Moving into the open uses both and leaves you vulnerable, while moving between cover and shooting is the basic rhythm of a good turn. Half cover is better than none; full cover is better than half.",
          "Flanking removes an enemy's cover bonus, and grenades can destroy cover entirely. Overwatch is useful when you have no good shot or expect an enemy to move, but it is not a substitute for a plan. Do not sprint into fog of war and expect the squad to survive the ambush.",
        ],
        bullets: [
          "End turns in cover whenever possible.",
          "Use grenades to remove cover, not just to deal damage.",
          "Flank enemies when you can do it without exposing your soldier.",
          "Save a dash for emergencies rather than opening every turn with it.",
        ],
      },
      {
        id: "build-a-squad",
        heading: "Build a squad, not a collection",
        paragraphs: [
          "Rangers, Specialists, Grenadiers, and Sharpshooters fill different roles. A balanced squad has someone who can scout, someone who can heal or hack, and enough firepower to remove priority targets. Bring a mix rather than five of the same class.",
          "Soldiers improve by surviving missions, so rotating a few reliable troops is usually better than sending a new rookie on every dangerous operation. Keep a bench, but invest in the soldiers you trust. Losing a colonel hurts because the squad has learned to work together.",
        ],
        callout: {
          type: "warning",
          title: "Permadeath is part of the campaign",
          body: "A dead soldier does not come back. If a mission goes badly, extract what you can and accept the loss. Rebuilding is part of the resistance story.",
        },
      },
      {
        id: "research-and-engineering",
        heading: "Research and engineering are a queue",
        paragraphs: [
          "Research unlocks better weapons, armor, and story progress. Engineering turns those discoveries into equipment and buildings. A common mistake is researching everything interesting and building nothing, so keep an eye on the Foundry and Proving Ground projects that improve your squad.",
          "Upgrade weapons and armor for your active soldiers before expanding into every shiny project. A squad with better gear survives longer, and survivors are the real resource in XCOM 2. If a project does not improve the next mission, it can wait.",
        ],
        bullets: [
          "Prioritize weapon and armor research that helps your current squad.",
          "Check engineering projects after each major research unlock.",
          "Do not ignore the Proving Ground and its experimental gear.",
          "Train specialists for hacking and healing when the campaign allows.",
        ],
      },
      {
        id: "losses-and-recovery",
        heading: "Accept losses and keep moving",
        paragraphs: [
          "XCOM 2 is designed to create setbacks. A missed 90% shot or a surprise pod can turn a clean mission into a rescue operation. The campaign is long enough that one bad mission is rarely the end, as long as you do not lose the Avenger's progress.",
          "Ironman mode is not recommended for a first campaign. Reloading a bad turn is a legitimate way to learn the systems, but try to understand what went wrong before you reload. The goal is to build a resistance that can survive the next crisis.",
        ],
        callout: {
          type: "note",
          title: "The War of the Chosen is optional",
          body: "The expansion adds factions, chosen enemies, and more systems. Play the base campaign first if you want a clearer introduction to the core loop.",
        },
      },
    ],
    tags: ["beginner", "strategy", "tactics", "avatar project", "squad", "research"],
    featured: true,
  },
  {
    slug: "deep-rock-galactic-first-shift",
    title: "Deep Rock Galactic: Your First Shift as a Greenbeard",
    gameSlug: "deep-rock-galactic",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Pick a class, learn the terrain scanner, and stay with your team. Rock and Stone is optional but recommended.",
    intro:
      "Deep Rock Galactic is friendly to new players as long as they communicate and stay near the team. The caves are dangerous, but most failures come from wandering off, running out of ammo, or forgetting that the objective is a team job.",
    updatedAt: "2026-12-01",
    author: EDITOR,
    sections: [
      {
        id: "choose-a-class",
        heading: "Choose a class that matches your instincts",
        paragraphs: [
          "Every class can mine, shoot, and revive, but each has a specialty. Scouts light the cave and reach high places, Engineers build platforms and turrets, Drillers carve tunnels and clear swarms, and Gunners bring heavy firepower and zip lines.",
          "Try each class for a mission or two before deciding on a main. The class you enjoy playing is more important than the one a guide calls best, and a team with four of the same class can still succeed if everyone works together.",
        ],
        bullets: [
          "Scout: flares, grappling hook, high mobility.",
          "Engineer: platforms, sentries, area denial.",
          "Driller: drills, flamethrower, tunnels.",
          "Gunner: minigun, shield, zip lines.",
        ],
      },
      {
        id: "read-the-terrain-scanner",
        heading: "The terrain scanner is your map",
        paragraphs: [
          "Hold the map key to open the terrain scanner. It shows the cave layout, objectives, teammates, and the path back to the drop pod. Check it when you enter a new cavern and before you start digging.",
          "Ping objectives and resources for your team. A quick ping is often faster than voice chat, and it helps newer players see what matters. If you find nitra or the main objective, mark it so the team can plan.",
        ],
        callout: {
          type: "tip",
          title: "The cave is not a straight line",
          body: "Look up and down, not just forward. Many objectives are on ceilings, behind walls, or below the floor you are standing on.",
        },
      },
      {
        id: "stay-with-the-team",
        heading: "Teamwork is the difficulty setting",
        paragraphs: [
          "Stick close enough to revive a teammate and far enough apart to avoid one explosion wiping the squad. When a swarm starts, group up, use your class tools, and focus on staying alive instead of chasing every bug.",
          "If you go down, a teammate can revive you. If everyone goes down, the mission fails. That makes positioning and communication more valuable than individual heroics. The drop pod will not wait for stragglers.",
        ],
        callout: {
          type: "warning",
          title: "Do not call the drop pod alone",
          body: "The evacuation timer starts when someone calls the pod. Make sure the team is ready to leave before you press the button.",
        },
      },
      {
        id: "ammo-and-nitra",
        heading: "Manage ammo and nitra",
        paragraphs: [
          "Resupply pods cost nitra, and a team that runs out of ammo in a long cave is in trouble. Mine nitra when you see it, but do not call a resupply pod in the middle of a fight unless you need it immediately.",
          "Use your class tools to save ammo and create space. Flares reveal threats before they reach you, platforms give you a height advantage, and shields can turn a losing fight into a revive. Communication is cheaper than a failed mission.",
        ],
        bullets: [
          "Collect nitra as you explore, not only when ammo is low.",
          "Call resupply pods in a safe spot when possible.",
          "Use flares before entering dark caverns.",
          "Save shields and other panic tools for emergencies.",
        ],
      },
      {
        id: "learn-the-objectives",
        heading: "Start on lower hazards and learn the objectives",
        paragraphs: [
          "Each mission type has its own rhythm: mining morkite is about routes, egg hunts are about clearing rooms, pipelines are about building a path, and escort missions are about keeping the drilldozer moving. Learn one objective at a time on Hazard 1 or 2.",
          "Assignments and promotions give you goals, but they are not a race. Stay on a lower hazard until the controls and class tools feel natural. A successful extraction at Hazard 2 teaches more than a failed attempt at Hazard 4.",
        ],
        callout: {
          type: "note",
          title: "No dwarf left behind",
          body: "The mission is not over until everyone is on the drop pod. Turn around for a downed teammate when it is safe, and do not leave someone behind just because the timer is close.",
        },
      },
    ],
    tags: ["beginner", "co-op", "classes", "terrain scanner", "nitra", "hazard"],
    featured: true,
  },
  {
    slug: "batman-arkham-knight-first-night",
    title: "Batman: Arkham Knight - Surviving Your First Night in Gotham",
    gameSlug: "batman-arkham-knight",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Read the combo meter, use the Batmobile deliberately, and treat predator rooms as puzzles.",
    intro:
      "Arkham Knight throws a lot of systems at the player: freeflow combat, stealth, gadgets, side missions, and a drivable Batmobile. The first night is manageable if you learn the rhythm of each mode instead of trying to master all of them at once.",
    updatedAt: "2026-12-01",
    author: EDITOR,
    sections: [
      {
        id: "freeflow-is-rhythm",
        heading: "Freeflow combat is rhythm, not button mashing",
        paragraphs: [
          "Batman's strikes flow into each other as long as you keep the combo meter alive. Counter when an enemy flashes, use cape stuns to break shields, and evade when the crowd gets too tight. A clean rhythm is safer than a long string of attacks that leaves you open.",
          "Special takedowns become available as the combo grows. Do not spend them immediately on a random thug; use them to remove the most dangerous enemy or to create space. Gadgets can be quick-fired to interrupt enemies without breaking your flow.",
        ],
        callout: {
          type: "tip",
          title: "Watch the attack indicators",
          body: "The white and red icons above enemies tell you who is about to strike. Countering early is usually better than finishing a combo on the wrong target.",
        },
      },
      {
        id: "predator-rooms-are-puzzles",
        heading: "Predator rooms belong to fear",
        paragraphs: [
          "When a room is full of armed guards, do not walk in through the front door. Use detective vision to count enemies, find vantage points, and look for vents, grates, and weak walls. A takedown from above or a silent glide kick removes a threat without starting a firefight.",
          "Move after every takedown. Guards investigate missing allies, and a predictable hiding spot gets you shot. The goal is to reduce the room until the remaining enemies are easy to handle, not to fight everyone head-on.",
        ],
        bullets: [
          "Scan the room before entering.",
          "Use vantage points and silent takedowns.",
          "Change position after each takedown.",
          "Save explosive takedowns for groups or heavy enemies.",
        ],
      },
      {
        id: "batmobile-is-a-tool",
        heading: "The Batmobile is a tool and a tank",
        paragraphs: [
          "The Batmobile can be summoned from almost anywhere, which makes it a fast way to cross Gotham and a useful puzzle tool. In combat mode, it strafes, boosts, and fires weapons. Use it when the game asks for it, but do not rely on it to solve every street fight.",
          "Tank battles are about movement. Keep strafing, dodge when the targeting laser locks on, and aim for weak points. Do not sit still trading shots; the Batmobile can take damage, and a destroyed vehicle leaves Batman exposed.",
        ],
        callout: {
          type: "warning",
          title: "Do not ignore the upgrade tree",
          body: "Armor, Batmobile weapons, and gadget upgrades make a real difference. Spend upgrade points before a major mission instead of hoarding them.",
        },
      },
      {
        id: "pace-the-open-world",
        heading: "Pace the open world",
        paragraphs: [
          "Gotham is packed with side missions, AR challenges, and Riddler collectibles. You do not need to clear every icon before advancing the story. Follow the main thread until you have the tools you want, then dip into side content when it interests you.",
          "Side missions often teach a system or introduce a villain, but the collected Riddler trophies can become a grind if you chase them too early. Play at the pace that keeps the city fun. The story will still be there when you come back.",
        ],
        bullets: [
          "Advance the main story to unlock useful gadgets.",
          "Do side missions that introduce new locations or villains.",
          "Leave Riddler collectibles for a dedicated cleanup pass.",
          "Use fast travel and the Batmobile to avoid unnecessary backtracking.",
        ],
      },
    ],
    tags: ["beginner", "combat", "stealth", "batmobile", "gotham", "upgrades"],
    featured: true,
  },
  {
    slug: "helldivers-2-first-drop",
    title: "Helldivers 2: How to Survive Your First Drops",
    gameSlug: "helldivers-2",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Pick a role, call stratagems before you need them, and remember that the swarm does not care about your kill count.",
    intro:
      "Helldivers 2 explains its basics quickly and then drops you onto a planet full of things that want you dead. The first hours are much smoother if you treat each mission as a short co-op operation instead of a solo shooting gallery.",
    updatedAt: "2026-12-16",
    author: EDITOR,
    sections: [
      {
        id: "cover-your-weaknesses",
        heading: "Start with a loadout that covers weaknesses",
        paragraphs: [
          "Your primary weapon handles the enemies in front of you, but the rest of the loadout fills the gaps. A support weapon, a grenade, and an armor passive should answer different problems: armored targets, crowds, or survivability. Early on, pick tools that feel comfortable rather than chasing a meta list.",
          "Ask what your squad is missing. If two players already brought anti-armor support weapons, another crowd-clearing stratagem or a shield may help more than a third rocket launcher. You can change loadouts between missions, so experiment while the stakes are low.",
        ],
        callout: {
          type: "tip",
          title: "Test in low-stakes missions",
          body: "Try a new support weapon or stratagem on a lower difficulty before bringing it to a hard operation. Learning the reload and handling under pressure is part of the loadout.",
        },
      },
      {
        id: "call-stratagems-early",
        heading: "Call stratagems before you need them",
        paragraphs: [
          "Stratagems have call-in times and cooldowns. A resupply or reinforcement called after the squad is already surrounded is often too late. Throw the beacon as soon as you know you will need it, and remember that the beacon itself can be thrown a short distance.",
          "Place beacons carefully. Orbital barrages, Eagle strikes, and mines do not distinguish between enemies and Helldivers. If a teammate is standing in the target area, wait or warn them; a single misplaced strike can wipe a squad faster than any bug breach.",
        ],
        bullets: [
          "Call resupply before the squad runs dry, not after.",
          "Throw reinforcements toward cover, away from the fight.",
          "Check the minimap and voice chat before using area strikes.",
          "Save heavy ordnance for large targets, breaches, or emergency escapes.",
        ],
        callout: {
          type: "warning",
          title: "Friendly fire is always on",
          body: "Your stratagems, mines, and even your weapon can kill teammates. The kill feed is not a scoreboard; it is a warning.",
        },
      },
      {
        id: "objectives-over-kills",
        heading: "Complete objectives, not just kills",
        paragraphs: [
          "Killing bugs or bots is how you survive, but the mission is won by finishing objectives and reaching extraction. The map shows primary and optional objectives, enemy outposts, and points of interest. Follow the compass markers and decide as a squad which detours are worth the time.",
          "Samples and secondary objectives are how you unlock ship modules and new stratagems, so they matter over a campaign. During a single mission, though, a fight you do not need can burn reinforcements and ammo. Breaking contact and moving to the next objective is a valid tactic.",
        ],
        callout: {
          type: "note",
          title: "Samples are optional, extraction is not",
          body: "If the squad is low on reinforcements or the timer is tight, leave the samples behind. A failed mission costs more than a missed sample run.",
        },
      },
      {
        id: "choose-difficulty-together",
        heading: "Choose difficulty and samples as a team",
        paragraphs: [
          "Higher difficulties add tougher enemies, more patrols, and better sample rewards, including the rare samples used for the last ship upgrades. Jumping straight to the top tier before you have equipment and experience is a fast way to bounce off the game.",
          "Pick a difficulty the whole squad can handle, then raise it when missions start feeling comfortable. If you are playing with random players, follow their lead and communicate with pings. A squad that extracts together will unlock everything faster than a squad that chases every fight.",
        ],
        bullets: [
          "Learn enemy types on lower difficulties before scaling up.",
          "Treat rare samples as a bonus, not the reason to wipe.",
          "Use voice or quick chat to agree on objectives.",
          "Leave a mission when the squad is clearly outmatched; there is always another drop.",
        ],
      },
    ],
    tags: ["beginner", "co-op", "stratagems", "loadout", "objectives", "difficulty"],
    featured: true,
  },
  {
    slug: "palworld-first-base",
    title: "Palworld: Building a First Base That Works",
    gameSlug: "palworld",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Catch early Pals, automate the chores, and build a base that supports exploration instead of trapping you at home.",
    intro:
      "Palworld gives new players a huge checklist of things to build and a base full of creatures who can do most of the work. The first base is easiest when it stays small, focuses on food and materials, and leaves room to grow.",
    updatedAt: "2026-12-16",
    author: EDITOR,
    sections: [
      {
        id: "pick-a-flat-base-site",
        heading: "Pick a small, flat site near basic resources",
        paragraphs: [
          "Place your first Palbox on flat ground with space for workstations, storage, and a few plantations. Being close to trees, stone, ore, and a fast-travel statue matters more than a scenic view. Cliffs and narrow paths confuse base Pals and make expansion awkward.",
          "Start with the essentials: a Palbox, chests, a workbench, a campfire, a feed box, and a berry plantation. You do not need every crafting station on day one. Add buildings as the resources and Pals to staff them arrive.",
        ],
        callout: {
          type: "tip",
          title: "Build for pathing, not decoration",
          body: "Leave clear walkways between storage, production stations, and the feed box. Pals waste time when they cannot reach a workstation.",
        },
      },
      {
        id: "match-pals-to-jobs",
        heading: "Match Pals to jobs they are good at",
        paragraphs: [
          "Every Pal has work suitabilities such as planting, watering, handiwork, mining, and transporting. Assigning a Pal to a job it is good at is far more productive than filling the base with whatever was caught first. The monitoring stand lets you set priorities and inspect what each Pal is doing.",
          "Keep the base comfortable. Pals need beds and food, and they can become unhappy or ill if conditions are poor. A ranch is worth building early for wool, eggs, and other passive materials, and catching ten of the same Pal gives a useful experience bonus.",
        ],
        bullets: [
          "Use the monitoring stand to correct idle or mismatched Pals.",
          "Keep food in the feed box and enough beds for everyone.",
          "Build a ranch early for passive materials.",
          "Catch ten of the same species for the bonus experience.",
        ],
      },
      {
        id: "build-a-production-chain",
        heading: "Build a production chain, not a museum",
        paragraphs: [
          "Place raw material storage next to the logging site, crusher, and furnace, then keep crafting stations near the chests that feed them. A short route from resource to storage to workshop saves more time than a large decorative base with everything spread out.",
          "Once you have electricity and production lines, check that each station has a worker who can reach it and a place to put the output. If a station is idle, the problem is usually a missing Pal skill, a full chest, or a blocked path rather than a lack of resources.",
        ],
        callout: {
          type: "warning",
          title: "Defenses are part of the base",
          body: "Raids and hostile Pals can attack your base. Keep a few strong Pals available, build defensive structures, and do not leave the Palbox undefended.",
        },
      },
      {
        id: "leave-room-to-explore",
        heading: "Leave the base to explore and level",
        paragraphs: [
          "Your base runs while you are away, so use that time to explore, activate fast-travel statues, fight Alpha Pals, and clear tower bosses. Exploration unlocks new Pal species, resources, and technology. Staying at home to watch the production line is rarely the best use of your time.",
          "Level a small core team rather than spreading experience across every Pal. A balanced party covers damage, tanking, utility, and elemental matchups. After the 1.0 update, Awakening and Mutation add more ways to strengthen the Pals you already like.",
        ],
        bullets: [
          "Activate fast-travel statues as you explore.",
          "Fight Alpha Pals for experience and useful drops.",
          "Keep one or two utility Pals for travel and gathering.",
          "Upgrade gear and the Palbox when progression slows down.",
        ],
      },
    ],
    tags: ["beginner", "base building", "automation", "palbox", "pals", "survival"],
    featured: true,
  },
  {
    slug: "lethal-company-first-quota",
    title: "Lethal Company: Surviving Your First Quota",
    gameSlug: "lethal-company",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Scan before you grab, keep the ship as a lifeline, and treat every moon like it is trying to kill you — because it is.",
    intro:
      "Lethal Company does not spend much time explaining itself. The terminal, the scanner, and the quota are the whole tutorial. These habits will get a new crew through the first few days without turning every trip into a rescue mission.",
    updatedAt: "2026-12-16",
    author: EDITOR,
    sections: [
      {
        id: "learn-ship-and-scanner",
        heading: "Learn the ship and the scanner first",
        paragraphs: [
          "The ship terminal is where you choose a moon, check the weather, read the quota, and sell scrap. Spend a minute on it before every drop. The scanner shows the value of nearby scrap and the names of things you point it at, so scan first and pick up second.",
          "You can only carry four items at a time, and heavy objects slow you down. Grab the most valuable scrap you can reasonably carry, then head back to the ship. A full inventory of cheap junk is worth less than one high-value item and a crew that makes it home.",
        ],
        callout: {
          type: "tip",
          title: "Scan from the doorway",
          body: "Use the scanner before entering a dark room. Knowing whether a shape is a valuable item, a hazard, or a coworker saves lives and inventory space.",
        },
      },
      {
        id: "pick-moons-carefully",
        heading: "Pick moons and plan around the weather",
        paragraphs: [
          "Each moon has a risk rating, a scrap value, and a weather forecast. Start with the easier, cheaper moons while you learn the layout and the controls. A high-value moon is not a good deal if the crew dies before reaching the ship.",
          "Weather changes the plan. Fog hides threats, rain makes noise and reduces visibility, and other conditions can make an easy route dangerous. Check the forecast on the terminal and agree on a plan before anyone leaves the ship.",
        ],
        bullets: [
          "Read the quota and weather before selecting a moon.",
          "Start with lower-risk moons while learning the game.",
          "Agree on a meeting time and a route before splitting up.",
          "Leave earlier than you think you need to.",
        ],
      },
      {
        id: "carry-only-what-matters",
        heading: "Carry only what you can bring back",
        paragraphs: [
          "Loot is heavy. Two-handed items take up both hands, and running out of stamina while carrying something valuable is a common way to die. Use the ship as a safe drop-off point: make trips, deposit scrap, and go back out only if the crew still has time and light.",
          "Do not fight everything you see. Many threats are easier to avoid than to kill, and some cannot be killed with the tools you have. Close doors, break line of sight, and retreat toward the ship. A brave stand in a dark hallway is usually just a free meal for whatever found you.",
        ],
        callout: {
          type: "warning",
          title: "The quota does not care about heroics",
          body: "Dying with the crew's most valuable scrap in your hands can fail the run. Deposit first, then decide whether another trip is worth it.",
        },
      },
      {
        id: "communicate-when-things-go-wrong",
        heading: "Stay calm when things go wrong",
        paragraphs: [
          "Proximity voice chat is the best tool in the game. Call out what you see, where you are, and what you are carrying. If someone dies, the survivors need to decide quickly whether recovering the body or the scrap is worth the risk. Panic is contagious; so is a clear plan.",
          "The first quota is meant to be messy. You will get lost, drop things, and learn which noises mean danger. Treat each failed run as a scouting trip. Once the crew knows the ship layout and the scanner, the same moons become far less frightening.",
        ],
        bullets: [
          "Use voice chat to share locations and warnings.",
          "Do not split up further when someone is already missing.",
          "Drop heavy scrap if you need to sprint.",
          "Keep flashlights pointed where the crew is walking, not at faces.",
        ],
      },
    ],
    tags: ["beginner", "co-op", "scanner", "quota", "horror", "survival"],
    featured: true,
  },
  {
    slug: "it-takes-two-first-chapter",
    title: "It Takes Two: Playing Well Together From the First Chapter",
    gameSlug: "it-takes-two",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Talk through the screen, learn your partner's abilities, and treat every argument as a puzzle with two solutions.",
    intro:
      "It Takes Two is built around two players, not one player and a passenger. The game is at its best when both people understand what the other can do, so the first chapter is the right time to build that habit.",
    updatedAt: "2026-12-16",
    author: EDITOR,
    sections: [
      {
        id: "co-op-is-the-game",
        heading: "Co-op is the whole game",
        paragraphs: [
          "It Takes Two requires two players. You can play online with a Friend's Pass or share a screen locally, but there is no solo mode and no AI partner to carry the other half. Both players need to be present for every puzzle and every boss.",
          "That makes communication the core skill. Say what you see, ask what your partner can reach, and count down jumps when timing matters. A few seconds of planning usually beats repeated attempts at a leap of faith.",
        ],
        callout: {
          type: "tip",
          title: "Use the Friend's Pass",
          body: "Only one player needs to own the game. The second player can join online through the Friend's Pass for the full campaign.",
        },
      },
      {
        id: "learn-both-roles",
        heading: "Learn both roles, not just yours",
        paragraphs: [
          "The game constantly changes the abilities each player has. One chapter might give you a tool for pulling and the other a tool for cutting; the next might swap in something completely different. Pay attention when the game explains your partner's ability, not only your own.",
          "If a puzzle seems impossible, the answer is usually that one player has not used their tool yet. Describe what your character can do out loud, then compare it with what your partner can do. The solution is often a combination rather than a single clever move.",
        ],
        bullets: [
          "Read the on-screen prompts for both characters.",
          "Ask your partner what their current ability does.",
          "Try combining abilities before looking up a solution.",
          "Swap controller or player roles on a replay to learn the other side.",
        ],
      },
      {
        id: "explore-the-minigames",
        heading: "Explore for minigames and small moments",
        paragraphs: [
          "Every chapter hides optional interactions, competitive minigames, and conversations between the main characters. These scenes add humor and context that the main path does not always show. If you see a weird object or an interact prompt, investigate it together.",
          "Do not rush from objective marker to objective marker. Some of the best moments in It Takes Two are tiny physical jokes or a minigame that turns a serious story beat into a friendly argument. The campaign is not so long that a detour will hurt your progress.",
        ],
        callout: {
          type: "note",
          title: "Minigames are optional",
          body: "You can skip most side activities, but they are short and often worth playing. They also give both players a chance to practice the controls.",
        },
      },
      {
        id: "stay-patient-in-boss-fights",
        heading: "Stay patient during boss fights and platforming",
        paragraphs: [
          "Boss fights are built around phases, and each phase usually asks both players to do a specific job. Watch the boss, learn the pattern, and resist the urge to improvise until you know what the arena is asking for. Checkpoints are generous, so a failed attempt is not a big setback.",
          "When one player is stuck, swap perspectives. Ask them to describe what they can see from their side of the screen, and do the same for them. It Takes Two is designed so that neither player has the full picture alone, and that is true in puzzles as well as in the story.",
        ],
        bullets: [
          "Learn the boss pattern before trying fancy attacks.",
          "Call out enemy positions and incoming hazards.",
          "Take a break if a section turns into repeated frustration.",
          "Celebrate the small wins; the game is better when both players are having fun.",
        ],
      },
    ],
    tags: ["beginner", "co-op", "puzzles", "platforming", "communication", "story"],
    featured: true,
  },
  {
    slug: "dishonored-2-first-playthrough",
    title: "Dishonored 2: Approaching Your First Playthrough",
    gameSlug: "dishonored-2",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Pick a playstyle, look up before you look forward, and let the chaos system respond to the choices you actually make.",
    intro:
      "Dishonored 2 gives you a toolbox and a city full of ways to use it. The first playthrough is more enjoyable when you choose a style you can sustain instead of trying to be perfectly stealthy and perfectly lethal at the same time.",
    updatedAt: "2026-12-16",
    author: EDITOR,
    sections: [
      {
        id: "choose-your-assassin",
        heading: "Choose Emily or Corvo, then commit for a while",
        paragraphs: [
          "Emily and Corvo share the same campaign but have different powers. Emily's set is built around mobility and misdirection, while Corvo's includes familiar tools from the first game. Both can be played stealthily or violently, so pick the one whose abilities appeal to you and learn them properly.",
          "Do not try to use every power at once. Choose two or three that fit your style, upgrade them, and practice using them together. A simple combination used confidently is better than a large toolkit you forget about under pressure.",
        ],
        callout: {
          type: "tip",
          title: "New Game+ opens the full toolbox",
          body: "After finishing the campaign, New Game+ lets the other character use both Emily and Corvo's powers. Save the completionist experiments for a second run.",
        },
      },
      {
        id: "look-up",
        heading: "Look up before you look forward",
        paragraphs: [
          "Karnaca is built vertically. Rooftops, balconies, awnings, windows, and vents often offer a route that never touches the street. When a room looks heavily guarded, step back and check above it. Search for ledges you can reach with Blink or Far Reach.",
          "Eavesdropping is part of the level design. Guards and civilians talk about patrol routes, safe combinations, and hidden passages. Listening is usually safer than knocking everyone out, and the information often opens a quieter path.",
        ],
        bullets: [
          "Check rooftops and balconies before entering a guarded building.",
          "Look for open windows, skylights, and ventilation shafts.",
          "Listen to conversations for patrol and security hints.",
          "Use distraction items to pull guards away from a doorway.",
        ],
      },
      {
        id: "decide-your-chaos",
        heading: "Decide what kind of assassin you are",
        paragraphs: [
          "The chaos system tracks how much violence you cause. High chaos changes the city's mood, the number of threats, and the ending. Low chaos does not require a perfect no-kill run, but it does reward restraint and careful planning.",
          "There is nothing wrong with playing lethally, but be intentional about it. If you want a low-chaos run, nonlethal takedowns, sleep darts, and environmental accidents are your main tools. If you are playing high chaos, lean into combat and do not worry about reloading every mistake.",
        ],
        callout: {
          type: "note",
          title: "Save scumming is allowed",
          body: "Quick saves make experimentation cheap. Keep a manual save at the start of a mission in case you want to replay a section with a different approach.",
        },
      },
      {
        id: "use-the-environment",
        heading: "Use the environment and your gadgets",
        paragraphs: [
          "Dishonored 2's gadgets are designed to solve problems without direct confrontation. Rewire security systems, disable walls of light, throw bottles to lure guards, and use sleep darts from high ground. Resources are limited early on, but hoarding everything is just as wasteful as spending it badly.",
          "Explore for runes and bonecharms between objectives; the upgrades they buy make a real difference. Read notes, check black-market shops, and do not sprint through an area you might need to cross later. Knowing the exits before the alarm goes off is worth more than any single power.",
        ],
        bullets: [
          "Disable or rewire security before fighting through it.",
          "Use high ground and silent takedowns when possible.",
          "Spend runes on the powers you actually use.",
          "Plan an escape route before starting a fight.",
        ],
      },
    ],
    tags: ["beginner", "stealth", "powers", "chaos", "karnaca", "exploration"],
    featured: true,
  },
  {
    slug: "titanfall-2-campaign-and-multiplayer",
    title: "Titanfall 2: Getting the Most From Campaign and Multiplayer",
    gameSlug: "titanfall-2",
    category: "Beginner's Guide",
    level: "Beginner",
    excerpt:
      "Move before you aim, learn the Titan matchups, and let the campaign teach you the movement at your own pace.",
    intro:
      "Titanfall 2 is fast, and it assumes you will be too. The good news is that the campaign is an excellent training ground, and the multiplayer rewards a few simple habits far more than raw reflexes.",
    updatedAt: "2026-12-16",
    author: EDITOR,
    sections: [
      {
        id: "movement-is-defense",
        heading: "Treat movement as defense",
        paragraphs: [
          "Speed is the most valuable resource in Titanfall 2. Wall-running, sliding, and grappling keep you out of sightlines and make you a harder target. If you stand still in a corridor, you are giving the enemy exactly the fight they want.",
          "Practice chaining moves: sprint into a wall-run, jump off, slide, then fire from the slide. Hip fire is often more useful than aiming down sights while moving. You do not need to master every route to improve; even a little vertical movement changes fights in your favor.",
        ],
        callout: {
          type: "tip",
          title: "Slide to reload safely",
          body: "Sliding keeps your profile low and your momentum high. It is a good moment to reload or throw a grenade instead of standing in the open.",
        },
      },
      {
        id: "learn-the-titan-rhythm",
        heading: "Learn the pilot and Titan rhythm",
        paragraphs: [
          "Titans are powerful, but they are not invincible. Arriving in a Titan does not mean you should march straight at the enemy. Each chassis has a role: some frontline, some flank, and some support from range. Pick one Titan, learn its weapons and defensive ability, and get comfortable before switching.",
          "As a pilot, you can hurt Titans by rodeoing them, using anti-Titan weapons, and working with your own team's Titans. Do not ignore enemy Titans just because they are big. A few coordinated pilots can bring one down quickly.",
        ],
        bullets: [
          "Use cover and corners while your Titan's defensive ability is on cooldown.",
          "Save your Titan meter for a moment when you can call it safely.",
          "Rodeo enemy Titans when they are distracted by teammates.",
          "Use anti-Titan weapons instead of plinking at armor with a rifle.",
        ],
      },
      {
        id: "play-the-campaign",
        heading: "Play the campaign as a movement course",
        paragraphs: [
          "The single-player campaign is short, varied, and built to teach you something new in almost every mission. It introduces wall-running, Titan combat, and several creative mechanics before asking you to combine them. Play it on a difficulty that keeps the pace moving.",
          "Look for collectible pilot helmets and hidden areas along the way, but do not let a completion checklist slow the momentum. The campaign is at its best when you experiment with the tools it hands you and trust the checkpoints.",
        ],
        callout: {
          type: "note",
          title: "Difficulty changes the pace",
          body: "The campaign's lower difficulties let you focus on movement and experimentation. You can replay missions on a harder setting after you know the layouts.",
        },
      },
      {
        id: "find-a-multiplayer-home",
        heading: "Pick a mode and a loadout you can learn",
        paragraphs: [
          "Multiplayer has several modes with different rhythms. Attrition is a good starting point because kills, AI soldiers, and Titans all contribute. Frontier Defense is a cooperative wave mode if you prefer fighting alongside a team against AI. Pick one mode and stay with it long enough to learn the maps.",
          "Do not change weapons, abilities, and Titan every match. Choose a loadout that covers close and mid-range fights, pick a tactical ability you remember to use, and stick with it until the controls feel automatic. Movement and map knowledge will improve your results faster than chasing the perfect gun.",
        ],
        bullets: [
          "Learn one Titan's strengths before unlocking another.",
          "Use the minimap to find teammates and enemy Titans.",
          "Do not rush into open lanes without a route to cover.",
          "Try Frontier Defense for a lower-pressure co-op mode.",
        ],
      },
    ],
    tags: ["beginner", "movement", "titans", "campaign", "multiplayer", "loadouts"],
    featured: true,
  },
];
