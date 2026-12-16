import type { Cheat } from "@/types";

export type CheatNote = {
  gameSlug: string;
  note: string;
};

const MINECRAFT_SOURCE = {
  label: "Minecraft Wiki — Commands",
  url: "https://minecraft.wiki/w/Commands",
};

const RDR2_SOURCES = [
  {
    label: "RDR2.org — Cheats list",
    url: "https://www.rdr2.org/cheats/rdr2/",
  },
  {
    label: "GamesRadar+ — Red Dead Redemption 2 cheats",
    url: "https://www.gamesradar.com/red-dead-redemption-2-cheats/",
  },
];

const GTA_IV_SOURCES = [
  {
    label: "GTA Wiki — Cheats in GTA IV",
    url: "https://gta.wiki/w/Cheats_in_GTA_IV",
  },
  {
    label: "Gaming Route — GTA 4 cheats",
    url: "https://gamingroute.com/gta-4-cheats/",
  },
];

const GTA_V_SOURCES = [
  {
    label: "GTA BOOM — Every GTA 5 cheat",
    url: "https://www.gtaboom.com/every-gta-5-cheat-console-code-and-phone-number-0740",
  },
  {
    label: "OpenWorldDaily — GTA 5 cheat codes",
    url: "https://openworlddaily.com/gta-v/cheat-codes/",
  },
];

const HALF_LIFE_2_SOURCES = [
  {
    label: "Steam Community — Half-Life 2 cheats and console commands",
    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3087273607",
  },
  {
    label: "CheatArcade — Half-Life 2 console commands",
    url: "https://cheatarcade.com/half-life-2-console-commands",
  },
];

const SUBNAUTICA_SOURCES = [
  {
    label: "Subnautica Wiki — Console Commands",
    url: "https://wiki.subnautica.com/sn/Console_Commands",
  },
  {
    label: "Gaming Route — Subnautica console commands",
    url: "https://gamingroute.com/subnautica-console-commands/",
  },
];

const FALLOUT_4_SOURCES = [
  {
    label: "Fallout Wiki — Fallout 4 console commands",
    url: "https://fallout.wiki/wiki/Console_Commands_(Fallout_4)",
  },
  {
    label: "Gaming Route — Fallout 4 console commands",
    url: "https://gamingroute.com/fallout-4-console-commands/",
  },
];

const PORTAL_SOURCES = [
  {
    label: "Portal Wiki — List of useful console commands",
    url: "https://theportalwiki.com/wiki/List_of_useful_console_commands",
  },
  {
    label: "SteamSolo — Portal console commands",
    url: "https://steamsolo.com/guide/portal-console-commands-portal/",
  },
];

const LEFT_4_DEAD_2_SOURCES = [
  {
    label: "Left 4 Dead Wiki — Console commands",
    url: "https://left4deadwiki.com/wiki/Console_commands",
  },
  {
    label: "Steam Community — Left 4 Dead 2 console commands",
    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=199316232",
  },
];

const OBLIVION_SOURCES = [
  {
    label: "UESP — Oblivion:Console",
    url: "https://en.uesp.net/wiki/Oblivion:Console",
  },
  {
    label: "UESP — Oblivion:Console Command Tutorial",
    url: "https://en.uesp.net/wiki/Oblivion:Console_Command_Tutorial",
  },
];

const SIMS_4_SOURCES = [
  {
    label: "EA — The Sims 4 cheats FAQ",
    url: "https://www.ea.com/games/the-sims/the-sims-4/faq/cheats",
  },
  {
    label: "The Sims Wiki — The Sims 4 cheats",
    url: "https://www.thesimswiki.com/wiki/The_Sims_4/cheats",
  },
];

const AGE_OF_EMPIRES_2_SOURCES = [
  {
    label: "Age of Empires Support — AoE II: Definitive Edition cheat codes",
    url: "https://support.ageofempires.com/hc/en-us/articles/24726304415892-Cheat-codes-for-Age-of-Empires-II-Definitive-Edition",
  },
  {
    label: "GameFAQs — Age of Empires II: Definitive Edition cheats",
    url: "https://gamefaqs.gamespot.com/pc/260708-age-of-empires-ii-definitive-edition/cheats",
  },
];

const DOOM_ETERNAL_SOURCES = [
  {
    label: "Doom Wiki — Doom Eternal cheat codes",
    url: "https://doomwiki.org/wiki/Doom_Eternal_cheat_codes",
  },
  {
    label: "PC Gamer — DOOM Eternal cheat codes",
    url: "https://www.pcgamer.com/secrets-doom-eternal-cheat-codes/",
  },
];

const TERRARIA_SOURCES = [
  {
    label: "Official Terraria Wiki — Special world seeds",
    url: "https://terraria.wiki.gg/wiki/Special_world_seeds",
  },
  {
    label: "Official Terraria Wiki — Secret world seeds",
    url: "https://terraria.wiki.gg/wiki/Secret_world_seeds",
  },
];

const FACTORIO_SOURCES = [
  {
    label: "Factorio Wiki — Console",
    url: "https://wiki.factorio.com/Console",
  },
  {
    label: "Factorio Wiki — Achievements",
    url: "https://wiki.factorio.com/Achievements",
  },
];

const KINGDOM_COME_SOURCES = [
  {
    label: "Kingdom Come: Deliverance Wiki - Console commands",
    url: "https://kingdomcomedeliverance.wiki.gg/wiki/Console_commands",
  },
  {
    label: "PC Gamer - Kingdom Come: Deliverance console commands",
    url: "https://www.pcgamer.com/kingdom-come-deliverance-console-commands/",
  },
];

const VALHEIM_SOURCES = [
  {
    label: "Valheim Wiki - Console Commands",
    url: "https://valheim.fandom.com/wiki/Console_Commands",
  },
  {
    label: "PC Gamer - Valheim console commands",
    url: "https://www.pcgamer.com/valheim-console-commands/",
  },
];

const PROJECT_ZOMBOID_SOURCES = [
  {
    label: "PZ Wiki - Debug mode",
    url: "https://pzwiki.net/wiki/Debug_mode",
  },
  {
    label: "PZ Wiki - Console commands",
    url: "https://pzwiki.net/wiki/Console_commands",
  },
];

const RIMWORLD_SOURCES = [
  {
    label: "RimWorld Wiki - Dev mode",
    url: "https://rimworldwiki.com/wiki/Dev_mode",
  },
];

const ISAAC_SOURCES = [
  {
    label: "Binding of Isaac Wiki - Debug Console",
    url: "https://bindingofisaacrebirth.wiki.gg/wiki/Debug_Console",
  },
  {
    label: "Game Rant - Binding of Isaac cheats and console commands",
    url: "https://gamerant.com/binding-of-isaac-cheats-console-commands/",
  },
];

const DARKEST_DUNGEON_SOURCES = [
  {
    label: "Official Darkest Dungeon Wiki - Cheating",
    url: "https://darkestdungeon.wiki.gg/wiki/Cheating",
  },
  {
    label: "Steam Community - Debug Input Guide",
    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3010073049",
  },
];

const XCOM_2_SOURCES = [
  {
    label: "GameWatcher - XCOM 2 console commands and cheats",
    url: "https://www.gamewatcher.com/xcom-2-console-commands-and-cheats",
  },
  {
    label: "Tweak.gg - How to enable and use the console in XCOM 2",
    url: "https://tweak.gg/xcom2/blog/console-help",
  },
];

export const cheats: Cheat[] = [
  {
    slug: "minecraft-creative-mode",
    title: "Switch to Creative mode",
    gameSlug: "minecraft",
    type: "Console Command",
    platform: "Java Edition",
    instructions:
      "Enable cheats for the world, open chat with T, and enter the command. On a server, you need operator permissions.",
    code: "/gamemode creative",
    whatItDoes:
      "Changes your own game mode to Creative, granting flight, unlimited blocks, and no survival damage.",
    requirements:
      "Commands must be enabled for the world. In Java Edition, cheats can be allowed at world creation or temporarily enabled through the world's LAN options on older versions.",
    effects: [
      "Flight and no fall damage",
      "Unlimited blocks in the Creative inventory",
      "No hunger or survival damage",
      "Can be reversed with /gamemode survival",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "This is a built-in Java Edition command. It does not disable Java advancements, but it does change how the world plays. Bedrock Edition handles achievements differently.",
      sources: [
        {
          label: "Minecraft Wiki — Commands/gamemode",
          url: "https://minecraft.wiki/w/Commands/gamemode",
        },
        MINECRAFT_SOURCE,
      ],
    },
    tags: ["creative", "gamemode", "java", "commands"],
  },
  {
    slug: "minecraft-give-items",
    title: "Give yourself items",
    gameSlug: "minecraft",
    type: "Console Command",
    platform: "Java Edition",
    instructions:
      "Enable cheats for the world, open chat with T, and use the give command with a target and item ID.",
    code: "/give @s diamond 64",
    whatItDoes:
      "Adds 64 diamonds directly to your inventory. Replace the item ID and count to give something else.",
    requirements:
      "Commands must be enabled. The item ID must match your game version; some items use namespaced IDs.",
    effects: [
      "Adds the requested item to the target player's inventory",
      "Works with most item IDs, including modded items on modded servers",
      "Can be used on another player by changing the target selector",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "Built-in Java Edition command. Item IDs can change between versions, so check the current wiki for the exact ID.",
      sources: [
        {
          label: "Minecraft Wiki — Commands/give",
          url: "https://minecraft.wiki/w/Commands/give",
        },
        MINECRAFT_SOURCE,
      ],
    },
    tags: ["give", "items", "diamonds", "java", "commands"],
  },
  {
    slug: "minecraft-time-and-weather",
    title: "Change the time and weather",
    gameSlug: "minecraft",
    type: "Console Command",
    platform: "Java Edition",
    instructions:
      "Enable cheats, open chat, and enter the command. Use /time set day to jump to daytime, or /weather clear to stop rain.",
    code: "/time set day\n/weather clear",
    whatItDoes:
      "Sets the world time to day and clears active rain or thunderstorms.",
    requirements:
      "Commands must be enabled. Weather commands affect the whole world; /time changes the world clock.",
    effects: [
      "Sets the time to the start of daytime",
      "Clears rain or thunder",
      "Useful for screenshots, building, and testing redstone",
      "Does not permanently prevent weather from changing later",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "Built-in commands. Syntax can differ slightly in Bedrock Edition, where targets and arguments are formatted differently.",
      sources: [
        {
          label: "Minecraft Wiki — Commands/time",
          url: "https://minecraft.wiki/w/Commands/time",
        },
        {
          label: "Minecraft Wiki — Commands/weather",
          url: "https://minecraft.wiki/w/Commands/weather",
        },
      ],
    },
    tags: ["time", "weather", "day", "java", "commands"],
  },
  {
    slug: "minecraft-keep-inventory",
    title: "Keep your inventory after death",
    gameSlug: "minecraft",
    type: "Console Command",
    platform: "Java Edition and Bedrock Edition",
    instructions:
      "Enable cheats and enter the gamerule command for your edition and version. The change applies to the world and persists across sessions.",
    code: "/gamerule keep_inventory true",
    whatItDoes:
      "Stops players from dropping their inventory and experience when they die.",
    requirements:
      "Cheats must be enabled. On a server, you need operator permissions. Java 1.21.11 and newer use keep_inventory; older Java versions use keepInventory; Bedrock uses keepinventory. Check the autocomplete in your version if unsure.",
    effects: [
      "Items and experience stay with the player after death",
      "Applies to every player in the world",
      "Can be reversed by setting the rule to false",
      "Potion effects and position are still reset on death",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "Built-in game rule. The rule name changed in newer Java versions, so use autocomplete or the current wiki. Bedrock Edition permanently disables achievements in a world once cheats are enabled, even if they are turned off later. Java Edition advancements are handled differently.",
      sources: [
        {
          label: "Minecraft Wiki — Commands/gamerule",
          url: "https://minecraft.wiki/w/Commands/gamerule",
        },
        {
          label: "Minecraft Wiki — Game rule",
          url: "https://minecraft.wiki/w/Game_rule",
        },
      ],
    },
    tags: ["keep inventory", "death", "gamerule", "java", "bedrock"],
  },
  {
    slug: "rdr2-money-cheat",
    title: "Get $500",
    gameSlug: "red-dead-redemption-2",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Pause the game, open Settings, select Cheats, then enter the phrase exactly as written. Punctuation matters; capitalization does not.",
    code: "Greed is now a virtue",
    whatItDoes:
      "Adds $500 in-game money each time the cheat is activated.",
    requirements:
      "Story Mode only. Cheats are not available in Red Dead Online. Make a manual save before using cheats, because saving and achievements are disabled while they are active.",
    effects: [
      "Adds $500 per activation",
      "Can be toggled from the Cheats menu after entry",
      "Disables saving while active",
      "Disables trophies or achievements while active",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "Rockstar does not publish a single official list of every RDR2 cheat. This phrase is corroborated by multiple community references. Test it in a spare save first.",
      sources: RDR2_SOURCES,
    },
    tags: ["money", "cash", "cheat code", "story mode"],
  },
  {
    slug: "rdr2-infinite-ammo",
    title: "Infinite ammunition",
    gameSlug: "red-dead-redemption-2",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Open the Cheats screen from Settings and enter the phrase. Some sources say the relevant in-game newspaper must be purchased before the cheat unlocks.",
    code: "Abundance is the dullest desire",
    whatItDoes:
      "Prevents ammunition from running out while the cheat is active.",
    requirements:
      "Story Mode only. The phrase is widely reported to require the New Hanover Gazette No. 27 newspaper in Chapter 1; check the in-game Cheats list if it is rejected.",
    effects: [
      "Ammunition does not deplete",
      "Works with firearms",
      "Disables saving while active",
      "Disables trophies or achievements while active",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "This phrase and its newspaper requirement are documented by community references. Rockstar does not maintain a public cheat list.",
      sources: RDR2_SOURCES,
    },
    tags: ["ammo", "infinite ammo", "cheat code", "story mode"],
  },
  {
    slug: "rdr2-all-outfits",
    title: "Unlock all outfits",
    gameSlug: "red-dead-redemption-2",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Open Settings > Cheats and enter the phrase. It can be toggled on or off from the same menu after it is added.",
    code: "Vanity. All is vanity",
    whatItDoes:
      "Grants access to all outfits in Arthur Morgan's wardrobe.",
    requirements:
      "Story Mode only. Some outfits may still be tied to other systems or story progress. Save before activating.",
    effects: [
      "Adds all outfits to the wardrobe",
      "Cosmetic change; does not alter stats",
      "Disables saving while active",
      "Disables trophies or achievements while active",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "Documented by multiple community cheat lists. Punctuation in the phrase matters.",
      sources: RDR2_SOURCES,
    },
    tags: ["outfits", "wardrobe", "cosmetic", "cheat code"],
  },
  {
    slug: "rdr2-horse-whistle",
    title: "Call your horse from farther away",
    gameSlug: "red-dead-redemption-2",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Open Settings > Cheats and enter the phrase. The effect is toggled like the other cheats.",
    code: "Better than my dog",
    whatItDoes:
      "Extends your horse whistle range, making it easier to call your horse from a distance.",
    requirements:
      "Story Mode only. You still need a horse that is alive and not stabled elsewhere. Save before activating.",
    effects: [
      "Increases whistle range",
      "Useful after hunting or exploring on foot",
      "Disables saving while active",
      "Disables trophies or achievements while active",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "Widely reported cheat phrase. Effects and availability can vary by platform and story progress.",
      sources: RDR2_SOURCES,
    },
    tags: ["horse", "whistle", "quality of life", "cheat code"],
  },
  {
    slug: "gta-iv-health-armor",
    title: "Refill health and armor",
    gameSlug: "grand-theft-auto-iv",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation 3, Xbox 360",
    instructions:
      "Open Niko's phone, switch to the keypad, dial the number, and press call. Dial it again whenever you need another refill.",
    code: "362-555-0100",
    whatItDoes:
      "Fully restores health and armor and repairs the vehicle you are using.",
    requirements:
      "Story Mode only. The number is the same on PC, PlayStation 3, Xbox 360, and backward-compatible Xbox consoles. Some achievements or trophies are blocked for the current session; reload a clean save to restore them.",
    effects: [
      "Fully restores health and armor",
      "Repairs the current vehicle",
      "Does not add weapons or ammo",
      "Can block some achievements or trophies until you reload",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number is listed consistently by GTA Wiki and current cheat references. Keep a manual save before using it if achievements matter.",
      sources: GTA_IV_SOURCES,
    },
    tags: ["health", "armor", "repair", "phone", "story mode"],
  },
  {
    slug: "gta-iv-advanced-weapons",
    title: "Get the advanced weapon set",
    gameSlug: "grand-theft-auto-iv",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation 3, Xbox 360",
    instructions:
      "Open Niko's phone, dial the number, and call. The cheat replaces your current weapons and refills their ammunition.",
    code: "486-555-0100",
    whatItDoes:
      "Gives the advanced weapon set with full ammunition.",
    requirements:
      "Story Mode only. The set includes a baseball bat, combat pistol, combat shotgun, SMG, carbine rifle, combat sniper, grenades, and RPG. It blocks the Cleaned the Mean Streets achievement until you reload a clean save.",
    effects: [
      "Adds the advanced weapon loadout",
      "Refills ammunition for the included weapons",
      "Replaces the weapons you were carrying",
      "Blocks an achievement until you reload a clean save",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "GTA Wiki and current cheat references agree on the number and loadout. Enter it in a spare save if you care about achievements.",
      sources: GTA_IV_SOURCES,
    },
    tags: ["weapons", "ammo", "loadout", "phone", "story mode"],
  },
  {
    slug: "gta-iv-clear-wanted",
    title: "Clear the wanted level",
    gameSlug: "grand-theft-auto-iv",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation 3, Xbox 360",
    instructions:
      "Open the phone and dial the number while you have a wanted level. The call removes every active star.",
    code: "267-555-0100",
    whatItDoes:
      "Clears the wanted level immediately, ending the current police pursuit.",
    requirements:
      "Story Mode only. Clearing the wanted level blocks the Walk Free and One Man Army achievements until you reload a save that has not used cheats.",
    effects: [
      "Removes all wanted stars",
      "Ends the current police pursuit",
      "Does not remove police vehicles already nearby",
      "Blocks two achievements until you reload a clean save",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number and achievement caveat are documented by GTA Wiki and corroborated by current cheat references.",
      sources: GTA_IV_SOURCES,
    },
    tags: ["wanted level", "police", "phone", "story mode"],
  },
  {
    slug: "gta-iv-annihilator",
    title: "Spawn an Annihilator",
    gameSlug: "grand-theft-auto-iv",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation 3, Xbox 360",
    instructions:
      "Dial the number while on foot and in an open area so the helicopter has room to land.",
    code: "359-555-0100",
    whatItDoes:
      "Spawns an armed Annihilator police helicopter nearby.",
    requirements:
      "Story Mode only. Dial it while on foot with enough open space. Spawning the helicopter blocks the Walk Free and One Man Army achievements until a clean save is loaded.",
    effects: [
      "Spawns an armed Annihilator helicopter",
      "Appears near Niko in an open area",
      "Can be used for transport or combat",
      "Blocks two achievements until you reload a clean save",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "GTA Wiki and current cheat references list the same number. The achievement warning applies to the save session.",
      sources: GTA_IV_SOURCES,
    },
    tags: ["vehicle", "helicopter", "annihilator", "phone", "story mode"],
  },
  {
    slug: "gta-iv-weather",
    title: "Change the weather",
    gameSlug: "grand-theft-auto-iv",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation 3, Xbox 360",
    instructions:
      "Dial the number to advance to the next weather condition. Repeat until you reach the weather you want.",
    code: "468-555-0100",
    whatItDoes:
      "Cycles through the game's weather conditions.",
    requirements:
      "Story Mode only. The change applies to the current world state and can be repeated. Unlike the health, weapon, wanted-level, and Annihilator cheats, it does not block achievements.",
    effects: [
      "Cycles to the next weather type",
      "Repeat the call to reach clear, rainy, foggy, or other conditions",
      "Useful for screenshots and atmosphere",
      "No achievement block reported",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number is listed consistently by GTA Wiki and current cheat references. The weather cycles in a fixed order.",
      sources: GTA_IV_SOURCES,
    },
    tags: ["weather", "atmosphere", "phone", "story mode"],
  },
  {
    slug: "gta-iv-comet",
    title: "Spawn a Comet",
    gameSlug: "grand-theft-auto-iv",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation 3, Xbox 360",
    instructions:
      "Dial the number while on foot and near a road with space for a car.",
    code: "227-555-0175",
    whatItDoes:
      "Spawns a Comet sports car next to Niko.",
    requirements:
      "Story Mode only. Only one cheat-spawned vehicle can exist at a time, so the previous one may disappear. This spawn does not block achievements.",
    effects: [
      "Spawns a Comet sports car",
      "Appears near Niko on a road",
      "Can be replaced by spawning another cheat vehicle",
      "No achievement block reported",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number is listed consistently by GTA Wiki and current cheat references. Vehicle spawns are safe for achievements.",
      sources: GTA_IV_SOURCES,
    },
    tags: ["vehicle", "car", "comet", "phone", "story mode"],
  },
  {
    slug: "gta-v-invincibility",
    title: "Invincibility for five minutes",
    gameSlug: "grand-theft-auto-v",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Open the in-game phone, choose Contacts, open the dial pad, enter the number, and call. Re-enter it when the timer expires.",
    code: "1-999-724-654-5537",
    whatItDoes:
      "Makes the current character immune to damage for roughly five real-time minutes.",
    requirements:
      "Story Mode only; cheats do not work in GTA Online. The effect is temporary and expires after about five minutes. Achievements and trophies are temporarily disabled while cheats are active.",
    effects: [
      "Prevents damage for about five minutes",
      "Expires on a real-time timer",
      "Can be renewed by calling again",
      "Temporarily disables achievements and trophies",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number is corroborated by GTA BOOM and OpenWorldDaily. GTA V has no official money or permanent god-mode cheat.",
      sources: GTA_V_SOURCES,
    },
    tags: ["invincibility", "god mode", "health", "phone", "story mode"],
  },
  {
    slug: "gta-v-health-armor",
    title: "Restore maximum health and armor",
    gameSlug: "grand-theft-auto-v",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Open the phone, choose Contacts, open the dial pad, enter the number, and call.",
    code: "1-999-887-853",
    whatItDoes:
      "Fully restores the current character's health and armor.",
    requirements:
      "Story Mode only. This does not make the character invincible; use the invincibility cheat for temporary damage protection. Achievements and trophies are temporarily disabled.",
    effects: [
      "Fills health to maximum",
      "Fills armor to maximum",
      "Works immediately after calling",
      "Temporarily disables achievements and trophies",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number is corroborated by GTA BOOM and OpenWorldDaily. Keep a manual save before using cheats.",
      sources: GTA_V_SOURCES,
    },
    tags: ["health", "armor", "heal", "phone", "story mode"],
  },
  {
    slug: "gta-v-weapons",
    title: "Get weapons and ammo",
    gameSlug: "grand-theft-auto-v",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Open the phone, open the dial pad, enter the number, and call. Call it again to refill ammunition.",
    code: "1-999-866-587",
    whatItDoes:
      "Adds a broad weapon set with ammunition to the current character.",
    requirements:
      "Story Mode only. Re-entering the code refills ammo for the included weapons. Achievements and trophies are temporarily disabled.",
    effects: [
      "Adds a range of weapons",
      "Includes ammunition for the new weapons",
      "Calling again refills ammunition",
      "Temporarily disables achievements and trophies",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number is corroborated by GTA BOOM and OpenWorldDaily. Exact weapon pickup behavior can vary with story progress.",
      sources: GTA_V_SOURCES,
    },
    tags: ["weapons", "ammo", "loadout", "phone", "story mode"],
  },
  {
    slug: "gta-v-lower-wanted",
    title: "Lower the wanted level",
    gameSlug: "grand-theft-auto-v",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Open the phone and call the number while you have a wanted level. Call it again to remove another star.",
    code: "1-999-5299-3787",
    whatItDoes:
      "Removes one wanted star per call.",
    requirements:
      "Story Mode only. Call repeatedly to remove additional stars; the cheat does not prevent police from responding again later. Achievements and trophies are temporarily disabled.",
    effects: [
      "Removes one wanted star per call",
      "Can be repeated to clear a higher wanted level",
      "Does not make the character permanently immune to police",
      "Temporarily disables achievements and trophies",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number is corroborated by GTA BOOM and OpenWorldDaily. Each call removes one star.",
      sources: GTA_V_SOURCES,
    },
    tags: ["wanted level", "police", "phone", "story mode"],
  },
  {
    slug: "gta-v-buzzard",
    title: "Spawn a Buzzard",
    gameSlug: "grand-theft-auto-v",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Open the phone, dial the number, and call. Use an open area with room for the helicopter to appear.",
    code: "1-999-2899-633",
    whatItDoes:
      "Spawns an armed Buzzard attack helicopter nearby.",
    requirements:
      "Story Mode only. The cheat spawns a vehicle for the current session rather than permanently unlocking it. Achievements and trophies are temporarily disabled.",
    effects: [
      "Spawns an armed Buzzard attack helicopter",
      "Appears near the current character",
      "Useful for fast travel and combat",
      "Temporarily disables achievements and trophies",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number is corroborated by GTA BOOM and OpenWorldDaily. Spawn it in open space to avoid collisions.",
      sources: GTA_V_SOURCES,
    },
    tags: ["vehicle", "helicopter", "buzzard", "phone", "story mode"],
  },
  {
    slug: "gta-v-parachute",
    title: "Get a parachute",
    gameSlug: "grand-theft-auto-v",
    type: "Cheat Code",
    platform: "Story Mode — PC, PlayStation, Xbox",
    instructions:
      "Open the phone, dial the number, and call. The parachute is added to the current character's inventory.",
    code: "1-999-759-3483",
    whatItDoes:
      "Adds a parachute to the current character's inventory.",
    requirements:
      "Story Mode only. The parachute still has to be deployed before impact; the cheat does not prevent fall damage on its own. Achievements and trophies are temporarily disabled.",
    effects: [
      "Adds a parachute to the inventory",
      "Useful before climbing or flying",
      "Does not protect against falls before deployment",
      "Temporarily disables achievements and trophies",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The number is corroborated by GTA BOOM and OpenWorldDaily. This is the standard parachute cheat, not a wingsuit unlock.",
      sources: GTA_V_SOURCES,
    },
    tags: ["parachute", "travel", "phone", "story mode"],
  },
  {
    slug: "half-life-2-all-weapons",
    title: "Get every campaign weapon",
    gameSlug: "half-life-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Enable the developer console in Options > Keyboard > Advanced, press the console key, enter sv_cheats 1, then enter impulse 101.",
    code: "sv_cheats 1\nimpulse 101",
    whatItDoes:
      "Gives Gordon the standard campaign weapons with ammunition.",
    requirements:
      "Single-player only. Cheat-protected commands require sv_cheats 1. Achievements are disabled for the session while cheats are on; set sv_cheats 0 and restart the game to restore them.",
    effects: [
      "Adds the campaign weapon set",
      "Refills ammunition for those weapons",
      "Requires sv_cheats 1 first",
      "Disables achievements for the current session",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The built-in Source console and impulse 101 are documented by the Steam Community guide and current command references. Achievements return after restarting without cheats.",
      sources: HALF_LIFE_2_SOURCES,
    },
    tags: ["weapons", "ammo", "console command", "source engine", "pc"],
  },
  {
    slug: "half-life-2-god-mode",
    title: "Toggle god mode",
    gameSlug: "half-life-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the developer console, enable cheats with sv_cheats 1, then enter god. Enter it again to toggle the effect off.",
    code: "sv_cheats 1\ngod",
    whatItDoes:
      "Prevents Gordon from taking damage until the command is toggled off.",
    requirements:
      "Single-player only. sv_cheats 1 disables achievements for the session. Toggle god off before loading a save you want to keep clean.",
    effects: [
      "Blocks all damage while active",
      "Can be toggled off by entering god again",
      "Requires sv_cheats 1",
      "Disables achievements for the current session",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "God mode is a built-in Source command. The current Steam Community guide and command references agree on the syntax.",
      sources: HALF_LIFE_2_SOURCES,
    },
    tags: ["god mode", "invincibility", "console command", "source engine", "pc"],
  },
  {
    slug: "half-life-2-noclip",
    title: "Toggle noclip",
    gameSlug: "half-life-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Enable cheats with sv_cheats 1, then enter noclip. Enter it again to return to normal movement.",
    code: "sv_cheats 1\nnoclip",
    whatItDoes:
      "Lets Gordon fly through walls and level geometry for exploration or troubleshooting.",
    requirements:
      "Single-player only. Save before using it; leaving the playable area can strand you or trigger unfinished map space. Achievements are disabled for the session while cheats are active.",
    effects: [
      "Enables free flight through geometry",
      "Toggles off when entered again",
      "Useful for exploring or recovering a stuck save",
      "Disables achievements for the current session",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "Noclip is a built-in Source command documented by the Steam Community guide and command references. Keep a save before flying outside the map.",
      sources: HALF_LIFE_2_SOURCES,
    },
    tags: ["noclip", "exploration", "console command", "source engine", "pc"],
  },
  {
    slug: "subnautica-no-damage",
    title: "Toggle no damage",
    gameSlug: "subnautica",
    type: "Console Command",
    platform: "PC and Mac",
    instructions:
      "Open the console with Shift + Enter or Shift + `, then enter nodamage. Enter it again to toggle the effect off.",
    code: "nodamage",
    whatItDoes:
      "Prevents the player from taking damage, the closest built-in equivalent to god mode.",
    requirements:
      "Single-player only. Using console commands disables achievements for that save file. Use a separate save if you want to earn achievements later.",
    effects: [
      "Blocks creature and environmental damage",
      "Can be toggled off by entering the command again",
      "Does not remove hunger, thirst, or oxygen limits",
      "Disables achievements for the save",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The command is documented by the Subnautica Wiki and current console-command references. Achievement behavior is save-specific; use a separate save.",
      sources: SUBNAUTICA_SOURCES,
    },
    tags: ["no damage", "god mode", "console command", "survival", "pc"],
  },
  {
    slug: "subnautica-free-crafting",
    title: "Toggle free crafting and building",
    gameSlug: "subnautica",
    type: "Console Command",
    platform: "PC and Mac",
    instructions:
      "Open the console and enter nocost. Enter it again to return to normal resource costs.",
    code: "nocost",
    whatItDoes:
      "Lets the Fabricator, Habitat Builder, Mobile Vehicle Bay, Vehicle Upgrade Console, and Modification Station work without required materials.",
    requirements:
      "Single-player only. Using the console disables achievements for that save. Existing materials may still be consumed if you have them, and deconstructing does not refund materials in this mode.",
    effects: [
      "Crafts and builds without required materials",
      "Affects fabricators, builders, and vehicle stations",
      "Toggles off when entered again",
      "Disables achievements for the save",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The command and its limits are documented by the Subnautica Wiki and current console-command references.",
      sources: SUBNAUTICA_SOURCES,
    },
    tags: ["free crafting", "building", "nocost", "console command", "pc"],
  },
  {
    slug: "subnautica-spawn-item",
    title: "Add an item to your inventory",
    gameSlug: "subnautica",
    type: "Console Command",
    platform: "PC and Mac",
    instructions:
      "Open the console and enter item, followed by the item ID and amount. Replace the example values with the resource you need.",
    code: "item titanium 10",
    whatItDoes:
      "Adds the specified quantity of an item directly to the player's inventory.",
    requirements:
      "Single-player only. Item IDs use one word for multiword names, such as copperwire. Using the console disables achievements for that save.",
    effects: [
      "Adds the requested item and quantity",
      "Uses item IDs rather than display names",
      "Defaults to one item if no amount is entered",
      "Disables achievements for the save",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The item syntax is documented by the Subnautica Wiki and current console-command references. Item IDs can vary with game version and mods.",
      sources: SUBNAUTICA_SOURCES,
    },
    tags: ["items", "resources", "console command", "survival", "pc"],
  },
  {
    slug: "fallout-4-god-mode",
    title: "Toggle god mode",
    gameSlug: "fallout-4",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Load a save, press the tilde key (~) to open the console, type tgm, and press Enter. Enter tgm again to turn it off.",
    code: "tgm",
    whatItDoes:
      "Toggles god mode, which prevents damage and radiation, grants unlimited ammo and action points, removes carry-weight limits, and supplies unlimited workshop resources.",
    requirements:
      "PC version only. The console is disabled in Survival mode. The key may differ on non-US keyboard layouts.",
    effects: [
      "No damage or radiation while active",
      "Unlimited ammo, action points, and carry weight",
      "Unlimited workshop resources",
      "Stimpaks and RadAway do not work while god mode is active",
      "Fusion cores still drain",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The Fallout Wiki documents tgm as the console command for god mode and notes that console commands do not disable Fallout 4 achievements. Some community guides disagree, so keep a clean save if achievements matter.",
      sources: FALLOUT_4_SOURCES,
    },
    tags: ["god mode", "tgm", "console command", "pc", "survival"],
  },
  {
    slug: "fallout-4-add-caps",
    title: "Add bottle caps",
    gameSlug: "fallout-4",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console with the tilde key, enter the command, and press Enter. Change the final number to add a different amount.",
    code: "player.additem f 1000",
    whatItDoes:
      "Adds 1,000 bottle caps directly to the player's inventory. The item ID f is the base-game caps form ID.",
    requirements:
      "PC version only, and the console is disabled in Survival mode. Save before using item commands so you can undo an accidental amount.",
    effects: [
      "Adds the requested number of caps",
      "Can be repeated with a different amount",
      "Changing f to another item ID adds a different item",
      "Does not complete quests or bypass vendor prices",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The caps form ID and player.additem syntax are documented by the Fallout Wiki and current console-command references.",
      sources: FALLOUT_4_SOURCES,
    },
    tags: ["caps", "money", "items", "console command", "pc"],
  },
  {
    slug: "fallout-4-all-map-markers",
    title: "Reveal all map markers",
    gameSlug: "fallout-4",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console with the tilde key, type tmm 1, and press Enter. Use tmm 0 if you want to remove the markers again.",
    code: "tmm 1",
    whatItDoes:
      "Adds every map marker to the Pip-Boy map and enables fast travel to those locations. tmm 0 removes the markers.",
    requirements:
      "PC version only. The console is disabled in Survival mode. This permanently changes the current save unless you reload an earlier one.",
    effects: [
      "Reveals all map markers",
      "Enables fast travel to revealed locations",
      "Can skip intended exploration and discovery",
      "tmm 0 removes the markers again",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "documented",
      note: "The Fallout Wiki lists tmm 1 as the map-marker command and warns that console changes can be difficult to undo.",
      sources: FALLOUT_4_SOURCES,
    },
    tags: ["map", "fast travel", "tmm", "console command", "pc"],
  },
  {
    slug: "portal-enable-cheats",
    title: "Enable cheat commands",
    gameSlug: "portal",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open Options > Keyboard > Advanced, enable the developer console, then press the backtick key (`) and enter sv_cheats 1.",
    code: "sv_cheats 1",
    whatItDoes:
      "Unlocks the console commands that Portal marks as cheats. Enter sv_cheats 0 to turn them off again.",
    requirements:
      "PC version. The developer console must be enabled in the keyboard options. Enabling cheats disables achievements and challenge-mode records while active.",
    effects: [
      "Allows cheat-protected console commands",
      "Works in the classic PC release of Portal",
      "Disables achievements and challenge records",
      "Must be re-enabled after restarting the game",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The Portal Wiki documents sv_cheats as the prerequisite for cheat commands and notes that it disables achievements and challenge-mode records.",
      sources: PORTAL_SOURCES,
    },
    tags: ["sv_cheats", "console command", "pc", "developer console"],
  },
  {
    slug: "portal-god-mode",
    title: "Toggle god mode",
    gameSlug: "portal",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console, enter sv_cheats 1, then enter god. Enter god again to turn it off.",
    code: "god",
    whatItDoes:
      "Toggles invincibility for the player, preventing damage from turrets, falls, and other hazards while active.",
    requirements:
      "PC version. sv_cheats 1 must be enabled first, and achievements are disabled while cheats are active.",
    effects: [
      "Prevents damage while active",
      "Toggles off when entered again",
      "Requires sv_cheats 1",
      "Disables achievements for the session",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "god is a standard Source-engine console command documented for Portal by the Portal Wiki and community command lists.",
      sources: PORTAL_SOURCES,
    },
    tags: ["god mode", "invincibility", "console command", "pc", "source engine"],
  },
  {
    slug: "portal-noclip",
    title: "Toggle noclip",
    gameSlug: "portal",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console, enter sv_cheats 1, then enter noclip. Enter noclip again to return to normal movement.",
    code: "noclip",
    whatItDoes:
      "Toggles collision-free flight, allowing the player to pass through walls and reach areas outside the intended route.",
    requirements:
      "PC version. sv_cheats 1 must be enabled first. Leaving the playable area can break scripted events or soft-lock a chamber.",
    effects: [
      "Fly through walls and objects",
      "Toggles off when entered again",
      "Can bypass puzzle triggers and scripted events",
      "Disables achievements for the session",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "documented",
      note: "noclip is a standard Source-engine console command documented for Portal by the Portal Wiki and community command lists.",
      sources: PORTAL_SOURCES,
    },
    tags: ["noclip", "flight", "console command", "pc", "source engine"],
  },
  {
    slug: "left-4-dead-2-enable-cheats",
    title: "Enable cheat commands",
    gameSlug: "left-4-dead-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Enable the developer console in Options > Keyboard/Mouse, then open it with the tilde key (~) and enter sv_cheats 1. Start a local map with the map command if cheats do not take effect.",
    code: "sv_cheats 1",
    whatItDoes:
      "Unlocks cheat-protected console commands on the current local server. Enter sv_cheats 0 to turn them off again.",
    requirements:
      "PC version. Cheats work in local games, not on official or unmodded multiplayer servers. Enabling them disables achievements until the game is restarted.",
    effects: [
      "Allows cheat commands on the current local server",
      "Works best in a map started through the console",
      "Disables achievements until the game restarts",
      "Does not work on secured online servers",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The Left 4 Dead Wiki and Steam Community guide document sv_cheats as the cheat prerequisite and note that achievements are disabled.",
      sources: LEFT_4_DEAD_2_SOURCES,
    },
    tags: ["sv_cheats", "console command", "pc", "developer console"],
  },
  {
    slug: "left-4-dead-2-god-mode",
    title: "Toggle team god mode",
    gameSlug: "left-4-dead-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console, enter sv_cheats 1, then enter god 1. Enter god 0 to turn it off.",
    code: "god 1",
    whatItDoes:
      "Makes the player's team invincible, preventing damage from common Infected, special Infected, and environmental hazards.",
    requirements:
      "PC version and a local game with sv_cheats 1 enabled. Achievements are disabled while cheats are active.",
    effects: [
      "The team takes no damage",
      "Survivors are not slowed by special Infected attacks",
      "Requires sv_cheats 1",
      "Enter god 0 to restore normal damage",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The god command and its team-wide effect are documented by the Left 4 Dead Wiki and Steam Community command references.",
      sources: LEFT_4_DEAD_2_SOURCES,
    },
    tags: ["god mode", "invincibility", "co-op", "console command", "pc"],
  },
  {
    slug: "left-4-dead-2-give-ak47",
    title: "Spawn an AK-47",
    gameSlug: "left-4-dead-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console, enter sv_cheats 1, then enter give rifle_ak47. The weapon is added to your inventory.",
    code: "give rifle_ak47",
    whatItDoes:
      "Spawns an AK-47 and places it in the player's inventory, replacing the current primary weapon if one is equipped.",
    requirements:
      "PC version and a local game with sv_cheats 1 enabled. The command may not work on secured online servers.",
    effects: [
      "Adds an AK-47 to the player's inventory",
      "Requires sv_cheats 1",
      "Can be repeated for other weapon entity names",
      "Disables achievements until the game restarts",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The weapon entity name and give syntax are widely documented for Left 4 Dead 2 console use. Weapon availability can vary by campaign and server settings.",
      sources: LEFT_4_DEAD_2_SOURCES,
    },
    tags: ["ak-47", "weapons", "give", "console command", "pc"],
  },
  {
    slug: "oblivion-god-mode",
    title: "Toggle god mode",
    gameSlug: "the-elder-scrolls-iv-oblivion",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Load a save, press the tilde key (~) to open the console, type tgm, and press Enter. Enter tgm again to turn it off.",
    code: "tgm",
    whatItDoes:
      "Toggles god mode, making the player invincible and removing most resource limits, including spell cost, encumbrance, ammo, and equipment degradation.",
    requirements:
      "PC version. Create a separate save before experimenting. The console is a developer tool, not an official difficulty option.",
    effects: [
      "Immunity to almost all damage",
      "Health, Magicka, and Fatigue do not decrease",
      "Spells can be cast regardless of cost or skill",
      "Encumbrance is ignored and equipment does not degrade",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "UESP documents tgm as Oblivion's god-mode toggle and lists its effects. The classic PC release does not use Steam achievements, but console changes can still affect a save.",
      sources: OBLIVION_SOURCES,
    },
    tags: ["god mode", "tgm", "console command", "pc", "bethesda"],
  },
  {
    slug: "oblivion-add-gold",
    title: "Add gold",
    gameSlug: "the-elder-scrolls-iv-oblivion",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console with the tilde key, enter the command, and press Enter. Change the final number to add a different amount.",
    code: "player.additem f 1000",
    whatItDoes:
      "Adds 1,000 gold directly to the player's inventory. The item ID f is the base-game gold form ID.",
    requirements:
      "PC version. Save before using item commands so you can undo an accidental amount.",
    effects: [
      "Adds the requested amount of gold",
      "Uses the same additem syntax as other items",
      "Changing f to another item ID adds a different item",
      "Does not complete quests or change merchant prices",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "UESP documents player.additem F as the console command for adding gold in Oblivion.",
      sources: OBLIVION_SOURCES,
    },
    tags: ["gold", "money", "items", "console command", "pc"],
  },
  {
    slug: "oblivion-all-map-markers",
    title: "Reveal all map markers",
    gameSlug: "the-elder-scrolls-iv-oblivion",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console with the tilde key, type tmm 1, and press Enter. Use tmm 0 to hide all markers again.",
    code: "tmm 1",
    whatItDoes:
      "Shows all map markers on the world map, including locations the player has not discovered. tmm 0 hides every marker again.",
    requirements:
      "PC version. This permanently changes the current save unless you reload an earlier one.",
    effects: [
      "Reveals all map markers",
      "Can skip intended exploration and discovery",
      "tmm 0 hides all markers, including city markers",
      "Changes persist in the current save",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "documented",
      note: "UESP documents tmm 1 as the command to show all map markers and warns that tmm 0 hides every marker.",
      sources: OBLIVION_SOURCES,
    },
    tags: ["map", "markers", "tmm", "console command", "pc"],
  },
  {
    slug: "the-sims-4-motherlode",
    title: "Add 50,000 Simoleons",
    gameSlug: "the-sims-4",
    type: "Cheat Code",
    platform: "PC, Mac, PS4, Xbox One",
    instructions:
      "Enter Live mode, open the cheat console with Ctrl+Shift+C, type motherlode, and press Enter.",
    code: "motherlode",
    whatItDoes:
      "Adds 50,000 Simoleons to the current household's funds. kaching and rosebud add 1,000 instead.",
    requirements:
      "The household must be loaded in Live mode. The cheat console is opened with Ctrl+Shift+C on PC and Mac, or the four shoulder buttons on consoles.",
    effects: [
      "Adds 50,000 Simoleons to household funds",
      "Can be repeated",
      "Does not require testingcheats",
      "Smaller money cheats: kaching or rosebud add 1,000",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "Electronic Arts documents motherlode as the 50,000 Simoleon money cheat. EA notes that some console cheats can disable achievements or trophies for the current save.",
      sources: SIMS_4_SOURCES,
    },
    tags: ["money", "simoleons", "motherlode", "cheat code", "pc"],
  },
  {
    slug: "the-sims-4-testing-cheats",
    title: "Enable testing cheats",
    gameSlug: "the-sims-4",
    type: "Cheat Code",
    platform: "PC, Mac, PS4, Xbox One",
    instructions:
      "Open the cheat console with Ctrl+Shift+C, type testingcheats true, and press Enter. Use testingcheats false to disable it.",
    code: "testingcheats true",
    whatItDoes:
      "Enables advanced testing cheats, including shift-click interactions on Sims, objects, and the mailbox for needs, relationships, and object states.",
    requirements:
      "The household must be loaded. On consoles, cheats that require testingcheats true can disable achievements or trophies for that save.",
    effects: [
      "Enables shift-click cheat interactions",
      "Allows need and relationship adjustments",
      "Unlocks additional object-state options",
      "Use testingcheats false to disable",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "EA documents testingcheats true as the switch for advanced cheats. EA warns that testingcheats-based console cheats can disable achievements or trophies for the current save.",
      sources: SIMS_4_SOURCES,
    },
    tags: ["testingcheats", "needs", "relationships", "cheat code", "pc"],
  },
  {
    slug: "the-sims-4-cas-fulleditmode",
    title: "Edit a Sim in Create-a-Sim",
    gameSlug: "the-sims-4",
    type: "Cheat Code",
    platform: "PC, Mac, PS4, Xbox One",
    instructions:
      "Enable testingcheats true, then enter cas.fulleditmode. Shift-click a Sim and choose Edit in Create-a-Sim, or use a mirror or dresser.",
    code: "cas.fulleditmode",
    whatItDoes:
      "Unlocks full Create-a-Sim editing for existing Sims, including appearance, traits, and other options normally locked after creation.",
    requirements:
      "testingcheats true must be enabled first. The household must be loaded, and the Sim must be available to edit.",
    effects: [
      "Unlocks full Create-a-Sim editing",
      "Works on existing household Sims",
      "Requires testingcheats true",
      "Can change traits and appearance",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "documented",
      note: "EA lists cas.fulleditmode as the Create-a-Sim editing cheat and documents the testingcheats requirement.",
      sources: SIMS_4_SOURCES,
    },
    tags: ["create-a-sim", "cas", "editing", "cheat code", "pc"],
  },
  {
    slug: "the-sims-4-moveobjects",
    title: "Move objects freely",
    gameSlug: "the-sims-4",
    type: "Cheat Code",
    platform: "PC, Mac, PS4, Xbox One",
    instructions:
      "Open the cheat console in Build/Buy mode, type bb.moveobjects, and press Enter. Use bb.moveobjects off to disable it.",
    code: "bb.moveobjects",
    whatItDoes:
      "Toggles free object placement, allowing furniture and decorations to overlap or sit outside normal placement rules.",
    requirements:
      "The cheat must be entered in Build/Buy mode. It does not require testingcheats.",
    effects: [
      "Allows objects to overlap",
      "Removes some placement restrictions",
      "Can place objects outside normal grid rules",
      "Use bb.moveobjects off to disable",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "EA documents bb.moveobjects as a Build mode cheat. It does not require testingcheats and is widely used for decorative builds.",
      sources: SIMS_4_SOURCES,
    },
    tags: ["build mode", "moveobjects", "decorating", "cheat code", "pc"],
  },
  {
    slug: "age-of-empires-2-de-robin-hood",
    title: "Add 10,000 gold",
    gameSlug: "age-of-empires-ii-definitive-edition",
    type: "Cheat Code",
    platform: "PC",
    instructions:
      "Enable Allow Cheats before starting the match. Press Enter, type robin hood, and press Enter again.",
    code: "robin hood",
    whatItDoes:
      "Adds 10,000 gold to the player's resources in the current match.",
    requirements:
      "Cheats must be allowed in the match setup. Using cheats disables achievements for that match.",
    effects: [
      "Adds 10,000 gold",
      "Works in single-player and cheat-enabled multiplayer",
      "Does not affect other resources",
      "Disables achievements",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The official Age of Empires support page lists robin hood as the 10,000-gold cheat for Definitive Edition.",
      sources: AGE_OF_EMPIRES_2_SOURCES,
    },
    tags: ["gold", "resources", "robin hood", "cheat code", "pc"],
  },
  {
    slug: "age-of-empires-2-de-cheese-steak-jimmys",
    title: "Add 10,000 food",
    gameSlug: "age-of-empires-ii-definitive-edition",
    type: "Cheat Code",
    platform: "PC",
    instructions:
      "Enable Allow Cheats before starting the match. Press Enter, type cheese steak jimmy's, and press Enter again.",
    code: "cheese steak jimmy's",
    whatItDoes:
      "Adds 10,000 food to the player's resources in the current match.",
    requirements:
      "Cheats must be allowed in the match setup. Include the apostrophe in jimmy's.",
    effects: [
      "Adds 10,000 food",
      "Works in single-player and cheat-enabled multiplayer",
      "Does not affect other resources",
      "Disables achievements",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The official Age of Empires support page lists cheese steak jimmy's as the 10,000-food cheat for Definitive Edition.",
      sources: AGE_OF_EMPIRES_2_SOURCES,
    },
    tags: ["food", "resources", "cheese steak jimmy's", "cheat code", "pc"],
  },
  {
    slug: "age-of-empires-2-de-cobra-car",
    title: "Spawn the Cobra Car",
    gameSlug: "age-of-empires-ii-definitive-edition",
    type: "Cheat Code",
    platform: "PC",
    instructions:
      "Enable Allow Cheats before starting the match. Press Enter, type how do you turn this on, and press Enter again.",
    code: "how do you turn this on",
    whatItDoes:
      "Spawns the Cobra Car, a fast, heavily armed cheat unit with a machine gun and explosive rounds.",
    requirements:
      "Cheats must be allowed in the match setup. The Cobra Car can damage friendly units with its attacks.",
    effects: [
      "Spawns the Cobra Car cheat unit",
      "High damage and long range",
      "Can cause friendly-fire casualties",
      "Disables achievements",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The official Age of Empires support page and GameFAQs both list how do you turn this on as the Cobra Car cheat.",
      sources: AGE_OF_EMPIRES_2_SOURCES,
    },
    tags: ["cobra car", "unit", "cheat code", "pc", "hidden unit"],
  },
  {
    slug: "age-of-empires-2-de-all-resources",
    title: "Add 100,000 of every resource",
    gameSlug: "age-of-empires-ii-definitive-edition",
    type: "Cheat Code",
    platform: "PC",
    instructions:
      "Enable Allow Cheats before starting the match. Press Enter, type ninjalui, and press Enter again.",
    code: "ninjalui",
    whatItDoes:
      "Adds 100,000 food, wood, gold, and stone to the player's resources in the current match.",
    requirements:
      "Cheats must be allowed in the match setup. Using cheats disables achievements for that match.",
    effects: [
      "Adds 100,000 of each resource",
      "Covers food, wood, gold, and stone",
      "Works in single-player and cheat-enabled multiplayer",
      "Disables achievements",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The official Age of Empires support page lists ninjalui as a 100,000-of-every-resource cheat.",
      sources: AGE_OF_EMPIRES_2_SOURCES,
    },
    tags: ["resources", "ninjalui", "cheat code", "pc", "economy"],
  },
  {
    slug: "doom-eternal-infinite-ammo",
    title: "Infinite Ammo",
    gameSlug: "doom-eternal",
    type: "Unlockable",
    platform: "PC, PS4, Xbox One, Nintendo Switch, PS5, Xbox Series X|S",
    instructions:
      "Find the Infinite Ammo floppy disk in the Super Gore Nest mission. After clearing the mission, choose Mission Select from the campaign file, open the Cheat Codes menu, and activate Infinite Ammo before starting the replay.",
    code: "Infinite Ammo",
    whatItDoes:
      "Removes ammunition consumption for all weapons except the Crucible and Sentinel Hammer while the cheat is active.",
    requirements:
      "The cheat disk must be found first, and cheats can only be used on missions that have already been completed. Slayer Gates are disabled while any cheat is active.",
    effects: [
      "Most weapons no longer consume ammunition",
      "The Crucible and Sentinel Hammer still use their normal limits",
      "Collectibles found with the cheat active still count",
      "Slayer Gates cannot be entered while the cheat is active",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The Doom Wiki and PC Gamer document the cheat disk, its Super Gore Nest location, and the Mission Select activation flow.",
      sources: DOOM_ETERNAL_SOURCES,
    },
    tags: ["infinite ammo", "unlockable", "super gore nest", "mission select"],
  },
  {
    slug: "doom-eternal-iddqd",
    title: "IDDQD — Sentinel Armor",
    gameSlug: "doom-eternal",
    type: "Unlockable",
    platform: "PC, PS4, Xbox One, Nintendo Switch, PS5, Xbox Series X|S",
    instructions:
      "Find the IDDQD floppy disk in the Cultist Base mission. After completing the mission, open Mission Select, open the Cheat Codes menu, and enable IDDQD before launching the replay.",
    code: "IDDQD",
    whatItDoes:
      "Activates Sentinel Armor for the entire mission, significantly reducing the damage the Doom Slayer takes.",
    requirements:
      "The Cultist Base cheat disk must be collected first, and the mission must already be completed. Slayer Gates are disabled while cheats are active.",
    effects: [
      "Sentinel Armor remains active for the mission",
      "Damage taken is significantly reduced",
      "Not a full replacement for learning enemy patterns",
      "Slayer Gates are unavailable while active",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The Doom Wiki describes IDDQD as the Cultist Base cheat disk and notes that it applies Sentinel Armor for the mission.",
      sources: DOOM_ETERNAL_SOURCES,
    },
    tags: ["iddqd", "sentinel armor", "unlockable", "cultist base", "defense"],
  },
  {
    slug: "doom-eternal-idkfa",
    title: "IDKFA — All Weapons and Equipment",
    gameSlug: "doom-eternal",
    type: "Unlockable",
    platform: "PC, PS4, Xbox One, Nintendo Switch, PS5, Xbox Series X|S",
    instructions:
      "Find the IDKFA floppy disk in the ARC Complex mission. After clearing the mission, open Mission Select, open the Cheat Codes menu, and enable IDKFA before starting the replay.",
    code: "IDKFA",
    whatItDoes:
      "Unlocks and masters all weapons and equipment for the mission.",
    requirements:
      "The ARC Complex cheat disk must be found, and the mission must be completed. The Ancient Gods missions do not include this cheat because their equipment is already mastered.",
    effects: [
      "All weapons are available",
      "All weapon masteries are active",
      "All equipment is unlocked",
      "Slayer Gates are unavailable while active",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The Doom Wiki and PC Gamer document IDKFA as the ARC Complex cheat disk and list its all-weapons effect.",
      sources: DOOM_ETERNAL_SOURCES,
    },
    tags: ["idkfa", "weapons", "equipment", "unlockable", "arc complex"],
  },
  {
    slug: "terraria-drunk-world",
    title: "Create a Drunk world",
    gameSlug: "terraria",
    type: "In-Game Secret",
    platform: "PC, Console, Mobile",
    instructions:
      "Create a new world, enter 5162020 in the world seed field, and generate the world. Capitalization and spacing are ignored.",
    code: "5162020",
    whatItDoes:
      "Generates a special world with both Corruption and Crimson, altered world generation, and other unusual biome and loot behavior.",
    requirements:
      "The seed is entered during world creation. It changes the generated world permanently; existing worlds are not affected.",
    effects: [
      "Both evil biomes can appear in the same world",
      "World generation is deliberately chaotic",
      "Some loot and enemy behavior differ from a normal world",
      "The seed changes the world, not the player's inventory",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The official Terraria Wiki lists 5162020 as the Drunk special world seed and documents its combined evil biome generation.",
      sources: TERRARIA_SOURCES,
    },
    tags: ["world seed", "drunk", "corruption", "crimson", "secret"],
  },
  {
    slug: "terraria-for-the-worthy",
    title: "Create a For the Worthy world",
    gameSlug: "terraria",
    type: "In-Game Secret",
    platform: "PC, Console, Mobile",
    instructions:
      "Create a new world, enter for the worthy in the world seed field, and generate the world.",
    code: "for the worthy",
    whatItDoes:
      "Generates a much harder world with increased enemy stats, altered boss behavior, and other punishing changes.",
    requirements:
      "The seed is entered during world creation. It is intended for experienced players; a Classic world effectively behaves like Expert.",
    effects: [
      "World difficulty increases by one stage",
      "Enemies gain health, damage, and knockback resistance",
      "Bosses and world generation follow special rules",
      "Boss drops and higher-difficulty loot can appear",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The official Terraria Wiki lists for the worthy as a special world seed with documented difficulty changes.",
      sources: TERRARIA_SOURCES,
    },
    tags: ["world seed", "for the worthy", "difficulty", "challenge", "secret"],
  },
  {
    slug: "terraria-zenith-world",
    title: "Create a Zenith (Get fixed boi) world",
    gameSlug: "terraria",
    type: "In-Game Secret",
    platform: "PC, Console, Mobile",
    instructions:
      "Create a new world, enter get fixed boi in the world seed field, and generate the world.",
    code: "get fixed boi",
    whatItDoes:
      "Combines features from the other special world seeds into an intentionally extreme world sometimes called Get fixed boi.",
    requirements:
      "The seed is entered during world creation. It is a challenge world intended for players who have already finished Terraria.",
    effects: [
      "Combines many special seed rules",
      "Includes For the Worthy difficulty changes",
      "Alters world generation, enemies, and loot",
      "Intended for experienced players",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The official Terraria Wiki documents get fixed boi as the Zenith seed and describes it as a combination of the other special seeds.",
      sources: TERRARIA_SOURCES,
    },
    tags: ["world seed", "zenith", "get fixed boi", "challenge", "secret"],
  },
  {
    slug: "factorio-cheat-mode",
    title: "Enable free crafting",
    gameSlug: "factorio",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Open the console with the grave key (`), enter the command, and press Enter. Replace true with false to turn cheat mode off.",
    code: "/c game.player.cheat_mode=true",
    whatItDoes:
      "Enables cheat mode, allowing the player to craft items without consuming ingredients.",
    requirements:
      "Single-player or an admin in multiplayer. Script commands permanently disable achievements for the save, and the game warns before the first cheat command is run.",
    effects: [
      "Crafting no longer requires ingredients",
      "Can be disabled with game.player.cheat_mode=false",
      "Permanently disables achievements for the save",
      "Applies only to the current save",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "documented",
      note: "The Factorio Wiki documents game.player.cheat_mode and the Achievements page explains that script commands permanently disable achievements for the save.",
      sources: FACTORIO_SOURCES,
    },
    tags: ["cheat mode", "crafting", "console command", "pc", "achievements"],
  },
  {
    slug: "factorio-cheat-all",
    title: "Research everything and enable cheat mode",
    gameSlug: "factorio",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Open the console with the grave key, enter the command, and press Enter. Use /cheat off to disable cheat mode without undoing the research.",
    code: "/cheat all",
    whatItDoes:
      "Researches all technologies, enables cheat mode for free crafting, and grants some additional items.",
    requirements:
      "Admin permissions on multiplayer servers. Script and cheat commands permanently disable achievements for the save.",
    effects: [
      "Researches all technologies",
      "Enables free crafting",
      "Gives the player additional items",
      "Permanently disables achievements for the save",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "documented",
      note: "The Factorio Wiki lists /cheat all as a combined research and cheat-mode command and documents the achievement penalty.",
      sources: FACTORIO_SOURCES,
    },
    tags: ["research", "technologies", "cheat mode", "console command", "pc"],
  },
  {
    slug: "factorio-add-items",
    title: "Add items to your inventory",
    gameSlug: "factorio",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Open the console, enter the command with the item's internal name and desired count, and press Enter. Replace iron-plate with another item name as needed.",
    code: "/c game.player.insert{name=\"iron-plate\", count=100}",
    whatItDoes:
      "Adds 100 iron plates directly to the player's inventory. Change the name and count to add a different item or quantity.",
    requirements:
      "Admin permissions on multiplayer servers. Item names must match the internal names used by the game. Script commands permanently disable achievements for the save.",
    effects: [
      "Adds the requested item and quantity",
      "Uses internal item names rather than display names",
      "Does not require a chest or logistics network",
      "Permanently disables achievements for the save",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "documented",
      note: "The Factorio Wiki documents the player.insert example and internal item names. Script commands disable achievements for the save.",
      sources: FACTORIO_SOURCES,
    },
    tags: ["items", "inventory", "insert", "console command", "pc"],
  },
  {
    slug: "factorio-god-mode",
    title: "Enable free-camera god mode",
    gameSlug: "factorio",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Save first, open the console, and enter the command to destroy the player character. Use game.player.create_character() to spawn a new character at the world spawn point.",
    code: "/c game.player.character.destroy()",
    whatItDoes:
      "Removes the player character, leaving the controls attached to a free camera that can fly over obstacles and take no damage.",
    requirements:
      "Admin permissions on multiplayer servers. This changes the current save and permanently disables achievements. Spawning a new character returns control to a normal body.",
    effects: [
      "Player becomes a free-flying camera",
      "The character takes no damage while it does not exist",
      "game.player.create_character() restores a character",
      "Permanently disables achievements for the save",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "documented",
      note: "The Factorio Wiki documents character.destroy() as the god-mode/free-camera command and create_character() as the undo step.",
      sources: FACTORIO_SOURCES,
    },
    tags: ["god mode", "free camera", "character", "console command", "pc"],
  },
  {
    slug: "kingdom-come-add-money",
    title: "Add groschen",
    gameSlug: "kingdom-come-deliverance",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Add -devmode to the game's Steam launch options, launch the game, press the tilde key (~) to open the console, and enter the command with the desired amount.",
    code: "wh_cheat_money 1000",
    whatItDoes:
      "Adds 1,000 groschen to Henry's money. Change the number to add a different amount.",
    requirements:
      "PC version, with -devmode enabled in the Steam launch options. Save before using console commands. The command can be repeated.",
    effects: [
      "Adds the requested amount of groschen",
      "Requires dev mode enabled",
      "Does not disable achievements according to community references",
      "Changes the current save",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The Kingdom Come wiki and PC Gamer both document wh_cheat_money and the -devmode requirement. Amount behavior is widely reported, but keep a save before experimenting.",
      sources: KINGDOM_COME_SOURCES,
    },
    tags: ["money", "groschen", "devmode", "console command", "pc"],
  },
  {
    slug: "kingdom-come-add-item",
    title: "Add an item to your inventory",
    gameSlug: "kingdom-come-deliverance",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Enable -devmode, open the console with the tilde key, and enter the command with an item ID. Some versions may accept a quantity after the ID, but the amount parameter can be unreliable.",
    code: "wh_cheat_addItem <itemID> <amount>",
    whatItDoes:
      "Adds the item matching the supplied ID to Henry's inventory. Replace the placeholders with the item ID and desired quantity.",
    requirements:
      "PC version, with -devmode enabled. Item IDs are version-specific, and the quantity argument does not work reliably in every build. Save before using the command.",
    effects: [
      "Adds the specified item",
      "Requires a valid item ID",
      "Quantity behavior can vary by game version",
      "Changes the current save",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The Kingdom Come wiki documents wh_cheat_addItem and notes that the quantity parameter is unreliable. PC Gamer also lists the command and its dev-mode requirement.",
      sources: KINGDOM_COME_SOURCES,
    },
    tags: ["items", "inventory", "devmode", "console command", "pc"],
  },
  {
    slug: "valheim-enable-console",
    title: "Enable the Valheim console",
    gameSlug: "valheim",
    type: "Console Command",
    platform: "PC",
    instructions:
      "In Steam, right-click Valheim, open Properties, and add -console to Launch Options. Launch the game, then press F5 to open the console.",
    code: "-console",
    whatItDoes:
      "Adds the developer console to the game. The console is the entry point for Valheim's cheat and debug commands.",
    requirements:
      "PC version. Close and relaunch the game after changing launch options. In multiplayer, some commands require server admin permissions.",
    effects: [
      "Unlocks the F5 console",
      "Persists until the launch option is removed",
      "Does not itself change the world",
      "Some commands require admin rights in multiplayer",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The Valheim Wiki documents the -console launch option and the F5 console. Current builds use devcommands to unlock cheat commands; older guides may mention imacheater.",
      sources: VALHEIM_SOURCES,
    },
    tags: ["console", "launch option", "pc", "cheats"],
  },
  {
    slug: "valheim-devcommands",
    title: "Unlock developer commands",
    gameSlug: "valheim",
    type: "Console Command",
    platform: "PC",
    instructions:
      "After enabling the console, press F5, type devcommands, and press Enter. Older guides may use imacheater instead, but current builds use devcommands.",
    code: "devcommands",
    whatItDoes:
      "Unlocks the developer command set used for spawning items, toggling god mode, and other debug actions.",
    requirements:
      "PC version with -console enabled. In multiplayer, run the command as a server admin. Commands can affect the world for every player.",
    effects: [
      "Enables cheat and debug commands",
      "Remains active for the session",
      "Works in local worlds and on servers with admin rights",
      "Does not grant items or abilities by itself",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The Valheim Wiki lists devcommands as the current command that enables cheat commands, replacing the older imacheater command.",
      sources: VALHEIM_SOURCES,
    },
    tags: ["devcommands", "cheats", "console command", "pc"],
  },
  {
    slug: "valheim-god-mode",
    title: "Toggle god mode",
    gameSlug: "valheim",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console with F5, enter devcommands, then enter god. Run god again to turn the effect off.",
    code: "god",
    whatItDoes:
      "Toggles invulnerability for the player, preventing most forms of damage while the command is active.",
    requirements:
      "PC version with the console enabled and devcommands unlocked. Intended for testing and sandbox play; it changes the challenge of combat.",
    effects: [
      "Toggles player invulnerability",
      "Does not automatically restore health",
      "Can be turned off by running the command again",
      "Does not protect structures from damage",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The Valheim Wiki documents god as a toggle that makes the player invulnerable. It requires devcommands to be active.",
      sources: VALHEIM_SOURCES,
    },
    tags: ["god mode", "invulnerability", "console command", "pc"],
  },
  {
    slug: "valheim-spawn-items",
    title: "Spawn items or creatures",
    gameSlug: "valheim",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Enable devcommands, then use spawn followed by an item or creature name. For example, spawn Wood 50 creates 50 wood. The optional level argument applies to creature spawns.",
    code: "spawn [item] [amount] [level]",
    whatItDoes:
      "Spawns the named item or creature near the player. Item and creature names use Valheim's internal prefab names rather than always matching the display name.",
    requirements:
      "PC version with devcommands active. Spawning resources bypasses normal progression, and spawning creatures can create immediate danger. Save before experimenting.",
    effects: [
      "Spawns the requested item or creature",
      "Amount and level are optional arguments",
      "Uses internal prefab names",
      "Can clutter the world or create hostile encounters",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "The Valheim Wiki documents the spawn command, its optional amount and level arguments, and the need to enable devcommands first.",
      sources: VALHEIM_SOURCES,
    },
    tags: ["spawn", "items", "creatures", "console command", "pc"],
  },
  {
    slug: "project-zomboid-enable-debug",
    title: "Enable debug mode",
    gameSlug: "project-zomboid",
    type: "Console Command",
    platform: "PC",
    instructions:
      "In Steam, right-click Project Zomboid, open Properties, and add -debug to Launch Options. Close and relaunch the game.",
    code: "-debug",
    whatItDoes:
      "Starts Project Zomboid with developer tools enabled, including the debug menu and additional in-game panels.",
    requirements:
      "PC version. Back up the save before experimenting; debug tools can alter the world, inventory, and character state. Multiplayer servers may restrict these tools.",
    effects: [
      "Adds the debug menu",
      "Exposes item and vehicle spawning tools",
      "Shows additional developer information",
      "Can change the current save if tools are used",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "The PZ Wiki documents the -debug launch option and the debug menu. The tools are intended for development and testing, not normal play.",
      sources: PROJECT_ZOMBOID_SOURCES,
    },
    tags: ["debug mode", "launch option", "pc", "developer tools"],
  },
  {
    slug: "project-zomboid-debug-menu",
    title: "Open the debug menu",
    gameSlug: "project-zomboid",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Launch the game with -debug, then open the debug menu from the main menu or the in-game debug panel. The exact placement depends on the game version.",
    whatItDoes:
      "Provides access to item spawning, vehicle spawning, player tools, world controls, and other developer functions.",
    requirements:
      "PC version with -debug enabled. Some options only work in a local game, and multiplayer servers may block or ignore debug actions.",
    effects: [
      "Opens the developer tool panel",
      "Includes item and vehicle spawners",
      "Includes player and world tools",
      "Can change the current save",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "The PZ Wiki documents the debug menu and the tools it exposes. Menu layout has changed across builds, so the in-game labels may differ.",
      sources: PROJECT_ZOMBOID_SOURCES,
    },
    tags: ["debug menu", "developer tools", "pc", "spawn"],
  },
  {
    slug: "project-zomboid-god-mode",
    title: "Toggle god mode for a player",
    gameSlug: "project-zomboid",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Enable debug mode, open the debug menu, and use the god-mode or invulnerability option for the selected player. Turn it off when you are done testing.",
    whatItDoes:
      "Prevents the selected character from taking normal damage while the debug option is active.",
    requirements:
      "PC version with -debug enabled. Intended for testing and sandbox play; it removes much of the survival challenge and can affect the save.",
    effects: [
      "Protects the selected player from normal damage",
      "Does not change the rest of the world",
      "Can be toggled off from the debug tools",
      "Does not make the run legitimate for normal progression",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "The PZ Wiki documents player invulnerability and god-mode options within the debug tools. Exact labels vary by build.",
      sources: PROJECT_ZOMBOID_SOURCES,
    },
    tags: ["god mode", "invulnerability", "debug", "pc"],
  },
  {
    slug: "project-zomboid-spawn-items",
    title: "Spawn items from the debug menu",
    gameSlug: "project-zomboid",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Enable debug mode, open the item spawner, search for an item, and place it in the world or add it to a container. Use the vehicle spawner for cars.",
    whatItDoes:
      "Creates the selected item or vehicle without requiring the normal loot or crafting path.",
    requirements:
      "PC version with -debug enabled. Spawning items bypasses progression and can clutter or destabilize a save if overused.",
    effects: [
      "Adds the selected item or vehicle",
      "Bypasses normal loot and crafting",
      "Can be used repeatedly",
      "Changes the current save",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "The PZ Wiki documents the debug item and vehicle spawners. The exact menu path depends on the current build.",
      sources: PROJECT_ZOMBOID_SOURCES,
    },
    tags: ["spawn", "items", "vehicles", "debug", "pc"],
  },
  {
    slug: "rimworld-dev-mode",
    title: "Enable developer mode",
    gameSlug: "rimworld",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Open Options, find the Developer mode checkbox, and enable it. The developer toolbar appears at the top of the screen.",
    whatItDoes:
      "Unlocks RimWorld's developer tools, including debug actions, spawn menus, and testing options.",
    requirements:
      "PC, macOS, or Linux. The tools are intended for development and testing; using them can change the current save and bypass normal progression.",
    effects: [
      "Adds the developer toolbar",
      "Unlocks debug actions and spawn menus",
      "Can be disabled again from Options",
      "Does not itself change the colony",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The RimWorld Wiki documents developer mode as an option that enables the debug toolbar and testing tools.",
      sources: RIMWORLD_SOURCES,
    },
    tags: ["dev mode", "developer tools", "pc", "settings"],
  },
  {
    slug: "rimworld-god-mode",
    title: "Toggle god mode",
    gameSlug: "rimworld",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Enable developer mode and use the God mode toggle in the developer toolbar. Turn it off when you are done testing.",
    whatItDoes:
      "Activates the game's god-mode testing toggle, which is intended to keep pawns from suffering normal damage while it is active.",
    requirements:
      "PC, macOS, or Linux with developer mode enabled. Intended for testing rather than normal play, and it can make a colony much harder to lose.",
    effects: [
      "Toggles the god-mode testing option",
      "Reduces or prevents normal damage while active",
      "Does not replace normal defense planning",
      "Can be turned off from the developer toolbar",
    ],
    achievementWarning: false,
    saveWarning: false,
    verification: {
      status: "documented",
      note: "The RimWorld Wiki documents the god-mode toggle among the developer tools. Its exact behavior is intended for testing rather than a normal difficulty option.",
      sources: RIMWORLD_SOURCES,
    },
    tags: ["god mode", "developer tools", "testing", "pc"],
  },
  {
    slug: "rimworld-spawn-items",
    title: "Spawn items with the developer tools",
    gameSlug: "rimworld",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Enable developer mode, open the spawn menu from the developer toolbar, search for the desired item, and place it on the map.",
    whatItDoes:
      "Creates the selected item, resource, or building without requiring normal research, crafting, or trade.",
    requirements:
      "PC, macOS, or Linux with developer mode enabled. Spawning resources bypasses progression and can distort raid difficulty by increasing colony wealth.",
    effects: [
      "Spawns the selected item or building",
      "Bypasses research and crafting costs",
      "Can increase colony wealth",
      "Changes the current save",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "documented",
      note: "The RimWorld Wiki documents the developer spawn tools and notes that developer actions are intended for testing and debugging.",
      sources: RIMWORLD_SOURCES,
    },
    tags: ["spawn", "items", "developer tools", "wealth", "pc"],
  },
  {
    slug: "isaac-enable-debug-console",
    title: "Enable the debug console",
    gameSlug: "binding-of-isaac-rebirth",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Close the game, open options.ini in your Binding of Isaac save folder, change EnableDebugConsole=0 to EnableDebugConsole=1, and save the file. Launch the game and press the grave/tilde key during a run to open the console.",
    code: "EnableDebugConsole=1",
    whatItDoes:
      "Unlocks the debug console for Afterbirth+, Repentance, and Repentance+. The console can spawn items, teleport between rooms, and run debug commands.",
    requirements:
      "PC, macOS, or Linux. Edit options.ini while the game is closed. On Afterbirth+, the wiki notes that an enabled mod can also open the console. Console use can block achievements and unlocks on a save until Mom has been defeated.",
    effects: [
      "Enables the debug console",
      "Opens with the grave/tilde key",
      "Requires a restart after editing options.ini",
      "Can affect achievements and unlocks",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The Binding of Isaac Wiki documents EnableDebugConsole in options.ini and the grave/tilde console key. Game Rant also describes the options.ini edit.",
      sources: ISAAC_SOURCES,
    },
    tags: ["console", "options.ini", "debug", "pc", "achievements"],
  },
  {
    slug: "isaac-giveitem",
    title: "Give yourself an item",
    gameSlug: "binding-of-isaac-rebirth",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Open the debug console during a run and enter giveitem followed by an item name or ID. For example, giveitem Brimstone adds Brimstone. Use listcollectibles to see what Isaac is carrying.",
    code: "giveitem Brimstone",
    whatItDoes:
      "Adds the named collectible to Isaac's inventory. The command accepts item names and ID forms, and item IDs can be prefixed with c.",
    requirements:
      "Debug console enabled. The command edits the current run and can disable achievements or unlocks on a save that has not defeated Mom.",
    effects: [
      "Adds the specified collectible",
      "Works with item names or IDs",
      "Changes the current run immediately",
      "Can block achievements and unlocks",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The Binding of Isaac Wiki documents giveitem and its item-name and ID formats, plus the achievement caveat for saves that have not defeated Mom.",
      sources: ISAAC_SOURCES,
    },
    tags: ["giveitem", "items", "console command", "pc", "achievements"],
  },
  {
    slug: "isaac-infinite-hp",
    title: "Enable infinite health",
    gameSlug: "binding-of-isaac-rebirth",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Open the debug console and enter debug 3. Run the command again to turn the effect off.",
    code: "debug 3",
    whatItDoes:
      "Enables the Infinite HP debug mode from the console's debug command. Taking damage does not reduce Isaac's health while it is active.",
    requirements:
      "Debug console enabled. This is a developer debug toggle, not a normal difficulty option, and it can affect achievements and unlocks.",
    effects: [
      "Isaac takes no health loss from damage",
      "Toggles off when entered again",
      "Does not prevent all run-ending situations",
      "Can block achievements and unlocks",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The Binding of Isaac Wiki lists debug 3 as Infinite HP and documents the console's achievement caveat.",
      sources: ISAAC_SOURCES,
    },
    tags: ["debug", "infinite hp", "health", "console command", "pc"],
  },
  {
    slug: "isaac-high-damage",
    title: "Enable high damage",
    gameSlug: "binding-of-isaac-rebirth",
    type: "Console Command",
    platform: "PC, macOS, Linux",
    instructions:
      "Open the debug console and enter debug 4. Run the command again to turn the effect off.",
    code: "debug 4",
    whatItDoes:
      "Enables the High Damage debug mode, adding a large flat damage bonus for testing and sandbox play.",
    requirements:
      "Debug console enabled. Intended for testing and debugging; it changes the run balance and can affect achievements and unlocks.",
    effects: [
      "Adds a large damage bonus",
      "Toggles off when entered again",
      "Can make fights trivially short",
      "Can block achievements and unlocks",
    ],
    achievementWarning: true,
    saveWarning: false,
    verification: {
      status: "community-verified",
      note: "The Binding of Isaac Wiki lists debug 4 as High Damage. Debug modes are developer tools rather than normal gameplay options.",
      sources: ISAAC_SOURCES,
    },
    tags: ["debug", "damage", "console command", "pc"],
  },
  {
    slug: "darkest-dungeon-enable-debug-input",
    title: "Enable debug input",
    gameSlug: "darkest-dungeon",
    type: "Console Command",
    platform: "PC",
    instructions:
      "In Steam, right-click Darkest Dungeon, open Properties, and add -enabledebuginput to Launch Options. While loaded into a save and not typing in a text field, you can also type debugon to toggle the debug input without the launch option.",
    code: "-enabledebuginput",
    whatItDoes:
      "Enables developer debug hotkeys for the current game session. The hotkeys can change gold, heirlooms, stress, torchlight, hero stats, and combat state.",
    requirements:
      "PC version. Debug hotkeys are intended for testing and can change saves or bypass normal progression. Keep a backup save before experimenting.",
    effects: [
      "Enables the debug hotkey set",
      "Works only while a save is loaded",
      "Can be toggled with debugon or debugoff",
      "Can change the current save",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "The Official Darkest Dungeon Wiki and the Steam Community Debug Input Guide both document -enabledebuginput and the debugon toggle.",
      sources: DARKEST_DUNGEON_SOURCES,
    },
    tags: ["debug", "launch option", "hotkeys", "pc"],
  },
  {
    slug: "darkest-dungeon-debugon",
    title: "Toggle debug input inside a save",
    gameSlug: "darkest-dungeon",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Load a save, make sure you are not typing in a text field, and type debugon to enable debug input. Type debugoff to disable it again.",
    code: "debugon",
    whatItDoes:
      "Turns the debug hotkeys on or off without requiring the -enabledebuginput launch option.",
    requirements:
      "PC version. The command only works while a save is loaded and no text field is active. Debug input is intended for testing and can alter the save.",
    effects: [
      "Enables debug hotkeys",
      "Turns off with debugoff",
      "Requires a loaded save",
      "Can change the current save",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "The Steam Community Debug Input Guide and the Darkest Dungeon Wiki document typing debugon and debugoff while a save is loaded.",
      sources: DARKEST_DUNGEON_SOURCES,
    },
    tags: ["debug", "hotkeys", "toggle", "pc"],
  },
  {
    slug: "darkest-dungeon-add-gold-heirlooms",
    title: "Add gold, heirlooms, and shards",
    gameSlug: "darkest-dungeon",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Enable debug input, return to the hamlet, and press Ctrl+E. The cheat adds gold and a stack of each heirloom and shard while the game is in the hamlet, not during a mission.",
    code: "Ctrl+E",
    whatItDoes:
      "Adds 10,000 gold and 10 of each heirloom and shard to the player's resources.",
    requirements:
      "PC version with debug input enabled. Must be used while loaded into the hamlet. Changes the current save.",
    effects: [
      "Adds 10,000 gold",
      "Adds 10 of each heirloom and shard",
      "Only works in the hamlet",
      "Changes the current save",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "The Official Darkest Dungeon Wiki lists Ctrl+E as a hamlet-only debug hotkey that adds 10k gold and 10 of each heirloom and shard.",
      sources: DARKEST_DUNGEON_SOURCES,
    },
    tags: ["gold", "heirlooms", "hamlet", "debug", "pc"],
  },
  {
    slug: "darkest-dungeon-heal-stress",
    title: "Heal stress on the selected hero",
    gameSlug: "darkest-dungeon",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Enable debug input, select a hero during a mission, and press F6 to clear that hero's stress. The hotkey works on the selected hero, so check your selection first.",
    code: "F6",
    whatItDoes:
      "Removes all stress from the currently selected hero. It is one of the debug mode hotkeys available during a dungeon mission.",
    requirements:
      "PC version with debug input enabled. Must be used during a mission with a valid hero selected. Changes the current save.",
    effects: [
      "Removes all stress from the selected hero",
      "Works only during a mission",
      "Affects one hero at a time",
      "Changes the current save",
    ],
    achievementWarning: false,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "The Official Darkest Dungeon Wiki lists F6 as a mission-only debug hotkey that heals all stress on the selected hero.",
      sources: DARKEST_DUNGEON_SOURCES,
    },
    tags: ["stress", "heal", "debug", "hotkeys", "pc"],
  },
  {
    slug: "xcom-2-enable-console",
    title: "Enable the developer console",
    gameSlug: "xcom-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "In Steam, right-click XCOM 2, open Properties, and add -allowconsole to Launch Options. Launch the game and press the tilde (~) key or backslash (\\) to open the console in a mission or aboard the Avenger.",
    code: "-allowconsole",
    whatItDoes:
      "Enables the developer console, which accepts commands for resources, facilities, technologies, soldier classes, and combat cheats.",
    requirements:
      "PC version. Console commands are developer tools and can change the campaign or affect achievement eligibility. Use a separate save for testing.",
    effects: [
      "Enables the console in missions and on the Avenger",
      "Opens with the tilde or backslash key",
      "Accepts case-insensitive commands",
      "Can change the current campaign",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "GameWatcher and Tweak.gg both document -allowconsole as the Steam launch option and describe opening the console with the tilde key.",
      sources: XCOM_2_SOURCES,
    },
    tags: ["console", "launch option", "pc", "developer tools"],
  },
  {
    slug: "xcom-2-give-resource",
    title: "Add supplies, intel, or alien resources",
    gameSlug: "xcom-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console aboard the Avenger and enter GiveResource followed by the resource name and amount. For example, GiveResource Supplies 300 adds 300 supplies. Exit and re-enter a room on the Avenger to refresh the displayed total.",
    code: "GiveResource Supplies 300",
    whatItDoes:
      "Adds the chosen quantity of a resource such as Supplies, Intel, EleriumDust, EleriumCore, or AlienAlloy to the campaign.",
    requirements:
      "PC version with the console enabled. The command generally requires you to already have at least one of the resource you are adding. Changes the current campaign.",
    effects: [
      "Adds the selected resource and amount",
      "Works for supplies, intel, alloys, dust, and cores",
      "Displayed totals may need a screen refresh",
      "Changes the current campaign",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "GameWatcher and Keengamer list GiveResource with resource names and quantities, and note that the displayed total updates after changing rooms on the Avenger.",
      sources: XCOM_2_SOURCES,
    },
    tags: ["resources", "supplies", "intel", "console command", "pc"],
  },
  {
    slug: "xcom-2-powerup",
    title: "Enable mission god mode",
    gameSlug: "xcom-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console during a tactical mission and enter PowerUp. Enter PowerUp again to disable it. The effect does not carry between missions or save loads.",
    code: "PowerUp",
    whatItDoes:
      "Turns on the game's mission god mode: infinite action points, no reloading required, most shots hit, and soldiers take no damage.",
    requirements:
      "PC version with the console enabled. Must be used during a mission and re-enabled after loading a save or starting a new battle. Some players report crashes when using it heavily.",
    effects: [
      "Grants infinite action points",
      "Removes reloading requirements",
      "Most shots hit",
      "Soldiers take no damage",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "GameWatcher and Keengamer document PowerUp as XCOM 2's mission god mode, note that it resets between battles and save loads, and warn about possible crashes.",
      sources: XCOM_2_SOURCES,
    },
    tags: ["god mode", "powerup", "mission", "console command", "pc"],
  },
  {
    slug: "xcom-2-take-no-damage",
    title: "Toggle no damage in a mission",
    gameSlug: "xcom-2",
    type: "Console Command",
    platform: "PC",
    instructions:
      "Open the console during a tactical mission and enter TakeNoDamage. Enter the command again to disable it.",
    code: "TakeNoDamage",
    whatItDoes:
      "Toggles damage immunity for the squad during the current mission without granting the extra actions and accuracy of PowerUp.",
    requirements:
      "PC version with the console enabled. Must be used during a mission, and the toggle resets between battles or save loads.",
    effects: [
      "Soldiers take no damage while active",
      "Does not grant unlimited actions",
      "Toggles off with the same command",
      "Resets between missions",
    ],
    achievementWarning: true,
    saveWarning: true,
    verification: {
      status: "community-verified",
      note: "GameWatcher and Keengamer list TakeNoDamage as a toggle that makes the squad immune to enemy damage during a mission.",
      sources: XCOM_2_SOURCES,
    },
    tags: ["no damage", "invulnerability", "console command", "pc"],
  },
];

export const cheatNotes: CheatNote[] = [
  {
    gameSlug: "cyberpunk-2077",
    note: "No official cheat codes. Third-party console tools and trainers exist, but they can break saves and are outside the scope of this hub. Use build planning and difficulty settings instead.",
  },
  {
    gameSlug: "elden-ring",
    note: "No official cheat codes. Spirit Ashes, summon signs, and exploration are the intended ways to adjust difficulty. This hub does not cover external trainers or save editors.",
  },
  {
    gameSlug: "the-witcher-3",
    note: "No official cheat codes. A debug console can be enabled through unofficial modifications, but this hub does not cover it because it is not part of the base game.",
  },
  {
    gameSlug: "baldurs-gate-3",
    note: "No official cheat codes. Difficulty settings, party respecs, and save management are the legitimate ways to adjust the experience.",
  },
  {
    gameSlug: "starfield",
    note: "Starfield's PC version includes a developer console, but it is not a curated cheat system. This hub does not list commands because they can affect achievements and saves. Use difficulty settings and ship upgrades instead.",
  },
  {
    gameSlug: "hogwarts-legacy",
    note: "No official cheat codes or built-in console. Difficulty settings and accessibility options are the supported ways to adjust the experience; unofficial mods are outside this hub's scope.",
  },
  {
    gameSlug: "god-of-war",
    note: "No official cheat codes. Difficulty settings, accessibility options, and New Game+ are the supported ways to adjust the experience.",
  },
  {
    gameSlug: "sekiro-shadows-die-twice",
    note: "No official cheat codes or difficulty menu. Prosthetics, stealth, and practice are the intended ways to approach hard fights; external trainers and save editors are outside this hub's scope.",
  },
  {
    gameSlug: "the-elder-scrolls-v-skyrim",
    note: "Skyrim's PC console is built in and widely documented, but it is not an official cheat menu. This hub does not list commands because they can break quests and saves; use mods or difficulty settings deliberately.",
  },
  {
    gameSlug: "stardew-valley",
    note: "No official cheat codes. The game includes options and mods can change it, but this hub only lists in-game guidance and does not cover external tools.",
  },
  {
    gameSlug: "hades",
    note: "No cheat codes. God Mode is a supported accessibility option in the settings: it starts with a 20% damage reduction and increases after each failed run. It does not disable story progress.",
  },
  {
    gameSlug: "hollow-knight",
    note: "No built-in cheat menu or official console. Debug tools and mods require unofficial setup, can break saves, and are outside this hub's scope.",
  },
  {
    gameSlug: "disco-elysium",
    note: "No official cheat console in the retail game. Save before risky red checks if you care about the outcome, but remember that failure is part of the story. External save editors and mods are not covered here.",
  },
  {
    gameSlug: "fallout-new-vegas",
    note: "The PC version has a developer console, but it is not a curated cheat menu. Commands can alter quest states, factions, and saves, and may affect achievements. This hub does not list commands; keep a separate save and use in-game systems instead.",
  },
  {
    gameSlug: "nier-automata",
    note: "No official cheat console. Difficulty settings and auto chips are the supported ways to adjust combat. A late optional choice can delete save data, so back up your save before making it.",
  },
  {
    gameSlug: "resident-evil-4",
    note: "No official cheat codes. Assisted difficulty, aim assist, and accessibility options are supported. Paid weapon upgrade tickets are optional shortcuts sold as DLC, not cheat codes.",
  },
  {
    gameSlug: "la-noire",
    note: "No official cheat codes. Intuition points, evidence, and interrogation choices are the supported systems. External save editors and trainers are outside this hub's scope.",
  },
  {
    gameSlug: "yakuza-0",
    note: "No official cheat codes. Money, equipment, and combat upgrades are earned through the game's economy and side content. Trainers and save editors are not covered here.",
  },
  {
    gameSlug: "bioshock-remastered",
    note: "No official cheat menu. The PC version has console commands, but they are developer tools rather than a curated cheat system and can affect achievements or save behavior. This hub does not list them.",
  },
  {
    gameSlug: "portal-2",
    note: "No official cheat menu. The PC developer console is intended for testing and is not part of the normal puzzle experience. This hub does not list commands; use the in-game commentary and challenge modes instead.",
  },
  {
    gameSlug: "dark-souls-iii",
    note: "No official cheat codes. The intended ways to adjust difficulty are levels, weapon upgrades, Estus upgrades, and summoning. Third-party trainers and save editors can break saves or affect online play, so this hub does not cover them.",
  },
  {
    gameSlug: "mass-effect-legendary-edition",
    note: "No official cheat codes. Difficulty settings, New Game+, and imported saves are the supported ways to replay the trilogy. PC console tools require unofficial modifications and are outside this hub's scope.",
  },
  {
    gameSlug: "persona-5-royal",
    note: "No official cheat codes. Safety difficulty, New Game+, and the game's own fusion and equipment systems are the supported ways to adjust the experience. Trainers and save editors are not covered here.",
  },
  {
    gameSlug: "monster-hunter-world",
    note: "No official cheat menu. Equipment, decorations, and practice are the intended progression systems. Mods and trainers can affect saves or multiplayer sessions, so this hub does not cover them.",
  },
  {
    gameSlug: "celeste",
    note: "No official cheat codes. Assist Mode is a built-in accessibility menu that can slow the game, add dashes, or make Madeline invincible without blocking the story. Debug Mode requires file modification and is outside this hub's scope.",
  },
  {
    gameSlug: "slay-the-spire",
    note: "No built-in cheat console. Console commands require ModTheSpire and BaseMod, which are unofficial mods, so this hub does not list them. Use custom runs and ascension levels if you want to change the experience.",
  },
  {
    gameSlug: "undertale",
    note: "No official cheat codes or built-in console. Debug tools require modifying game files and can affect save data, so this hub does not cover them. Use the ACT menu, MERCY, and the game's own difficulty curve instead.",
  },
  {
    gameSlug: "dead-cells",
    note: "No official cheat codes or built-in console. Assist Mode and Custom Mode are supported ways to adjust difficulty and rules. Debug tools require mods and are outside this hub's scope.",
  },
  {
    gameSlug: "cuphead",
    note: "No official cheat codes or built-in console. Simple Mode, local co-op, and practice are the supported ways to adjust the experience. External trainers and save editors are outside this hub's scope.",
  },
  {
    gameSlug: "outer-wilds",
    note: "No official cheat codes or built-in console. Progress is knowledge-based, and debug tools require unofficial modifications. Use the ship log and your own notes; external trainers and save editors are outside this hub's scope.",
  },
  {
    gameSlug: "deep-rock-galactic",
    note: "No official cheat codes or built-in console. Mods and trainers exist but can affect saves or multiplayer sessions, so this hub does not cover them. Use hazard levels, class upgrades, and team play to adjust difficulty.",
  },
  {
    gameSlug: "batman-arkham-knight",
    note: "No official cheat codes or built-in console. Mods and trainers exist but can affect saves or achievements, so this hub does not cover them. Use difficulty settings, AR challenges, and upgrades to adjust the experience.",
  },
  {
    gameSlug: "helldivers-2",
    note: "No official cheat codes or built-in console. Mods and trainers exist but can affect saves or multiplayer sessions and may conflict with anti-cheat, so this hub does not cover them. Use difficulty settings, ship modules, and squad play to adjust the experience.",
  },
  {
    gameSlug: "palworld",
    note: "No official cheat codes or built-in console. Custom difficulty settings and world options are the supported ways to adjust the experience. Mods, trainers, and save editors can affect saves or multiplayer sessions, so this hub does not cover them.",
  },
  {
    gameSlug: "lethal-company",
    note: "No official cheat codes or built-in console. Mods and trainers exist but can affect saves or multiplayer sessions, so this hub does not cover them. Use moon risk ratings, weather forecasts, and crew coordination to adjust the challenge.",
  },
  {
    gameSlug: "it-takes-two",
    note: "No official cheat codes or built-in console. Chapter select and accessibility settings are the supported ways to adjust the experience. Mods and trainers can affect saves or co-op sessions, so this hub does not cover them.",
  },
  {
    gameSlug: "dishonored-2",
    note: "No official cheat codes or built-in console. Custom difficulty options and accessibility settings are supported. Mods, trainers, and save editors can affect achievements or saves, so this hub does not cover them.",
  },
  {
    gameSlug: "titanfall-2",
    note: "No official cheat codes or built-in console. Campaign difficulty and multiplayer loadouts are the supported ways to adjust the experience. Mods and trainers can affect saves or online play, so this hub does not cover them.",
  },
];
