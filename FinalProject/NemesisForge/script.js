import { SITE_INFO } from "./modules/site-info.js";

const STORAGE_KEY = "nemesis-forge-data-v1";
const TOUR_STORAGE_KEY = "nemesis-forge-tour-complete";

const defaultCatalogs = {
  names: [
    "Veyra | F", "Mordren | M", "Seraphine | F", "Krail | M", "Ilyra | F", "Orsik | M", "Tamsin | F", "Vorren | M", "Astra | F", "Malvek | M",
    "Nemea | F", "Cassian | M", "Rook | M", "Ysra | F", "Dain | M", "Elowen | F", "Vael | M", "Orric | M", "Sable | F", "Thorne | M",
    "Aldren | M", "Brynna | F", "Caldris | M", "Dahlia | F", "Edran | M", "Fiora | F", "Garruk | M", "Hestia | F", "Iskander | M", "Jora | F",
    "Kael | M", "Liora | F", "Merek | M", "Nyx | F", "Oswin | M", "Phaedra | F", "Quillan | M", "Rhea | F", "Sorin | M", "Talindra | F",
    "Ulric | M", "Vesper | F", "Wren | F", "Xeran | M", "Ysolde | F", "Zarek | M", "Bastion | M", "Cerys | F", "Draven | M", "Esmira | F",
    "Fen | M", "Galia | F", "Harrow | M", "Irielle | F", "Jareth | M", "Kestrel | F", "Lucan | M", "Mirelle | F", "Nox | M", "Ophelia | F"
  ],
  titles: [
    "The Pale | Item | Bone-white armor that amplifies commands and battle hymns",
    "Ashhand | Ability | Can shape flame by tracing sigils in ash",
    "Voss | Strength | Reads courtly intent before a rival finishes speaking",
    "Of the Hollow | Weakness | Must answer when called by its hidden true name",
    "Nightbloom | Item | A pressed flower that reveals nearby deceptions",
    "Blackwake | Ability | Can raise shadows from still water once per encounter",
    "Vale | Strength | Knows hidden paths and receives warnings from old boundaries",
    "The Last | Weakness | Refuses to abandon the final survivor of any group",
    "Dusk | Ability | Steps briefly between shadows when reduced to half health",
    "Ironroot | Item | An ironwood relic that hardens skin like bark",
    "Crow | Ability | Sends a spectral crow to spy, distract, or deliver a threat",
    "Vex | Strength | Turns an enemy's failed promise into leverage",
    "Silverbone | Item | Bones reforged in silver resist corruption and critical harm",
    "The Unmoored | Weakness | Loses physical stability near open portals",
    "Of Nine Bells | Ability | Rings spectral bells to signal allies across miles",
    "Graves | Item | Carries grave-soil that calls one fallen defender into service",
    "Thorn | Ability | Wounds an attacker with spectral thorns after a close escape",
    "Ember-Eye | Strength | Sees heat, lies, and lingering magic in darkness",
    "Ren | Weakness | Cannot ignore a direct challenge to personal courage",
    "Marrow | Item | A marrow blade that stores the last wound it inflicts",
    "The Lantern-Bearer | Item | Carries a lantern whose flame reveals invisible paths and hunters",
    "Stormglass | Item | A storm-filled prism can redirect lightning once each encounter",
    "The Gilded Tongue | Strength | Can turn almost any negotiation toward profit or favor",
    "Wyrmbound | Ability | Summons a scaled echo to defend against one mortal blow",
    "Of the Deep Roads | Strength | Navigates forgotten tunnels as if guided by memory",
    "The Uncrowned | Weakness | Cannot resist seizing visible symbols of royal authority",
    "Moth-Saint | Item | A cloak of moonmoths obscures its wearer's alignment and aura",
    "Rimeheart | Ability | Slows nearby foes when bloodied by freezing their resolve",
    "The Grinning | Item | A porcelain mask forces nearby lies to sound subtly wrong",
    "Starfallen | Strength | Predicts celestial events and exploits magical conjunctions",
    "Briar | Ability | Entangles terrain with grasping spectral thorns",
    "The Twice-Hanged | Item | A frayed noose grants one return from death, but never unchanged",
    "Runebreaker | Ability | Can silence one magical glyph, ward, or binding with a strike",
    "The Merciful | Weakness | Always spares a surrendering foe, even at strategic cost",
    "Fogborn | Ability | Creates a silent bank of mist that mimics voices",
    "The Red Ledger | Item | Records debts that become magically binding when signed in blood",
    "Oathless | Strength | Is immune to commands meant to compel sworn loyalty",
    "The Hollow Crown | Weakness | Becomes desperate when asked to prove worthiness to rule",
    "Godsunder | Ability | Interrupts one divine channel, blessing, or smite each battle",
    "The Many-Faced | Item | Uses a silver mirror to borrow a familiar stranger's appearance",
    "Ashwing | Ability | Leaves a burning afterimage that intercepts ranged attacks",
    "The Kindly | Strength | Earns trust quickly through precise acts of remembered kindness",
    "Doomsayer | Weakness | Mistakes coincidence for prophecy when plans begin to fail",
    "Of Blackwater | Item | Keeps a vial of abyssal water that extinguishes magical flame",
    "Sunscorned | Weakness | Loses focus in consecrated or direct sunlight",
    "The Quiet Knife | Ability | Can make one attack without breaking concealment",
    "Gatekeeper | Item | Carries a key that opens one locked passage chosen at dawn",
    "The Copper Wolf | Strength | Inspires pack tactics and fearless pursuit in nearby allies",
    "Dream-Eater | Ability | Draws secrets from sleeping creatures and leaves vivid nightmares",
    "The Broken Saint | Weakness | Divine relics inflame old guilt and provoke hesitation",
    "Velvet Claw | Item | A concealed weapon transforms between jewelry, blade, and garrote",
    "The Far-Seer | Strength | Notices distant threats before ordinary scouts can perceive them",
    "Gravewind | Ability | Commands dust and bone fragments into a choking defensive gale",
    "The Blue Hour | Weakness | Suffers doubt and lost memories between sunset and darkness",
    "Chainbound | Item | A living chain can restrain one fleeing target per encounter",
    "The Foxfire | Strength | Leads pursuers into prepared terrain with uncanny precision",
    "Bloodmoon | Ability | Gains frightening speed when an enemy is wounded nearby",
    "The Exiled | Weakness | Cannot safely enter the land, temple, or court that banished them",
    "Whispersteel | Item | A blade only its wielder can hear when hidden danger approaches"
  ],
  roles: [
    "Lieutenant", "Spymaster", "Warlock", "Captain", "Inquisitor", "Emissary", "Executioner", "Quartermaster", "Cult Hierophant", "Siege Master", "Beast Handler", "Blood Mage", "Scout Commander", "Oathbreaker", "Royal Pretender",
    "Arcane Cartographer", "Assassin", "Bandit Baron", "Bounty Hunter", "Chamberlain", "Chronomancer", "Court Alchemist", "Crime Patron", "Crypt Keeper", "Demonologist", "Dragon Envoy", "Druidic Saboteur", "Dungeon Warden", "False Prophet",
    "Fence", "Fey Broker", "Field Marshal", "Guild Enforcer", "Healer-Turned-Brewer", "Hexblade Champion", "Hunter of Relics", "Imperial Taxor", "Information Broker", "Jailer", "Knight-Errant", "Master Duellist", "Monster Breeder", "Necromancer",
    "Oracle", "Pirate Admiral", "Planar Smuggler", "Poisoner", "Priest of a Dead God", "Propaganda Master", "Relic Smith", "Revolutionary Firebrand", "Rune Scribe", "Shadow Monk", "Siege Artificer", "Slaver Breaker", "Soul Collector", "Temple Guardian",
    "Tomb Raider", "Undead Consort", "Warlock Patron's Voice", "Wilderness Warden", "Warlord", "Witch Hunter", "Monster Diplomat", "Arcane Prosecutor", "Living Curse", "Arena Champion", "Cult Recruiter", "Royal Physician"
  ],
  strengths: [
    "Tactical patience", "A flawless memory", "Commanding presence", "Unwavering loyalty", "Masterful deception", "Forbidden arcane knowledge", "Knowledge of the terrain", "Frightening endurance", "A gift for improvisation", "Precise marksmanship", "Political connections", "The trust of common soldiers", "Masterwork armor", "Remarkable empathy", "Ruthless efficiency", "The ability to read motives",
    "An army of paid informants", "Perfect ceremonial timing", "Resistance to charm and coercion", "Ancient knowledge of lost dynasties", "A network of hidden safe houses", "Control over a summoned servant", "Unsettling calm under threat", "Natural fluency in monster behavior", "A talent for turning enemies against one another", "Exceptional mounted combat",
    "Expertise with poisons and antidotes", "Can improvise weapons from almost anything", "Deep understanding of planar law", "A voice soldiers instinctively obey", "A reputation that opens guarded doors", "Can survive without sleep for long stretches", "Masterful counterfeiting", "Unerring sense for underground direction", "Knows how every major ritual can fail",
    "Rapid mastery of unfamiliar magic items", "A carefully cultivated heroic image", "Precise knowledge of local law", "Powerful ancestral allies", "Can vanish inside crowds", "A gift for treating mortal wounds", "Immense personal wealth", "Control of an elite animal companion", "Frightening battlefield intuition", "Never forgets a favor or insult",
    "The ability to bargain with spirits", "Disciplined control of fear", "Contacts among smugglers and sailors", "A silver tongue for public speeches", "Defensive wards woven into clothing", "Knowledge of a rival's hidden weakness", "An unbreakable code that earns respect", "Can predict enemy retreat routes", "Mastery of siege geometry", "A seemingly inexhaustible reserve of luck"
  ],
  weaknesses: [
    "Paralyzing pride", "A visible tell when lying", "Distrust of magic", "An old battlefield injury", "Compulsive need for control", "Addicted to prophecy", "Mercy toward children", "Poor judgment under pressure", "A shameful family tie", "Dependence on an artifact", "An easily wounded ego", "Cannot refuse a worthy challenge", "Fear of deep water", "Haunted by a failed rescue", "Overconfident in close combat",
    "A magical contract with contradictory orders", "Becomes reckless when mocked", "Cannot maintain a disguise for long", "Vulnerable to true names spoken aloud", "Must complete rituals at fixed hours", "Gambling debts control many decisions", "Distrusts every former ally", "An illness progresses whenever magic is used", "Cannot tolerate open surrender", "Always protects a particular sacred object",
    "Believes flattery too easily", "Relies on a single powerful lieutenant", "Has never fought without prepared terrain", "A public vow prevents retreat", "Panic near flames after a childhood fire", "Cannot swim", "Jealous of rivals receiving praise", "Underestimates ordinary laborers", "Religious signs disrupt concentration", "A familiar carries a dangerous independent will",
    "Severe motion sickness at sea or in portals", "Cannot distinguish dream from memory", "Refuses to damage certain ancestral monuments", "A cursed limb moves against its will", "Must consume rare alchemical substances", "Loses magical power at low tide", "An accomplice knows every secret plan", "Exposed when separated from a bonded mount", "Poor eyesight in bright daylight", "Breaks easily under sustained silence",
    "Cannot resist investigating a mystery", "Protects a reputation at the cost of victory", "A lie detector spell reveals a critical secret", "Feels physical pain when followers disobey", "Takes betrayal as a personal challenge", "Cannot cross running water under certain rites", "A severe allergy to common material or spell", "Becomes immobile during an eclipse", "Has no ability to recognize faces", "Will not strike a visibly unarmed foe"
  ],
  fears: [
    "Being forgotten", "Losing control", "A former mentor's return", "Outliving every ally", "Returning to their homeland", "Being exposed as a fraud", "The sound of temple bells", "Their own reflection", "An old prophecy coming true", "Becoming the monster they hunt", "The wrath of their patron", "Silence after battle",
    "A specific player character's destiny", "The dead asking for the debts owed", "Losing access to magic", "Being forced to face their descendants", "Dreaming while under open sky", "The sea becoming completely still", "A sealed door beneath their childhood home", "Public humiliation by a trusted follower", "A repeating number from an old omen", "Hearing their true name in another voice",
    "Being replaced by a perfect double", "The god they serve answering honestly", "A former prisoner learning their weakness", "A child inheriting their curse", "Cities with no birds", "The exact sound of their own death", "Breaking a promise made before a witness", "All mirrors showing the same impossible scene", "Their mount or familiar turning hostile", "A rival controlling the historical record",
    "A new moon during a ritual", "An empty throne", "Being cured of a condition they depend on", "The awakening of a buried titan", "Returning to mortality", "Anyone touching their spellbook", "Being recognized by an old survivor", "A holy symbol made from black glass", "The faction succeeding without them", "A prophecy already being fulfilled"
  ],
  goals: [
    "Restore the fallen city", "Overthrow the false king", "Reunite a scattered family", "Erase their name from prophecy", "Open the gate beneath the mountain", "Earn the commander's approval", "Become immortal", "Destroy the artifact that ruined them", "Protect the last of their people", "Prove a rival was wrong", "Build a nation beyond the law", "Return a stolen relic",
    "Close every gate to a hostile plane", "Replace a guild's council with loyal delegates", "Recreate a ruined magical academy", "Turn a feared monster into a symbol of peace", "Find a cure for a bloodline curse", "Buy the freedom of an entire village", "Win a trial before the gods themselves", "Forge a weapon that can kill an immortal", "Control trade along one vital road", "Recover the body of a lost sovereign",
    "Prove that an outlawed faith is true", "Resurrect a companion exactly as they were", "Collapse the border between dream and waking", "Raise a child to inherit the faction safely", "Expose the royal family's borrowed magic", "Bind a destructive elemental to public service", "Make a deadly wilderness permanently habitable", "Secure sanctuary for monsters seeking peace", "Erase one catastrophic day from history", "Become the trusted chronicler of a new age",
    "Collect the scattered pieces of a divine machine", "Break a centuries-old infernal bargain", "Defeat a rival without killing them", "Install a benevolent impostor on the throne", "Turn a pirate fleet into a legitimate navy", "Trap a rival god inside a mortal body", "End a hereditary war through one impossible marriage", "Earn a seat in a planar court", "Translate a language no living creature remembers", "Protect an artifact by making it impossible to find",
    "Build a fortress that can survive the apocalypse", "Force the city to remember an erased district", "Recruit the heroes instead of destroying them", "Make every oath magically enforceable", "Discover why undead are refusing to obey", "Give a sentient monster a legal identity", "Bring rain to a nation for a terrible price", "Unite feuding cults against a greater threat"
  ],
  origins: [
    "Ash-born human", "Exiled tiefling", "Drowned-realm half-elf", "Orcish oath clan", "Undercity dwarf", "Moon-touched elf", "Revenant knight", "Changeling agent", "Desert nomad", "Goblin courtier", "Celestial outcast", "Ironlands mercenary",
    "Aarakocra sky-pirate", "Abyssal-blooded sorcerer", "Ancient mummy courtier", "Aquatic elf privateer", "Bugbear shield-sage", "Cloud-giant exile", "Crowned goblin", "Deep gnome artificer", "Dhampir physician", "Dragonborn clanless wanderer", "Drow reformer", "Duergar conspiracy heir",
    "Elemental-bonded human", "Fallen aasimar knight", "Feywild changeling", "Firbolg plague herbalist", "Forest goliath guardian", "Genasi born during an eclipse", "Githyanki deserter", "Gnome clockwork theologian", "Hobgoblin legion veteran", "Kalashtar dream fugitive", "Kenku mimic scholar", "Kobold royal engineer",
    "Lizardfolk diplomat", "Living construct with adopted memories", "Minotaur maze architect", "Mountain orc envoy", "Oathbound revenant", "Satyr court entertainer", "Sea elf navigator", "Shadar-kai grave guide", "Skeleton who remembers a previous life", "Tabaxi caravan chronicler", "Tortle wandering magistrate", "Triton abyssal survivor",
    "Undercity halfling broker", "Vampire spawn seeking redemption", "Warforged battlefield medic", "Weretouched tracker", "Yuan-ti dissident", "Young dragon in humanoid form", "Ghoul from a royal crypt", "Blighted treant speaker", "Spell-scarred commoner", "Sentient spell given human shape", "Planar refugee", "Mutant from a fallen star",
    "Secret changeling impersonator", "Werewolf hiding among the faction", "Secret mind flayer wearing a stolen face", "Slaad agent concealed in humanoid form", "Construct passing for a living soldier", "Doppelganger planted as a loyal retainer", "Hag bound to an innocent mortal guise", "Vampire concealed behind a daylight identity", "Rakshasa operating through a human proxy", "Animated armor with a borrowed personality", "Telepathic aberration nested in a mortal body", "Clockwork infiltrator with self-repairing plating"
  ],
  relationships: [
    "Owes their rank to an officer they privately despise", "Secretly protects a defector hiding among the ranks", "Shares a childhood bond with the party's patron", "Believes their sibling betrayed the organization", "Maintains a coded correspondence with a rival faction", "Treats one recruit as the child they lost", "Is under a debt of blood to the faction leader", "Pretends to hate a former lover", "Uses a captive as an unwilling oracle", "Competes bitterly with another commander",
    "Served beside a legendary enemy in an earlier war", "Shares a soul mark with a complete stranger", "Was raised by the monster they now hunt", "Keeps a mentor alive through forbidden magic", "Owes a god a favor it has not yet called in", "Has a secret child within an opposing court", "Is blackmailing a superior while protecting them", "Believes a party member is their reincarnated ally", "Is the legal guardian of a dangerous relic", "Recently discovered their rival is a sibling",
    "Commands the person who murdered their predecessor", "Was saved by an enemy and cannot explain why", "Maintains two incompatible identities within the same city", "Protects a former commander who has lost all status", "Follows a leader they know to be magically controlled", "Is adored by common soldiers and mistrusted by nobles", "Uses a hated rival as the only person who can test their plans", "Shares a dangerous telepathic bond with a prisoner", "Was promised in marriage to secure an ancient truce", "Carries messages for a lover on the opposite side",
    "Trained a recruit who now leads a rival faction", "Has a familiar secretly loyal to someone else", "Is bound to defend the descendant of their executioner", "Pretends a dead ally is still issuing orders", "Uses an ancestor's spirit as an unwilling adviser", "Is the sole witness to a colleague's crime", "Created a heroic legend for someone who did not deserve it", "Relies on an assassin who once targeted their family", "Believes a trusted friend has been replaced by a double", "Keeps one relationship hidden from both sides of the war",
    "Is married to a person residing in a rival faction", "Shares command with a rival through an unresolved duel", "Can only trust an NPC who cannot remember them", "Was forgiven by a victim and cannot accept it", "Adopted the customs of an enemy culture after captivity", "Receives anonymous aid from a former defeat", "Is protecting an informant whose identity even they do not know", "Must obey a member of a lower rank because of a curse", "Has an apprentice who is destined to overthrow them", "Publicly despises a person they privately love"
  ],
  notes: [
    "Carries a coin from every defeated opponent", "Cannot enter consecrated ground without preparation", "Keeps campaign plans hidden in music notation", "Speaks kindly of heroes they intend to recruit", "Will retreat to save a trusted lieutenant", "Has considered defecting but fears the cost", "Possesses a partial map to the faction's true stronghold", "Knows one secret entrance into the capital", "Never removes a black velvet glove", "Believes a player character is destined for the same cause",
    "Has memorized the exact patrol route of every nearby castle", "Leaves tiny wax seals that reveal which promises they honor", "Uses a familiar phrase from a prophecy without knowing its source", "Keeps a list of people who deserve a peaceful death", "Carries harmless-looking bait for a much larger monster", "Owns a key made from a fallen star, but not its lock", "Can only cast certain magic while reciting a rival's name", "Never eats food prepared by their own faction", "Has already planned three different betrayals of the leader", "Is secretly paying restitution to families harmed by the faction",
    "Hears the last sentence spoken by anyone who dies nearby", "Keeps a complete duplicate of the faction's records elsewhere", "Was told to kill the party but not given the real reason", "Does not cast a shadow when making an important lie", "Carries letters written years in the future", "Wears a disguise even around close allies", "Has a map that updates when an important NPC dies", "Can identify a magical school by its smell", "Always offers defeated foes one last strange courtesy", "The faction's symbol once belonged to an unrelated hero",
    "Possesses a minor sentient weapon that dislikes combat", "Records every dream because one always comes true", "Has been dead for several minutes and cannot remember it", "Keeps a monster egg in cold storage", "Has planted false evidence against themselves as insurance", "Can cross a ward that should keep everyone else out", "Uses an old children's game to pass coded instructions", "Carries a royal pardon signed with an impossible date", "Keeps trophies from contracts they refused to complete", "Plans to disappear after fulfilling one unnamed vow",
    "Has seen the faction's eventual ruin in a vision", "Does not bleed normally under moonlight", "Knows which legendary relic in the treasury is fake", "Pays for information using memories stored in crystal", "Is accompanied by a bodyguard no one else can see", "Changes handwriting after each major moral choice", "Keeps a list of names that vanish when touched", "Owns the only reliable map of a shifting dungeon", "Believes the campaign's villain is protecting them from something worse", "Secretly maintains an exit route for every loyal follower",
    "Has hidden the faction's treasury as a puzzle instead of in a vault", "Hears battle hymns from a war that has not happened yet", "Is building a replacement leader from memory and clay", "Will spare anyone who can answer a personal riddle", "Keeps their heart, voice, or shadow in a separate vessel", "Has convinced a town that the party are the true villains",
    "Is a changeling who has replaced a respected faction officer", "Transforms into a werewolf when reduced to half health", "Is secretly an illithid controlling nearby memories", "Is a hidden slaad implanting a darker second form", "Is a construct built to imitate grief, loyalty, and fear", "Keeps a second body prepared inside the faction's headquarters", "Can shed its mortal disguise to reveal a true monstrosity", "Its visible body is a decoy for a stronger creature hidden nearby", "Was assembled to awaken a mythic combat form after defeat"
  ]
};

const catalogLabels = {
  names: "Names & gender (Name | M/F)",
  titles: "Titles & defining features (Title | Type | Feature)",
  roles: "Roles",
  strengths: "Strengths",
  weaknesses: "Weaknesses",
  fears: "Fears",
  goals: "Goals",
  origins: "Species & origins",
  relationships: "Relationships",
  notes: "Secrets & notes"
};

const CATALOG_VERSION = 3;

const defaultHierarchyTiers = [
  "Leader",
  "Inner Circle",
  "Commanders",
  "Specialists",
  "Rank and File"
];

const factionThreatRanges = {
  Local: { min: 1, max: 5 },
  Regional: { min: 5, max: 12 },
  "Kingdom-wide": { min: 10, max: 20 },
  "World-ending": { min: 18, max: 30 }
};

const defaultSettings = {
  gameSystem: "5.5e",
  partyLevel: 5,
  partySize: 4,
  portraitQuality: 0.72,
  highContrast: false,
  reduceMotion: false
};

const defaultStatPresets = [
  {
    id: "preset-mastermind",
    name: "Mastermind",
    primary: "INT",
    armor: "arcane",
    speed: 30,
    armorBonus: 1,
    damageDie: 6,
    trait: "Tactical Escape. The first time this creature is surrounded, it can move up to half its speed without provoking opportunity attacks.",
    action: "Exploit Opening. One creature within 60 ft. makes a DC {dc} Wisdom save or is disarmed, distracted, or isolated until the end of its next turn."
  },
  {
    id: "preset-brute",
    name: "Brute",
    primary: "STR",
    armor: "heavy",
    speed: 30,
    armorBonus: 5,
    damageDie: 12,
    trait: "Relentless Force. This creature has advantage on checks and saves to resist being moved or knocked prone.",
    action: "Crushing Blow. The target makes a DC {dc} Strength save or is pushed 10 ft. and knocked prone."
  },
  {
    id: "preset-skirmisher",
    name: "Skirmisher",
    primary: "DEX",
    armor: "light",
    speed: 40,
    armorBonus: 2,
    damageDie: 8,
    trait: "Hit and Fade. After making a melee attack, this creature can move 10 ft. without provoking opportunity attacks.",
    action: "Mobile Strike. This creature can move up to its speed and make one attack. Creatures hit lose reactions until the start of its next turn."
  },
  {
    id: "preset-spellcaster",
    name: "Spellcaster",
    primary: "INT",
    armor: "arcane",
    speed: 30,
    armorBonus: 2,
    damageDie: 6,
    trait: "Ward of Intent. Once per round, this creature can add its proficiency bonus to a saving throw against magic.",
    action: "Command the Unseen. One target within 60 ft. makes a DC {dc} Wisdom save, taking 1d6 psychic damage per 2 CR (minimum 2d6) on a failure."
  },
  {
    id: "preset-commander",
    name: "Commander",
    primary: "CHA",
    armor: "medium",
    speed: 30,
    armorBonus: 3,
    damageDie: 8,
    trait: "Voice of Command. One ally within 30 ft. may reroll a failed attack or save once per round.",
    action: "Direct the Line. Up to three allies gain 10 ft. of movement and advantage on their next attack before this creature's next turn."
  }
];

const seedData = {
  worlds: [
    {
      id: "world-cinderlands",
      name: "The Cinderlands",
      description: "A scarred realm where burned cities, ambitious courts, and secret orders compete for control of the same fragile future.",
      campaign: {
        currentDay: 0,
        dateLabel: "Day 1",
        calendar: null,
        events: [],
        schemes: []
      }
    }
  ],
  organizations: [
    {
      id: "org-ashen",
      worldId: "world-cinderlands",
      name: "The Ashen Choir",
      description: "A disciplined cult-army that rose from a burned cathedral. Its commanders believe ruin is sacred and use old battle hymns to coordinate their forces.",
      threat: "Regional",
      hierarchyTiers: ["Leader", "Inner Circle", "Commanders", "Specialists", "Rank and File"],
      successionMode: "danger",
      successorId: "member-ilyra",
      consequences: []
    },
    {
      id: "org-gilded",
      worldId: "world-cinderlands",
      name: "The Gilded Veil",
      description: "Merchant princes, court spies, and oathbound assassins working to replace unstable monarchies with a rule of perfect order.",
      threat: "Kingdom-wide",
      hierarchyTiers: ["Leader", "Inner Circle", "Commanders", "Specialists", "Rank and File"],
      successionMode: "designated",
      successorId: "member-rook",
      consequences: []
    }
  ],
  members: [
    {
      id: "member-veyra", organizationId: "org-ashen", name: "Veyra the Pale", role: "Lieutenant", tier: "Leader", reportsTo: "", status: "Active", danger: "Severe", origin: "Ash-born human",
      strengths: "Tactical patience, commanding presence", weaknesses: "Pride, dependence on an artifact",
      fears: "Losing the loyalty of her soldiers", goals: "Restore the fallen city and crown the Choir's chosen prophet",
      relationships: "Secretly protects a defector hiding among the ranks. She once trained under Captain Orric.",
      notes: "Her bone-white armor is a relic that amplifies the Choir's battle hymns. She will surrender rather than risk her soldiers needlessly."
    },
    {
      id: "member-mordren", organizationId: "org-ashen", name: "Mordren Ashhand", role: "Siege Master", tier: "Commanders", reportsTo: "member-veyra", status: "Active", danger: "High", origin: "Undercity dwarf",
      strengths: "Knowledge of stone, precise engineering", weaknesses: "An old injury slows his right arm",
      fears: "The sound of a mine collapse", goals: "Build a weapon capable of breaching the capital's sealed gate",
      relationships: "Competes bitterly with Veyra, though he respects her judgment.",
      notes: "Carries folded maps for every major city wall in the region."
    },
    {
      id: "member-ilyra", organizationId: "org-ashen", name: "Ilyra Nightbloom", role: "Spymaster", tier: "Inner Circle", reportsTo: "member-veyra", status: "Missing", danger: "High", origin: "Moon-touched elf",
      strengths: "Masterful deception, flawless memory", weaknesses: "Cannot refuse a worthy secret",
      fears: "Being exposed as a former royal agent", goals: "Control every flow of information into the capital",
      relationships: "Corresponds with a masked patron in the Gilded Veil.",
      notes: "Leaves a pressed night-bloom flower at the sites of successful operations."
    },
    {
      id: "member-krail", organizationId: "org-ashen", name: "Krail of the Hollow", role: "Beast Handler", tier: "Specialists", reportsTo: "member-ilyra", status: "Defeated", danger: "Moderate", origin: "Goblin outcast",
      strengths: "Empathy for monsters, knowledge of tunnels", weaknesses: "Overconfident around controlled beasts",
      fears: "Dying where no one will find him", goals: "Release the chained wyrmlings beneath the cathedral",
      relationships: "Was loyal to Veyra and sheltered by her after desertion.",
      notes: "His journal is written in a cipher based on claw patterns."
    },
    {
      id: "member-seraphine", organizationId: "org-gilded", name: "Seraphine Voss", role: "Emissary", tier: "Leader", reportsTo: "", status: "Active", danger: "Legendary", origin: "Celestial outcast",
      strengths: "Political influence, supernatural composure", weaknesses: "A binding oath prevents direct lies",
      fears: "The Veil discovering her true identity", goals: "Unseat three royal families without open war",
      relationships: "Has an uneasy alliance with the party's royal patron.",
      notes: "Every promise she makes creates a faint golden thread visible only in moonlight."
    },
    {
      id: "member-rook", organizationId: "org-gilded", name: "Rook Silverbone", role: "Executioner", tier: "Inner Circle", reportsTo: "member-seraphine", status: "Active", danger: "Severe", origin: "Revenant knight",
      strengths: "Frightening endurance, weapon mastery", weaknesses: "Haunted by a failed rescue",
      fears: "The child he could not save", goals: "Eliminate those named in the silver ledger",
      relationships: "Secretly refuses contracts involving children.",
      notes: "The silver ledger contains one name that has been crossed out and rewritten many times."
    },
    {
      id: "member-astra", organizationId: "org-gilded", name: "Astra Dusk", role: "Quartermaster", tier: "Commanders", reportsTo: "member-seraphine", status: "Captured", danger: "Moderate", origin: "Desert nomad",
      strengths: "Contacts in every port, inventive logistics", weaknesses: "Mercy toward captured sailors",
      fears: "Returning to her homeland", goals: "Control the coastal grain trade",
      relationships: "Owes a blood debt to a pirate queen.",
      notes: "Knows where the Veil stores contracts meant to bribe the royal council."
    }
  ],
  catalogs: defaultCatalogs,
  settings: defaultSettings,
  statPresets: defaultStatPresets,
  selectedWorldId: "world-cinderlands",
  selectedOrganizationId: "org-ashen",
  selectedMemberId: "member-veyra"
};

let data = loadData();
let toastTimer;
let pendingPortrait = "";
let pendingStatBlockUpload = null;
let draggedMemberId = null;
const undoStack = [];
const redoStack = [];
const HISTORY_LIMIT = 20;
let applyingHistory = false;
let dialogReturnFocus = null;
let lastSavedSnapshot = JSON.stringify(data);
document.title = `${SITE_INFO.name} | The Living Army`;

const elements = {
  worldSelect: document.querySelector("#world-select"),
  worldDescription: document.querySelector("#world-description"),
  worldDialog: document.querySelector("#world-dialog"),
  worldForm: document.querySelector("#world-form"),
  organizationSelect: document.querySelector("#organization-select"),
  organizationDescription: document.querySelector("#organization-description"),
  organizationThreat: document.querySelector("#organization-threat"),
  memberDetail: document.querySelector("#member-detail"),
  roster: document.querySelector("#roster"),
  emptyState: document.querySelector("#empty-state"),
  resultsCount: document.querySelector("#results-count"),
  search: document.querySelector("#search"),
  roleFilter: document.querySelector("#role-filter"),
  statusFilter: document.querySelector("#status-filter"),
  memberDialog: document.querySelector("#member-dialog"),
  memberForm: document.querySelector("#member-form"),
  organizationDialog: document.querySelector("#organization-dialog"),
  organizationForm: document.querySelector("#organization-form"),
  catalogDialog: document.querySelector("#catalog-dialog"),
  catalogForm: document.querySelector("#catalog-form"),
  catalogCategory: document.querySelector("#catalog-category"),
  catalogValues: document.querySelector("#catalog-values")
};

const workspaceSections = {
  roster: {
    title: "Faction",
    tip: "Select roster cards to inspect NPCs without leaving the hierarchy view.",
    tools: [
      ["◆", "Faction overview", () => document.querySelector("#main-content").scrollIntoView({ block: "start" })],
      ["✦", "Generate member", () => generateMember()],
      ["◇", "Generate faction", () => document.querySelector("#generate-faction").click()],
      ["+", "Add member", () => openMemberDialog()],
      ["≣", "Hierarchy rows", () => openTierManager()],
      ["↳", "Chain of command", () => openChainManager()]
    ]
  },
  relationships: {
    title: "Relationships",
    tip: "Open the network map for a faction-wide view, or select an NPC first to edit their bonds.",
    tools: [
      ["⌘", "Network map", () => mountDialogInWorkspace("relationship-dialog", "relationships")],
      ["↔", "Selected member bonds", () => selectedMember() ? openRelationshipEditor(selectedMember().id) : showToast("Select a member first.")],
      ["◷", "Selected member timeline", () => selectedMember() ? openTimeline(selectedMember().id) : showToast("Select a member first.")],
      ["!", "Consequences", () => openConsequences()]
    ]
  },
  campaign: {
    title: "Campaign",
    tip: "Events and schemes use campaign days, while the calendar supplies the display date.",
    tools: [
      ["◷", "Campaign overview", () => mountDialogInWorkspace("campaign-dialog", "campaign")],
      ["▦", "Calendar maker", () => mountDialogInWorkspace("calendar-dialog", "campaign")],
      ["+", "Add world event", () => { mountDialogInWorkspace("campaign-dialog", "campaign"); showCampaignEventForm(); }],
      ["⚑", "Create scheme", () => { mountDialogInWorkspace("campaign-dialog", "campaign"); showSchemeForm(); }],
      ["→", "Advance time", () => openAdvanceDialog()]
    ]
  },
  encounters: {
    title: "Encounters",
    tip: "Build reusable scenes, evaluate the active roster, and export print-ready sheets.",
    tools: [
      ["⚔", "Encounter builder", () => mountDialogInWorkspace("encounter-dialog", "encounters")],
      ["▤", "Print encounter sheet", () => { mountDialogInWorkspace("encounter-dialog", "encounters"); printEncounterSheet(); }],
      ["♙", "Print player handout", () => { mountDialogInWorkspace("encounter-dialog", "encounters"); printEncounterHandout(); }]
    ]
  },
  library: {
    title: "Library",
    tip: "Generation lists and combat archetypes define the vocabulary and behavior of future NPCs.",
    tools: [
      ["≡", "Generation lists", () => mountDialogInWorkspace("catalog-dialog", "library")],
      ["⌁", "Stat block presets", () => mountDialogInWorkspace("preset-dialog", "library")],
      ["?", "How it works", () => document.querySelector("#help-dialog").showModal()]
    ]
  },
  settings: {
    title: "Settings",
    tip: "Back up faction data regularly. Portraits, calendar definitions, and uploaded stat blocks are stored locally.",
    tools: [
      ["⚙", "Application settings", () => mountDialogInWorkspace("settings-dialog", "settings")],
      ["↓", "Export backup", () => exportData()],
      ["↺", "Restore sample data", () => document.querySelector("#reset-data").click()]
    ]
  }
};

function selectWorkspace(workspace) {
  const section = workspaceSections[workspace];
  if (!section) return;
  document.querySelectorAll("[data-workspace]").forEach(button => {
    const active = button.dataset.workspace === workspace;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  document.querySelector("#workspace-title").textContent = section.title;
  document.querySelector("#workspace-tip-text").textContent = section.tip;
  document.querySelector("#workspace-tools").innerHTML = section.tools.map(([icon, label], index) =>
    `<button class="workspace-tool" type="button" data-workspace-action="${index}" title="${label}" aria-label="${label}"><span aria-hidden="true">${icon}</span>${label}</button>`
  ).join("");
  document.querySelectorAll("[data-workspace-action]").forEach(button => {
    button.addEventListener("click", () => section.tools[Number(button.dataset.workspaceAction)][2]());
  });
}

function setSidebarCollapsed(collapsed) {
  const shell = document.querySelector(".app-shell");
  const button = document.querySelector("#workspace-collapse");
  shell.classList.toggle("sidebar-collapsed", collapsed);
  button.setAttribute("aria-expanded", String(!collapsed));
  button.setAttribute("aria-label", collapsed ? "Expand workspace menu" : "Collapse workspace menu");
  button.title = collapsed ? "Expand workspace menu" : "Collapse workspace menu";
  try {
    localStorage.setItem("nemesis-forge-sidebar-collapsed", collapsed ? "1" : "0");
  } catch (error) {
    console.warn("Could not remember sidebar preference:", error);
  }
}

function openWorkspacePrimary(workspace) {
  const faction = document.querySelector("#faction-workspace");
  const domain = document.querySelector("#domain-workspace");
  if (workspace === "roster") {
    unmountWorkspaceDialog();
    faction.hidden = false;
    domain.hidden = true;
    return;
  }
  faction.hidden = true;
  domain.hidden = false;
  const primaryDialogs = {
    relationships: "relationship-dialog",
    campaign: "campaign-dialog",
    encounters: "encounter-dialog",
    library: "catalog-dialog",
    settings: "settings-dialog"
  };
  const dialogId = primaryDialogs[workspace];
  if (dialogId) mountDialogInWorkspace(dialogId, workspace);
}

let mountedWorkspaceDialog = null;
let tourIndex = 0;
let tourPreviousFocus = null;
const tourSteps = [
  {
    title: "Welcome to Nemesis Forge",
    copy: "This quick tour walks through worlds, factions, adversaries, shared campaign time, and the tools that connect them. You can leave at any time and restart from the guide page.",
    selector: null,
    prepare: () => {
      selectWorkspace("roster");
      openWorkspacePrimary("roster");
    }
  },
  {
    title: "Choose or create a world",
    copy: "Worlds are the highest level of organization. Factions, relationships, events, and campaign time stay inside the selected world.",
    selector: ".world-heading",
    prepare: () => {
      selectWorkspace("roster");
      openWorkspacePrimary("roster");
    }
  },
  {
    title: "Manage factions inside the world",
    copy: "Switch factions here or create another one for the current world. Each faction keeps its own hierarchy, succession rules, roster, and consequences.",
    selector: ".faction-heading",
    prepare: () => {
      selectWorkspace("roster");
      openWorkspacePrimary("roster");
    }
  },
  {
    title: "Forge the cast",
    copy: "Generate a single adversary, generate a complete faction, or add members manually. The selected faction controls where new characters are saved.",
    selector: ".hero-actions"
  },
  {
    title: "Shape the faction hierarchy",
    copy: "Roster cards are arranged by rank. Drag a card onto a row to change rank, or onto another card to assign a superior. Select a card to inspect its full record.",
    selector: ".roster-section"
  },
  {
    title: "Connect factions in the same world",
    copy: "The Relations workspace shows every faction in the current world and allows relationships across faction lines. Characters in other worlds never appear here.",
    selector: '[data-workspace="relationships"]'
  },
  {
    title: "Share one campaign clock",
    copy: "Campaign time, calendars, events, and scheme deadlines belong to the world. Advancing the clock affects every faction in that world at once.",
    selector: '[data-workspace="campaign"]'
  },
  {
    title: "Build mixed-faction encounters",
    copy: "The encounter builder can combine characters from any faction in the selected world, assess their combined threat, and prepare printable sheets or handouts.",
    selector: '[data-workspace="encounters"]'
  },
  {
    title: "Back up and customize",
    copy: "Use Settings to customize the application and export a JSON backup. Your campaign data stays in this browser, so keep a backup before changing devices or clearing storage.",
    selector: '[data-workspace="settings"]'
  }
];

function unmountWorkspaceDialog() {
  if (!mountedWorkspaceDialog) return;
  const { dialog, placeholder } = mountedWorkspaceDialog;
  dialog.classList.remove("inline-workspace");
  dialog.removeAttribute("open");
  placeholder.replaceWith(dialog);
  mountedWorkspaceDialog = null;
}

function mountDialogInWorkspace(dialogId, workspace) {
  unmountWorkspaceDialog();
  const domain = document.querySelector("#domain-workspace");
  const dialog = document.querySelector(`#${dialogId}`);
  if (!dialog) return;
  const placeholder = document.createComment(`workspace:${dialogId}`);
  dialog.before(placeholder);
  dialog.classList.add("inline-workspace");
  domain.replaceChildren(dialog);
  dialog.setAttribute("open", "");
  domain.dataset.workspace = workspace;

  if (dialogId === "relationship-dialog") renderRelationshipMap();
  if (dialogId === "campaign-dialog") {
    document.querySelector("#campaign-title").textContent = currentWorld()?.name ?? "World campaign clock";
    document.querySelector("#campaign-event-form").hidden = true;
    document.querySelector("#scheme-form").hidden = true;
    document.querySelector("#campaign-event-members").innerHTML = membersInWorld()
      .map(member => `<option value="${escapeHtml(member.id)}">${escapeHtml(memberOptionLabel(member))}</option>`).join("");
    document.querySelector("#scheme-owner").innerHTML = `<option value="">Unassigned</option>${membersInWorld()
      .map(member => `<option value="${escapeHtml(member.id)}">${escapeHtml(memberOptionLabel(member))}</option>`).join("")}`;
    renderCampaign();
  }
  if (dialogId === "encounter-dialog") {
    renderEncounterMemberOptions();
    renderSavedEncounters();
    resetEncounterForm();
  }
  if (dialogId === "catalog-dialog") {
    elements.catalogCategory.innerHTML = Object.entries(catalogLabels).map(([key, label]) => `<option value="${key}">${label}</option>`).join("");
    loadCatalogList();
  }
  if (dialogId === "settings-dialog") {
    document.querySelector("#game-system").value = data.settings.gameSystem;
    document.querySelector("#party-level").value = data.settings.partyLevel;
    document.querySelector("#party-size").value = data.settings.partySize;
    document.querySelector("#portrait-quality").value = String(data.settings.portraitQuality);
    document.querySelector("#high-contrast").checked = Boolean(data.settings.highContrast);
    document.querySelector("#reduce-motion").checked = Boolean(data.settings.reduceMotion);
  }
  if (dialogId === "preset-dialog") renderPresetList();
  if (dialogId === "calendar-dialog") {
    const calendar = campaign()?.calendar;
    if (calendar) {
      document.querySelector("#calendar-name").value = calendar.name;
      document.querySelector("#calendar-start-year").value = calendar.startYear;
      document.querySelector("#calendar-year-label").value = calendar.yearLabel;
      document.querySelector("#calendar-start-day").value = calendar.startDay;
      document.querySelector("#calendar-weekdays").value = calendar.weekdays.join("\n");
      document.querySelector("#calendar-months").value = calendar.months.map(month => `${month.name} | ${month.days}`).join("\n");
      populateCalendarStartMonth(calendar.startMonth);
    } else {
      document.querySelector("#calendar-form").reset();
      populateCalendarStartMonth(0);
    }
  }
  mountedWorkspaceDialog = { dialog, placeholder };
}

function cloneSeedData() {
  return normalizeData(JSON.parse(JSON.stringify(seedData)));
}

function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return cloneSeedData();
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed.organizations) || !Array.isArray(parsed.members)) throw new Error("Invalid saved data");
    return normalizeData(parsed);
  } catch (error) {
    console.error("Could not load Nemesis Forge data:", error);
    return cloneSeedData();
  }
}

function normalizeCatalogValues(key, sourceValues, defaults, sourceVersion = 0) {
  if (!Array.isArray(sourceValues) || !sourceValues.length) return [...defaults];
  const migrated = key === "names"
    ? sourceValues.map(value => {
        if (String(value).includes("|")) return value;
        const normalized = normalizeLegacyMember({ name: value });
        return `${normalized.name} | ${normalized.gender}`;
      })
    : [...sourceValues];
  if (Number(sourceVersion) >= CATALOG_VERSION) return migrated;
  const existing = new Set(migrated.map(value => String(value).toLowerCase()));
  defaults.forEach(value => {
    if (!existing.has(String(value).toLowerCase())) migrated.push(value);
  });
  return migrated;
}

function normalizeCalendar(calendar) {
  if (!calendar) return null;
  const months = Array.isArray(calendar.months)
    ? calendar.months.map(month => ({ name: String(month.name || "").trim(), days: Math.max(1, Math.floor(Number(month.days) || 30)) })).filter(month => month.name)
    : [];
  const weekdays = Array.isArray(calendar.weekdays)
    ? calendar.weekdays.map(day => String(day || "").trim()).filter(Boolean)
    : [];
  if (!months.length || !weekdays.length) return null;
  return {
    name: String(calendar.name || "Custom Calendar").trim(),
    startYear: Math.floor(Number(calendar.startYear) || 1),
    yearLabel: String(calendar.yearLabel || "Year").trim(),
    startMonth: Math.max(0, Math.min(months.length - 1, Math.floor(Number(calendar.startMonth) || 0))),
    startDay: Math.max(1, Math.min(months[Math.max(0, Math.min(months.length - 1, Math.floor(Number(calendar.startMonth) || 0)))].days, Math.floor(Number(calendar.startDay) || 1))),
    weekdays,
    months
  };
}

function normalizeCampaign(campaign = {}) {
  return {
    calendar: normalizeCalendar(campaign.calendar),
    currentDay: Math.max(0, Number(campaign.currentDay ?? (Number(campaign.daysElapsed) || 0)) || 0),
    dateLabel: campaign.dateLabel || "Day 1",
    events: Array.isArray(campaign.events)
      ? campaign.events.map(event => ({
          ...event,
          day: Math.max(0, Number(event.day ?? Math.max(0, Number(campaign.session) - 1 || 0)) || 0),
          dateLabel: event.dateLabel || `Day ${Number(event.session) || 1}`,
          memberIds: Array.isArray(event.memberIds) ? event.memberIds : []
        }))
      : [],
    schemes: Array.isArray(campaign.schemes)
      ? campaign.schemes.map(scheme => ({
          ...scheme,
          startDay: Math.max(0, Number(scheme.startDay ?? Math.max(0, Number(scheme.startSession ?? 1) - 1)) || 0),
          deadlineDay: Math.max(0, Number(scheme.deadlineDay ?? Math.max(0, Number(scheme.deadlineSession ?? 1) - 1)) || 0),
          deadlineTriggered: Boolean(scheme.deadlineTriggered)
        }))
      : []
  };
}

function mergeLegacyCampaigns(organizations, selectedOrganizationId = "") {
  const selectedCampaign = organizations.find(org => org.id === selectedOrganizationId)?.campaign
    ?? organizations.find(org => org.campaign)?.campaign
    ?? {};
  const merged = normalizeCampaign(selectedCampaign);
  organizations.forEach(organization => {
    if (!organization.campaign || organization.campaign === selectedCampaign) return;
    const legacy = normalizeCampaign(organization.campaign);
    merged.currentDay = Math.max(merged.currentDay, legacy.currentDay);
    legacy.events.forEach(event => {
      if (!merged.events.some(existing => existing.id === event.id)) merged.events.push(event);
    });
    legacy.schemes.forEach(scheme => {
      if (!merged.schemes.some(existing => existing.id === scheme.id)) merged.schemes.push(scheme);
    });
  });
  merged.dateLabel = merged.calendar ? merged.dateLabel : `Day ${merged.currentDay + 1}`;
  return merged;
}

function normalizeData(source) {
  const legacyTiers = {
    "member-veyra": "Leader",
    "member-ilyra": "Inner Circle",
    "member-rook": "Inner Circle",
    "member-seraphine": "Leader",
    "member-mordren": "Commanders",
    "member-astra": "Commanders",
    "member-krail": "Specialists"
  };
  const legacySuperiors = {
    "member-mordren": "member-veyra",
    "member-ilyra": "member-veyra",
    "member-krail": "member-ilyra",
    "member-rook": "member-seraphine",
    "member-astra": "member-seraphine"
  };
  const sourceOrganizations = Array.isArray(source.organizations) ? source.organizations : [];
  const sourceWorlds = Array.isArray(source.worlds)
    ? source.worlds.length
      ? source.worlds
      : sourceOrganizations.length
        ? [{
            id: "world-primary",
            name: "Primary World",
            description: "The world restored from an incomplete Nemesis Forge backup.",
            campaign: mergeLegacyCampaigns(sourceOrganizations, source.selectedOrganizationId)
          }]
        : []
    : [{
        id: "world-primary",
        name: "Primary World",
        description: "The factions migrated from your original Nemesis Forge campaign.",
        campaign: mergeLegacyCampaigns(sourceOrganizations, source.selectedOrganizationId)
      }];
  const migratedWorldId = sourceWorlds[0]?.id ?? null;
  const normalized = {
    ...source,
    catalogVersion: CATALOG_VERSION,
    worlds: sourceWorlds.map(world => ({
      ...world,
      id: world.id || uid("world"),
      name: String(world.name || "Unnamed World").trim(),
      description: String(world.description || "").trim(),
      campaign: normalizeCampaign(world.campaign)
    })),
    organizations: sourceOrganizations.map(organization => {
      const normalizedOrganization = { ...organization };
      delete normalizedOrganization.motto;
      delete normalizedOrganization.campaign;
      return {
        ...normalizedOrganization,
        worldId: sourceWorlds.some(world => world.id === organization.worldId) ? organization.worldId : migratedWorldId,
        hierarchyTiers: organization.hierarchyTiers?.length ? organization.hierarchyTiers : [...defaultHierarchyTiers]
      };
    }),
    members: source.members.map(member => {
      const legacyName = normalizeLegacyMember(member);
      return {
        ...member,
        ...legacyName,
        tier: member.tier || legacyTiers[member.id] || "Rank and File",
        reportsTo: member.reportsTo || legacySuperiors[member.id] || "",
        events: Array.isArray(member.events) ? member.events : [],
        portrait: typeof member.portrait === "string" ? member.portrait : "",
        level: Number(member.level) || null,
        links: Array.isArray(member.links) ? member.links : [],
        presetId: member.presetId || "preset-commander",
        statBlockMode: ["generated", "custom", "upload", "link"].includes(member.statBlockMode) ? member.statBlockMode : "generated",
        statBlockCustom: typeof member.statBlockCustom === "string" ? member.statBlockCustom : "",
        statBlockUrl: typeof member.statBlockUrl === "string" ? member.statBlockUrl : "",
        statBlockUpload: member.statBlockUpload?.data ? member.statBlockUpload : null,
        combatForm: ["standard", "transformation", "multistage"].includes(member.combatForm) ? member.combatForm : "standard"
      };
    }),
    catalogs: Object.fromEntries(
      Object.entries(defaultCatalogs).map(([key, defaults]) => [
        key,
        normalizeCatalogValues(key, source.catalogs?.[key], defaults, source.catalogVersion)
      ])
    ),
    settings: { ...defaultSettings, ...(source.settings ?? {}) },
    statPresets: Array.isArray(source.statPresets) && source.statPresets.length
      ? source.statPresets
      : JSON.parse(JSON.stringify(defaultStatPresets))
  };
  normalized.organizations = normalized.organizations.map(organization => ({
    ...organization,
    successionMode: organization.successionMode || (organization.id === "org-ashen" ? "danger" : organization.id === "org-gilded" ? "designated" : "none"),
    successorId: organization.successorId || (organization.id === "org-gilded" ? "member-rook" : ""),
    consequences: Array.isArray(organization.consequences) ? organization.consequences : [],
    encounters: Array.isArray(organization.encounters) ? organization.encounters.map(encounter => ({
      ...encounter,
      memberIds: Array.isArray(encounter.memberIds) ? encounter.memberIds : []
    })) : []
  }));
  const worldIds = new Set(normalized.worlds.map(world => world.id));
  normalized.selectedWorldId = worldIds.has(source.selectedWorldId)
    ? source.selectedWorldId
    : normalized.organizations.find(org => org.id === source.selectedOrganizationId)?.worldId
      ?? normalized.worlds[0]?.id
      ?? null;
  normalized.selectedOrganizationId = normalized.organizations.some(org =>
    org.id === source.selectedOrganizationId && org.worldId === normalized.selectedWorldId
  )
    ? source.selectedOrganizationId
    : normalized.organizations.find(org => org.worldId === normalized.selectedWorldId)?.id
      ?? null;
  normalized.selectedMemberId = normalized.members.some(member =>
    member.id === source.selectedMemberId && member.organizationId === normalized.selectedOrganizationId
  )
    ? source.selectedMemberId
    : normalized.members.find(member => member.organizationId === normalized.selectedOrganizationId)?.id
      ?? null;
  const organizationById = new Map(normalized.organizations.map(org => [org.id, org]));
  const memberById = new Map(normalized.members.map(member => [member.id, member]));
  normalized.members.forEach(member => {
    const worldId = organizationById.get(member.organizationId)?.worldId;
    member.links = (member.links ?? []).filter(link =>
      organizationById.get(memberById.get(link.targetId)?.organizationId)?.worldId === worldId
    );
    const superior = memberById.get(member.reportsTo);
    if (superior?.organizationId !== member.organizationId) member.reportsTo = "";
  });
  normalized.worlds.forEach(world => {
    const membersInThisWorld = new Set(normalized.members
      .filter(member => organizationById.get(member.organizationId)?.worldId === world.id)
      .map(member => member.id));
    world.campaign.events.forEach(event => {
      event.memberIds = (event.memberIds ?? []).filter(id => membersInThisWorld.has(id));
    });
    world.campaign.schemes.forEach(scheme => {
      if (!membersInThisWorld.has(scheme.ownerId)) scheme.ownerId = "";
    });
  });
  normalized.organizations.forEach(organization => {
    const membersInThisWorld = new Set(normalized.members
      .filter(member => organizationById.get(member.organizationId)?.worldId === organization.worldId)
      .map(member => member.id));
    organization.encounters.forEach(encounter => {
      encounter.memberIds = (encounter.memberIds ?? []).filter(id => membersInThisWorld.has(id));
    });
  });
  syncFactionChallengeRatings(normalized);
  return normalized;
}

function saveData(message) {
  try {
    const previous = lastSavedSnapshot || localStorage.getItem(STORAGE_KEY);
    const next = JSON.stringify(data);
    if (!applyingHistory && previous && previous !== next) {
      undoStack.push(previous);
      if (undoStack.length > HISTORY_LIMIT) undoStack.shift();
      redoStack.length = 0;
    }
    localStorage.setItem(STORAGE_KEY, next);
    lastSavedSnapshot = next;
    updateHistoryControls();
    if (message) showToast(message);
  } catch (error) {
    console.error("Could not save Nemesis Forge data:", error);
    showToast("Your changes could not be saved. Browser storage may be unavailable.");
  }
}

function updateHistoryControls() {
  document.querySelector("#undo-button").disabled = undoStack.length === 0;
  document.querySelector("#redo-button").disabled = redoStack.length === 0;
  document.querySelector("#undo-button").title = undoStack.length ? `Undo (${undoStack.length} available) — Ctrl+Z` : "Nothing to undo";
  document.querySelector("#redo-button").title = redoStack.length ? `Redo (${redoStack.length} available) — Ctrl+Y` : "Nothing to redo";
}

function restoreHistorySnapshot(serialized) {
  applyingHistory = true;
  data = normalizeData(JSON.parse(serialized));
  localStorage.setItem(STORAGE_KEY, serialized);
  lastSavedSnapshot = serialized;
  applyingHistory = false;
  applyDisplaySettings();
  render();
  updateHistoryControls();
}

function undoChange() {
  if (!undoStack.length) return;
  redoStack.push(JSON.stringify(data));
  const snapshot = undoStack.pop();
  restoreHistorySnapshot(snapshot);
  document.querySelector("#history-status").textContent = "Last change undone.";
  showToast("Last change undone.");
}

function redoChange() {
  if (!redoStack.length) return;
  undoStack.push(JSON.stringify(data));
  const snapshot = redoStack.pop();
  restoreHistorySnapshot(snapshot);
  document.querySelector("#history-status").textContent = "Last change restored.";
  showToast("Last change restored.");
}

function uid(prefix) {
  if (crypto.randomUUID) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function pickDistinct(list, count, preferred = "") {
  const cleanPreferred = String(preferred).trim();
  const options = [...new Set(list.map(value => String(value).trim()).filter(value => value && value !== cleanPreferred))];
  const selected = cleanPreferred ? [cleanPreferred] : [];
  while (options.length && selected.length < count) {
    const index = Math.floor(Math.random() * options.length);
    selected.push(options.splice(index, 1)[0]);
  }
  return selected;
}

function parseNameOption(value) {
  const [name = "", gender = "F"] = String(value).split("|").map(part => part.trim());
  return { name, gender: gender.toUpperCase() === "M" ? "M" : "F" };
}

function parseTitleOption(value) {
  const [title = "", featureType = "Ability", titleFeature = ""] = String(value).split("|").map(part => part.trim());
  return { title, titleFeatureType: featureType, titleFeature };
}

function normalizeLegacyMember(member) {
  if (member.title !== undefined && member.gender) {
    return {
      name: member.name,
      title: member.title,
      gender: member.gender,
      titleFeatureType: member.titleFeatureType || "Ability",
      titleFeature: member.titleFeature || ""
    };
  }
  const legacyTitleMap = {
    "Veyra the Pale": ["Veyra", "The Pale", "F"],
    "Mordren Ashhand": ["Mordren", "Ashhand", "M"],
    "Seraphine Voss": ["Seraphine", "Voss", "F"],
    "Krail of the Hollow": ["Krail", "Of the Hollow", "M"],
    "Ilyra Nightbloom": ["Ilyra", "Nightbloom", "F"],
    "Rook Silverbone": ["Rook", "Silverbone", "M"],
    "Astra Dusk": ["Astra", "Dusk", "F"]
  };
  const mapped = legacyTitleMap[member.name];
  const descriptorMatch = String(member.name || "").match(/^(.+?)\s+(the|of)\s+(.+)$/i);
  const nameParts = String(member.name || "").trim().split(/\s+/);
  const normalizedTitle = member.title ?? mapped?.[1] ?? (descriptorMatch ? `${descriptorMatch[2]} ${descriptorMatch[3]}` : nameParts.join(" "));
  const catalogTitle = defaultCatalogs.titles
    .map(parseTitleOption)
    .find(option => option.title.toLowerCase() === String(normalizedTitle).toLowerCase());
  return {
    name: mapped?.[0] || (descriptorMatch ? descriptorMatch[1] : nameParts.shift() || ""),
    title: normalizedTitle,
    gender: member.gender || mapped?.[2] || "M",
    titleFeatureType: member.titleFeatureType || catalogTitle?.titleFeatureType || "Ability",
    titleFeature: member.titleFeature || catalogTitle?.titleFeature || ""
  };
}

function memberDisplayName(member) {
  const title = String(member?.title || "").replace(/^The /, "the ").replace(/^Of /, "of ");
  return [member?.name, title].filter(Boolean).join(" ");
}

function titleFeatureFields(titleOption) {
  const type = String(titleOption.titleFeatureType || "Ability").toLowerCase();
  return {
    strengths: type === "strength" ? titleOption.titleFeature : "",
    weaknesses: type === "weakness" ? titleOption.titleFeature : "",
    notes: type === "item" || type === "ability" ? titleOption.titleFeature : ""
  };
}

function generatedIdentity(usedNames = new Set()) {
  let nameOption = parseNameOption(pick(catalogs().names));
  let titleOption = parseTitleOption(pick(catalogs().titles));
  let attempts = 0;
  while (usedNames.has(memberDisplayName({ ...nameOption, ...titleOption })) && attempts < 20) {
    nameOption = parseNameOption(pick(catalogs().names));
    titleOption = parseTitleOption(pick(catalogs().titles));
    attempts += 1;
  }
  const displayName = memberDisplayName({ ...nameOption, ...titleOption });
  if (usedNames.has(displayName)) titleOption.title = `${titleOption.title} ${usedNames.size + 1}`;
  usedNames.add(memberDisplayName({ ...nameOption, ...titleOption }));
  return { ...nameOption, ...titleOption };
}

function currentOrganization() {
  return data.organizations.find(organization =>
    organization.id === data.selectedOrganizationId && organization.worldId === data.selectedWorldId
  );
}

function currentWorld() {
  return data.worlds.find(world => world.id === data.selectedWorldId);
}

function organizationsInWorld() {
  return data.organizations.filter(organization => organization.worldId === data.selectedWorldId);
}

function membersInOrganization() {
  return data.members.filter(member => member.organizationId === data.selectedOrganizationId);
}

function membersInWorld() {
  const organizationIds = new Set(organizationsInWorld().map(organization => organization.id));
  return data.members.filter(member => organizationIds.has(member.organizationId));
}

function memberOptionLabel(member) {
  const organization = data.organizations.find(item => item.id === member.organizationId);
  return `${memberDisplayName(member)} · ${organization?.name ?? "Unknown faction"} · ${member.role}`;
}

function selectedMember() {
  return data.members.find(member => member.id === data.selectedMemberId && member.organizationId === data.selectedOrganizationId);
}

function hierarchyTiers() {
  return currentOrganization()?.hierarchyTiers ?? defaultHierarchyTiers;
}

function factionThreatRange(organization = currentOrganization()) {
  return factionThreatRanges[organization?.threat] ?? factionThreatRanges.Regional;
}

function challengeRatingForTier(organization, tier, memberId = "") {
  const tiers = organization?.hierarchyTiers?.length ? organization.hierarchyTiers : defaultHierarchyTiers;
  const tierIndex = Math.max(0, tiers.indexOf(tier));
  const lastTierIndex = tiers.length - 1;
  const { min, max } = factionThreatRange(organization);
  if (!lastTierIndex || tierIndex === 0) return max;
  if (tierIndex === lastTierIndex) return min;

  const step = (max - min) / lastTierIndex;
  const anchor = index => Math.round(max - index * step);
  const tierCr = anchor(tierIndex);
  const lowerBound = anchor(tierIndex + 1) + 1;
  const upperBound = anchor(tierIndex - 1) - 1;
  const identityHash = [...String(memberId)].reduce((total, character) => total + character.charCodeAt(0), 0);
  const variation = identityHash % 3 - 1;
  return Math.max(min, Math.min(upperBound, Math.max(lowerBound, tierCr + variation)));
}

function syncMemberChallengeRating(member, organization = currentOrganization()) {
  if (!member || !organization) return;
  member.level = challengeRatingForTier(organization, member.tier, member.id);
  member.danger = dangerForChallengeRating(member.level);
}

function dangerForChallengeRating(cr) {
  if (cr <= 3) return "Low";
  if (cr <= 6) return "Moderate";
  if (cr <= 10) return "High";
  if (cr <= 16) return "Severe";
  return "Legendary";
}

function syncFactionChallengeRatings(source = data) {
  const organizationsById = new Map(source.organizations.map(organization => [organization.id, organization]));
  source.members.forEach(member => {
    syncMemberChallengeRating(member, organizationsById.get(member.organizationId));
  });
}

function challengeRangeLabel(organization = currentOrganization()) {
  const { min, max } = factionThreatRange(organization);
  return `CR ${min}–${max}`;
}

function catalogs() {
  return data.catalogs;
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function statusClass(status) {
  return `status-${status.toLowerCase()}`;
}

function render() {
  ensureSelection();
  renderWorld();
  renderOrganization();
  renderFilters();
  renderRoster();
  renderSelectedMember();
  renderConsequenceCount();
  applyDisplaySettings();
}

function ensureSelection() {
  if (!data.worlds.some(world => world.id === data.selectedWorldId)) {
    data.selectedWorldId = data.worlds[0]?.id ?? null;
  }
  if (!data.organizations.some(org => org.id === data.selectedOrganizationId && org.worldId === data.selectedWorldId)) {
    data.selectedOrganizationId = organizationsInWorld()[0]?.id ?? null;
  }
  const organizationMembers = membersInOrganization();
  if (!organizationMembers.some(member => member.id === data.selectedMemberId)) {
    data.selectedMemberId = organizationMembers[0]?.id ?? null;
  }
}

function renderWorld() {
  elements.worldSelect.innerHTML = data.worlds
    .map(world => `<option value="${escapeHtml(world.id)}">${escapeHtml(world.name)}</option>`)
    .join("");
  elements.worldSelect.value = data.selectedWorldId ?? "";
  const world = currentWorld();
  elements.worldDescription.textContent = world?.description || "Create a world to organize factions, shared events, and time.";
  document.querySelector("#edit-world").disabled = !world;
  document.querySelector("#delete-world").disabled = !world;
  document.querySelector("#add-organization").disabled = !world;
}

function renderOrganization() {
  elements.organizationSelect.innerHTML = organizationsInWorld()
    .map(org => `<option value="${escapeHtml(org.id)}">${escapeHtml(org.name)}</option>`)
    .join("");
  elements.organizationSelect.value = data.selectedOrganizationId ?? "";

  const organization = currentOrganization();
  const disabled = !organization;
  elements.organizationDescription.textContent = organization?.description ?? "Create an organization to begin forging your army.";
  elements.organizationThreat.textContent = organization ? `${organization.threat} threat · ${challengeRangeLabel(organization)}` : "No faction selected";
  document.querySelector("#edit-organization").disabled = disabled;
  document.querySelector("#delete-organization").disabled = disabled;
  document.querySelector("#generate-member").disabled = disabled;
  document.querySelector("#add-member").disabled = disabled;
  document.querySelector("#generate-faction").disabled = !currentWorld();
}

function renderFilters() {
  const selectedRole = elements.roleFilter.value;
  const roles = [...new Set(membersInOrganization().map(member => member.role).filter(Boolean))].sort();
  elements.roleFilter.innerHTML = `<option value="">All roles</option>${roles.map(role => `<option value="${escapeHtml(role)}">${escapeHtml(role)}</option>`).join("")}`;
  if (roles.includes(selectedRole)) elements.roleFilter.value = selectedRole;

  document.querySelector("#role-options").innerHTML = [...new Set([...catalogs().roles, ...roles])]
    .sort()
    .map(role => `<option value="${escapeHtml(role)}"></option>`)
    .join("");
  document.querySelector("#name-options").innerHTML = catalogs().names
    .map(parseNameOption)
    .filter(option => option.name)
    .map(option => `<option value="${escapeHtml(option.name)}"></option>`)
    .join("");
  document.querySelector("#title-options").innerHTML = catalogs().titles
    .map(parseTitleOption)
    .filter(option => option.title)
    .map(option => `<option value="${escapeHtml(option.title)}">${escapeHtml(option.titleFeature)}</option>`)
    .join("");
}

function renderRoster() {
  if (!currentOrganization()) {
    elements.roster.innerHTML = "";
    elements.resultsCount.textContent = "0 members";
    elements.emptyState.hidden = false;
    elements.emptyState.querySelector("h3").textContent = currentWorld() ? "No faction in this world yet" : "Create a world to begin";
    elements.emptyState.querySelector("p").textContent = currentWorld()
      ? "Create the first faction for this world before adding adversaries."
      : "Worlds keep their factions, relationships, and campaign clocks separate.";
    return;
  }
  elements.emptyState.querySelector("h3").textContent = "No adversaries found";
  elements.emptyState.querySelector("p").textContent = "Try changing your filters or forge a new member.";
  const searchText = elements.search.value.trim().toLowerCase();
  const role = elements.roleFilter.value;
  const status = elements.statusFilter.value;
  const visibleMembers = membersInOrganization().filter(member => {
    const searchable = [member.name, member.title, memberDisplayName(member), member.gender, member.titleFeature, member.role, member.origin, member.strengths, member.weaknesses, member.fears, member.goals, member.notes].join(" ").toLowerCase();
    return (!searchText || searchable.includes(searchText))
      && (!role || member.role === role)
      && (!status || member.status === status);
  });

  const tiers = [...hierarchyTiers()];
  visibleMembers.forEach(member => {
    if (!tiers.includes(member.tier)) tiers.push(member.tier);
  });
  const byId = new Map(membersInOrganization().map(member => [member.id, member]));
  elements.roster.innerHTML = tiers.map((tier, tierIndex) => {
    const tierMembers = visibleMembers.filter(member => member.tier === tier);
    const tierLabelId = `tier-${tierIndex}`;
    return `
      <section class="hierarchy-tier" data-tier="${escapeHtml(tier)}" aria-labelledby="${tierLabelId}">
        <div class="tier-heading">
          <span class="tier-number">${String(tierIndex + 1).padStart(2, "0")}</span>
          <h3 id="${tierLabelId}">${escapeHtml(tier)}</h3>
          <span class="tier-drop-zone" data-tier-target="${escapeHtml(tier)}">Drop here to change rank</span>
          <button class="tier-menu-button" type="button" data-manage-tiers aria-label="Manage ${escapeHtml(tier)} row" title="Manage rows">•••</button>
        </div>
        <div class="tier-members">
          ${tierMembers.length ? tierMembers.map(member => `
    <button class="member-card ${member.id === data.selectedMemberId ? "selected" : ""} ${member.id === selectedMember()?.reportsTo ? "relation-up" : ""} ${member.reportsTo === data.selectedMemberId && member.id !== data.selectedMemberId ? "relation-down" : ""}" type="button" draggable="true" data-member-id="${escapeHtml(member.id)}" aria-pressed="${member.id === data.selectedMemberId}">
      <div class="member-card-header">
        <span class="status-badge ${statusClass(member.status)}">${escapeHtml(member.status)}</span>
        ${member.portrait
          ? `<img class="card-portrait" src="${member.portrait}" alt="">`
          : `<span class="card-monogram" aria-hidden="true">${escapeHtml(memberDisplayName(member).split(" ").filter(word => !/^(the|of)$/i.test(word)).map(word => word[0]).slice(0, 2).join(""))}</span>`}
      </div>
      <h3>${escapeHtml(memberDisplayName(member))}</h3>
      <p class="member-card-role">${escapeHtml(member.role)} · ${escapeHtml(member.danger)} · CR ${dangerToLevel(member)}</p>
      ${member.reportsTo && byId.has(member.reportsTo) ? `<p class="member-report">Reports to ${escapeHtml(memberDisplayName(byId.get(member.reportsTo)))}</p>` : ""}
      <p class="member-card-detail">${escapeHtml(member.strengths || "No strengths recorded")}</p>
      <span class="relationship-arrow">${member.id === selectedMember()?.reportsTo ? "↑ Superior" : "↓ Reports here"}</span>
    </button>
          `).join("") : `<div class="tier-empty">Drop a member here to place them in ${escapeHtml(tier)}</div>`}
        </div>
      </section>
    `;
  }).join("");

  elements.resultsCount.textContent = `${visibleMembers.length} ${visibleMembers.length === 1 ? "member" : "members"}`;
  elements.emptyState.hidden = visibleMembers.length > 0;
}

function renderSelectedMember() {
  const member = selectedMember();
  if (!member) {
    const hasFaction = Boolean(currentOrganization());
    const actionLabel = hasFaction ? "Add your first member" : currentWorld() ? "Create your first faction" : "Create your first world";
    elements.memberDetail.innerHTML = `
      <p class="eyebrow">Selected member</p>
      <h2>No member selected</h2>
      <p>${hasFaction
        ? "Generate an adversary or add a member to build out this faction's roster."
        : currentWorld()
          ? "Create a faction in this world, then generate or add its first member."
          : "Create a world before adding factions and their members."}</p>
      <button class="button button-gold" type="button" data-empty-add>${actionLabel}</button>
    `;
    return;
  }

  const superior = data.members.find(item => item.id === member.reportsTo);
  const fields = [
    ["Strengths", member.strengths],
    ["Weaknesses", member.weaknesses],
    ["Boss form", member.combatForm === "transformation" ? "Hidden transformation" : member.combatForm === "multistage" ? `${combatStagesFor(member).length}-stage boss fight` : "Standard encounter"],
    ["Fears", member.fears],
    ["Goals", member.goals],
    ["Relationships", member.relationships],
    ["Secrets & notes", member.notes]
  ];

  elements.memberDetail.innerHTML = `
    <div class="member-title-row">
      <div class="member-summary">
        ${member.portrait ? `<img class="member-portrait" src="${member.portrait}" alt="${escapeHtml(memberDisplayName(member))} portrait">` : ""}
        <div>
          <p class="eyebrow">Selected member</p>
          <h2>${escapeHtml(memberDisplayName(member))}</h2>
          <p class="role-line">${escapeHtml(member.role)} · ${escapeHtml(member.danger)} danger · CR ${dangerToLevel(member)} <span class="encounter-rating">${encounterLabel(member)}</span></p>
        </div>
      </div>
      <span class="status-badge ${statusClass(member.status)}">${escapeHtml(member.status)}</span>
    </div>
    <p class="member-origin">${escapeHtml(member.gender === "F" ? "Female" : "Male")} · ${escapeHtml(member.origin || "Origin unknown")} · ${escapeHtml(member.tier)}${superior ? ` · Reports to ${escapeHtml(memberDisplayName(superior))}` : ""}</p>
    <div class="detail-grid">
      <div class="detail-field"><h3>Defining ${escapeHtml(String(member.titleFeatureType || "feature").toLowerCase())}</h3><p>${escapeHtml(member.titleFeature || "Not yet recorded")}</p></div>
      ${fields.map(([label, value]) => `<div class="detail-field"><h3>${label}</h3><p>${escapeHtml(value || "Not yet recorded")}</p></div>`).join("")}
    </div>
    <div class="detail-actions">
      <button class="button button-secondary" type="button" data-edit-member="${escapeHtml(member.id)}" aria-label="Edit ${escapeHtml(memberDisplayName(member))}">Edit</button>
      <button class="button button-secondary" type="button" data-statblock-member="${escapeHtml(member.id)}">Stat block</button>
      <button class="button button-secondary" type="button" data-timeline-member="${escapeHtml(member.id)}">History</button>
      <button class="button button-secondary" type="button" data-relations-member="${escapeHtml(member.id)}">Relationships <span class="button-count">${member.links?.length ?? 0}</span></button>
      <button class="button danger-button" type="button" data-delete-member="${escapeHtml(member.id)}">Delete</button>
    </div>
  `;
}

function generateMember() {
  if (!currentOrganization()) return;
  const identity = generatedIdentity(new Set(membersInOrganization().map(memberDisplayName)));
  const featureFields = titleFeatureFields(identity);
  const tiers = hierarchyTiers();
  const tier = pick(tiers);
  const tierIndex = tiers.indexOf(tier);
  const possibleSuperiors = membersInOrganization().filter(item => tiers.indexOf(item.tier) < tierIndex && item.status !== "Defeated");
  const directSuperiors = possibleSuperiors.filter(item => tiers.indexOf(item.tier) === Math.max(0, tierIndex - 1));
  const exceptionSuperiors = possibleSuperiors.filter(item => tiers.indexOf(item.tier) < Math.max(0, tierIndex - 1));
  const superiorPool = directSuperiors.length && (Math.random() > 0.12 || !exceptionSuperiors.length)
    ? directSuperiors
    : exceptionSuperiors.length ? exceptionSuperiors : directSuperiors;
  const danger = "Moderate";

  const role = pick(catalogs().roles);
  const member = {
    id: uid("member"),
    organizationId: data.selectedOrganizationId,
    ...identity,
    role,
    tier,
    reportsTo: superiorPool.length ? pick(superiorPool).id : "",
    status: "Active",
    danger,
    origin: pick(catalogs().origins),
    level: null,
    strengths: pickDistinct(catalogs().strengths, featureFields.strengths ? 3 : 2, featureFields.strengths).join(", "),
    weaknesses: pickDistinct(catalogs().weaknesses, featureFields.weaknesses ? 3 : 2, featureFields.weaknesses).join(", "),
    fears: pick(catalogs().fears),
    goals: pick(catalogs().goals),
    relationships: pick(catalogs().relationships),
    notes: [featureFields.notes, pick(catalogs().notes)].filter(Boolean).join(". "),
    events: [],
    links: [],
    statBlockMode: "generated",
    presetId: inferPreset({ role, tier }).id
  };
  syncMemberChallengeRating(member);
  member.combatForm = generatedCombatForm(member);
  data.members.push(member);
  const relationshipTarget = pick(membersInOrganization().filter(item => item.id !== member.id));
  if (relationshipTarget) createReciprocalRelationship(member, relationshipTarget);
  data.selectedMemberId = member.id;
  clearFilters();
  saveData(`${memberDisplayName(member)} has joined the roster.`);
  selectWorkspace("roster");
  try {
    setSidebarCollapsed(localStorage.getItem("nemesis-forge-sidebar-collapsed") === "1");
  } catch (error) {
    console.warn("Could not load sidebar preference:", error);
  }
  render();
}

function generatedCombatForm(member) {
  const cr = dangerToLevel(member);
  const hiddenNature = Boolean(secretNatureTraits(member.origin));
  if (cr >= 18 && Math.random() < 0.2) return "multistage";
  if (cr >= 10 && hiddenNature && Math.random() < 0.35) return "transformation";
  if (cr >= 14 && Math.random() < 0.12) return "multistage";
  if (hiddenNature && Math.random() < 0.18) return "transformation";
  return "standard";
}

function openMemberDialog(member = null) {
  elements.memberForm.reset();
  pendingPortrait = member?.portrait ?? "";
  pendingStatBlockUpload = member?.statBlockUpload ?? null;
  renderPortraitPreview(pendingPortrait);
  renderStatBlockFile();
  document.querySelector("#member-id").value = member?.id ?? "";
  document.querySelector("#member-dialog-title").textContent = member ? "Edit army member" : "Add army member";
  const tierSelect = document.querySelector("#member-tier");
  tierSelect.innerHTML = hierarchyTiers().map(tier => `<option value="${escapeHtml(tier)}">${escapeHtml(tier)}</option>`).join("");
  tierSelect.value = member?.tier ?? hierarchyTiers()[hierarchyTiers().length - 1];
  const superiorSelect = document.querySelector("#member-reportsTo");
  superiorSelect.innerHTML = `<option value="">No direct superior</option>${membersInOrganization()
    .filter(item => item.id !== member?.id)
    .map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(memberDisplayName(item))} · ${escapeHtml(item.tier)}</option>`)
    .join("")}`;
  renderPresetOptions(document.querySelector("#member-presetId"), member?.presetId);
  if (member) {
    Object.entries(member).forEach(([key, value]) => {
      const field = document.querySelector(`#member-${key}`);
      if (field && field.type !== "hidden") field.value = value ?? "";
    });
  }
  const challengeRatingInput = document.querySelector("#member-level");
  challengeRatingInput.value = challengeRatingForTier(currentOrganization(), tierSelect.value, member?.id ?? "");
  challengeRatingInput.readOnly = true;
  document.querySelector("#member-statBlockMode").value = member?.statBlockMode || "generated";
  document.querySelector("#member-combatForm").value = member?.combatForm || "standard";
  updateStatBlockFields();
  updateMemberIdentityPreview();
  elements.memberDialog.showModal();
  document.querySelector("#member-name").focus();
}

function updateMemberIdentityPreview() {
  const name = document.querySelector("#member-name").value.trim();
  const title = document.querySelector("#member-title").value.trim();
  document.querySelector("#member-display-preview").textContent = memberDisplayName({ name, title }) || "Choose a name and title";
}

function openWorldDialog(world = null) {
  elements.worldForm.reset();
  document.querySelector("#world-id").value = world?.id ?? "";
  document.querySelector("#world-dialog-title").textContent = world ? "Edit world" : "New world";
  document.querySelector("#world-name").value = world?.name ?? "";
  document.querySelector("#world-description-input").value = world?.description ?? "";
  elements.worldDialog.showModal();
  document.querySelector("#world-name").focus();
}

function saveWorld(event) {
  event.preventDefault();
  const id = document.querySelector("#world-id").value;
  const existing = data.worlds.find(world => world.id === id);
  const world = {
    id: id || uid("world"),
    name: document.querySelector("#world-name").value.trim(),
    description: document.querySelector("#world-description-input").value.trim(),
    campaign: existing?.campaign ?? normalizeCampaign()
  };
  if (existing) data.worlds[data.worlds.indexOf(existing)] = world;
  else data.worlds.push(world);
  data.selectedWorldId = world.id;
  if (existing) {
    if (!organizationsInWorld().length) {
      data.selectedOrganizationId = null;
      data.selectedMemberId = null;
    }
  } else {
    data.selectedOrganizationId = null;
    data.selectedMemberId = null;
  }
  elements.worldDialog.close();
  saveData(existing ? "World updated." : `${world.name} created.`);
  render();
}

function deleteWorld() {
  const world = currentWorld();
  if (!world || !window.confirm(`Delete ${world.name}, every faction in it, and all of their members? This cannot be undone.`)) return;
  const organizationIds = new Set(organizationsInWorld().map(organization => organization.id));
  data.members = data.members.filter(member => !organizationIds.has(member.organizationId));
  data.organizations = data.organizations.filter(organization => !organizationIds.has(organization.id));
  data.worlds = data.worlds.filter(item => item.id !== world.id);
  data.selectedWorldId = data.worlds[0]?.id ?? null;
  data.selectedOrganizationId = organizationsInWorld()[0]?.id ?? null;
  data.selectedMemberId = membersInOrganization()[0]?.id ?? null;
  clearFilters();
  saveData(`${world.name} deleted.`);
  render();
}

function openOrganizationDialog(organization = null) {
  if (!currentWorld()) {
    showToast("Create a world before adding a faction.");
    return;
  }
  elements.organizationForm.reset();
  document.querySelector("#organization-id").value = organization?.id ?? "";
  document.querySelector("#organization-dialog-title").textContent = organization ? "Edit organization" : "New organization";
  if (organization) {
    document.querySelector("#organization-name").value = organization.name;
    document.querySelector("#organization-description-input").value = organization.description;
    document.querySelector("#organization-threat-input").value = organization.threat;
    document.querySelector("#organization-tiers-input").value = hierarchyTiers().join("\n");
    document.querySelector("#organization-succession-mode").value = organization.successionMode || "none";
    document.querySelector("#organization-successor").innerHTML = `<option value="">Choose a member</option>${membersInOrganization().map(member => `<option value="${escapeHtml(member.id)}">${escapeHtml(memberDisplayName(member))}</option>`).join("")}`;
    document.querySelector("#organization-successor").value = organization.successorId || "";
  } else {
    document.querySelector("#organization-tiers-input").value = defaultHierarchyTiers.join("\n");
    document.querySelector("#organization-succession-mode").value = "none";
    document.querySelector("#organization-successor").innerHTML = `<option value="">Choose a member</option>`;
  }
  elements.organizationDialog.showModal();
  document.querySelector("#organization-name").focus();
}

function saveMember(event) {
  event.preventDefault();
  const statBlockMode = new FormData(elements.memberForm).get("statBlockMode");
  const statBlockUrl = document.querySelector("#member-statBlockUrl").value.trim();
  if (statBlockMode === "link" && !isSafeStatBlockUrl(statBlockUrl)) {
    document.querySelector("#member-statBlockUrl").setCustomValidity("Enter a complete http:// or https:// URL.");
    document.querySelector("#member-statBlockUrl").reportValidity();
    return;
  }
  if (statBlockMode === "upload" && !pendingStatBlockUpload) {
    showToast("Choose a stat block file, or select another source.");
    return;
  }
  document.querySelector("#member-statBlockUrl").setCustomValidity("");
  const id = document.querySelector("#member-id").value;
  const formData = new FormData(elements.memberForm);
  const member = {
    id: id || uid("member"),
    organizationId: data.selectedOrganizationId,
    name: formData.get("name").trim(),
    gender: formData.get("gender"),
    title: formData.get("title").trim(),
    titleFeatureType: formData.get("titleFeatureType"),
    titleFeature: formData.get("titleFeature").trim(),
    role: formData.get("role").trim(),
    status: formData.get("status"),
    tier: formData.get("tier"),
    reportsTo: formData.get("reportsTo"),
    origin: formData.get("origin").trim(),
    level: null,
    portrait: pendingPortrait,
    strengths: formData.get("strengths").trim(),
    weaknesses: formData.get("weaknesses").trim(),
    fears: formData.get("fears").trim(),
    goals: formData.get("goals").trim(),
    relationships: formData.get("relationships").trim(),
    notes: formData.get("notes").trim(),
    presetId: formData.get("presetId") || inferPreset({ role: formData.get("role"), tier: formData.get("tier") }).id,
    combatForm: formData.get("combatForm") || "standard",
    statBlockMode: formData.get("statBlockMode") || "generated",
    statBlockCustom: formData.get("statBlockCustom").trim(),
    statBlockUrl: formData.get("statBlockUrl").trim(),
    statBlockUpload: pendingStatBlockUpload,
    events: data.members.find(item => item.id === id)?.events ?? [],
    links: data.members.find(item => item.id === id)?.links ?? []
  };
  syncMemberChallengeRating(member);

  const previousMember = data.members.find(item => item.id === id);
  const index = data.members.findIndex(item => item.id === id);
  if (index >= 0) data.members[index] = member;
  else data.members.push(member);
  if (previousMember && previousMember.status !== member.status) {
    processStatusChange(member, previousMember.status);
  }
  data.selectedMemberId = member.id;
  clearFilters();
  elements.memberDialog.close();
  saveData(id ? "Member details updated." : `${memberDisplayName(member)} added to the roster.`);
  render();
}

function addCampaignEvent(member, title, type, notes) {
  member.events ??= [];
  member.events.push({
    id: uid("event"),
    date: campaign()?.dateLabel || new Date().toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }),
    title,
    type,
    notes
  });
}

function addConsequence(title, detail, severity = "moderate", relatedMemberIds = []) {
  const relatedMember = data.members.find(member => relatedMemberIds.includes(member.id));
  const organization = data.organizations.find(item => item.id === relatedMember?.organizationId) ?? currentOrganization();
  if (!organization) return;
  organization.consequences ??= [];
  organization.consequences.unshift({
    id: uid("consequence"),
    title,
    detail,
    severity,
    relatedMemberIds,
    createdAt: new Date().toISOString(),
    resolved: false
  });
}

function randomPastDate() {
  const yearsAgo = Math.floor(Math.random() * 4);
  const monthsAgo = Math.floor(Math.random() * 12);
  const date = new Date();
  date.setMonth(date.getMonth() - (yearsAgo * 12 + monthsAgo));
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function createReciprocalRelationship(source, target, overrides = {}) {
  if (!source || !target || source.id === target.id) return null;
  const sourceWorldId = data.organizations.find(item => item.id === source.organizationId)?.worldId;
  const targetWorldId = data.organizations.find(item => item.id === target.organizationId)?.worldId;
  if (!sourceWorldId || sourceWorldId !== targetWorldId) return null;
  const relationship = {
    id: uid("relationship"),
    targetId: target.id,
    type: pick(["Loyalty", "Rivalry", "Family", "Debt", "Romance", "Alliance", "Fear", "Betrayal"]),
    strength: pick([2, 3, 3, 4]),
    secret: Math.random() < 0.18,
    notes: pick([
      "An old favor still shapes this relationship.",
      "Their ambitions align for now, but neither fully trusts the other.",
      "They depend on each other to protect a shared secret.",
      "A past mission created a bond neither speaks about."
    ]),
    ...overrides
  };
  const mirrored = { ...relationship, id: relationship.id, targetId: source.id };
  source.links ??= [];
  target.links ??= [];
  source.links.push(relationship);
  target.links.push(mirrored);
  const date = randomPastDate();
  const title = `${memberDisplayName(source)} and ${memberDisplayName(target)} formed a ${relationship.type.toLowerCase()} bond`;
  [source, target].forEach(owner => {
    owner.events ??= [];
    owner.events.push({
      id: uid("event"),
      relationshipId: relationship.id,
      date,
      title,
      type: "Relationship",
      notes: relationship.notes
    });
  });
  return relationship;
}

function processStatusChange(member, previousStatus) {
  const organization = currentOrganization();
  if (!organization || previousStatus === member.status) return;
  const becameUnavailable = previousStatus === "Active" && ["Captured", "Defeated"].includes(member.status);
  const returned = ["Captured", "Defeated"].includes(previousStatus) && member.status === "Active";
  const lossVerb = member.status === "Defeated" ? "fallen" : "captured";

  addCampaignEvent(member, returned ? `${memberDisplayName(member)} returned to active service` : `${memberDisplayName(member)} was ${lossVerb}`, "Faction change", `Status changed from ${previousStatus} to ${member.status}.`);
  if (returned) {
    addConsequence(
      `${memberDisplayName(member)} has returned`,
      "Decide whether their former allies trust them, whether their command is restored, and what their absence changed.",
      "moderate",
      [member.id]
    );
    return;
  }
  if (!becameUnavailable) {
    addConsequence(
      `${memberDisplayName(member)}'s status changed`,
      `The organization must react to a member moving from ${previousStatus} to ${member.status}. Consider morale, assignments, and unfinished objectives.`,
      "moderate",
      [member.id]
    );
    return;
  }

  const isLeader = hierarchyTiers().indexOf(member.tier) === 0;
  const affectedRelationships = data.members.flatMap(other => (other.links ?? []).filter(link =>
    (other.id === member.id || link.targetId === member.id) && Number(link.strength) >= 3
  ).map(link => ({ owner: other, link })));

  affectedRelationships.slice(0, 3).forEach(({ owner, link }) => {
    const other = data.members.find(item => item.id === (owner.id === member.id ? link.targetId : owner.id));
    if (!other) return;
    addConsequence(
      `${link.type} tested: ${memberDisplayName(owner)} and ${memberDisplayName(data.members.find(item => item.id === link.targetId) ?? other)}`,
      `A defining ${link.type.toLowerCase()} bond is strained by ${memberDisplayName(member)}'s disappearance. Decide whether it deepens, turns to resentment, or becomes an opportunity for betrayal.`,
      link.type === "Secret allegiance" || link.type === "Betrayal" ? "severe" : "moderate",
      [member.id, owner.id, link.targetId]
    );
  });

  if (!isLeader) {
    addConsequence(
      `${memberDisplayName(member)}'s role is now vacant`,
      "Their subordinates need reassignment, their duties are unclaimed, and rivals may exploit the opening.",
      "moderate",
      [member.id]
    );
    return;
  }

  const allDirectReports = membersInOrganization().filter(item => item.reportsTo === member.id);
  const directReports = allDirectReports.filter(item => item.status === "Active");
  let successor = null;
  if (organization.successionMode === "designated") {
    successor = membersInOrganization().find(item => item.id === organization.successorId && item.status === "Active" && item.id !== member.id);
  } else if (organization.successionMode === "danger") {
    successor = [...directReports].sort((a, b) => dangerToLevel(b) - dangerToLevel(a))[0];
  } else if (organization.successionMode === "seniority") {
    successor = [...directReports].sort((a, b) => hierarchyTiers().indexOf(a.tier) - hierarchyTiers().indexOf(b.tier))[0];
  }

  if (!successor) {
    addConsequence(
      `${organization.name} faces a succession crisis`,
      `${memberDisplayName(member)} is ${lossVerb} and no automatic successor is available. Decide who seizes power, which branch splits away, and what promises the rival factions make.`,
      "severe",
      [member.id]
    );
    return;
  }

  const successorOldTier = successor.tier;
  successor.tier = organization.hierarchyTiers[0];
  successor.reportsTo = "";
  allDirectReports.filter(item => item.id !== successor.id).forEach(item => { item.reportsTo = successor.id; });
  syncMemberChallengeRating(successor, organization);
  organization.successorId = successor.id;
  addCampaignEvent(successor, `Succeeded ${memberDisplayName(member)}`, "Promotion", `Promoted from ${successorOldTier} to ${organization.hierarchyTiers[0]} after ${memberDisplayName(member)} was ${lossVerb}.`);
  addCampaignEvent(member, `${memberDisplayName(successor)} assumed command`, "Faction change", `Automatic succession promoted ${memberDisplayName(successor)} to ${organization.hierarchyTiers[0]}.`);
  addConsequence(
    `${memberDisplayName(successor)} now commands ${organization.name}`,
    `Succession moved ${memberDisplayName(successor)} from ${successorOldTier} into command. Their former rivals may resist, direct reports must swear new loyalty, and the faction's public message may change.`,
    "severe",
    [member.id, successor.id]
  );
}

function saveOrganization(event) {
  event.preventDefault();
  const id = document.querySelector("#organization-id").value;
  const hierarchyTiersInput = document.querySelector("#organization-tiers-input").value
    .split("\n")
    .map(tier => tier.trim())
    .filter(Boolean);
  const uniqueTiers = [...new Set(hierarchyTiersInput)];
  if (!uniqueTiers.length) {
    document.querySelector("#organization-tiers-input").setCustomValidity("Enter at least one hierarchy tier.");
    document.querySelector("#organization-tiers-input").reportValidity();
    return;
  }
  document.querySelector("#organization-tiers-input").setCustomValidity("");
  const organization = {
    id: id || uid("organization"),
    worldId: currentWorld().id,
    name: document.querySelector("#organization-name").value.trim(),
    description: document.querySelector("#organization-description-input").value.trim(),
    threat: document.querySelector("#organization-threat-input").value,
    hierarchyTiers: uniqueTiers,
    successionMode: document.querySelector("#organization-succession-mode").value,
    successorId: document.querySelector("#organization-successor").value,
    consequences: data.organizations.find(item => item.id === id)?.consequences ?? [],
    encounters: data.organizations.find(item => item.id === id)?.encounters ?? []
  };

  const index = data.organizations.findIndex(item => item.id === id);
  if (index >= 0) {
    const previousTiers = data.organizations[index].hierarchyTiers ?? defaultHierarchyTiers;
    const tierMap = new Map();
    previousTiers.forEach((tier, tierIndex) => {
      if (uniqueTiers.includes(tier)) {
        tierMap.set(tier, tier);
      } else if (uniqueTiers[tierIndex]) {
        tierMap.set(tier, uniqueTiers[tierIndex]);
      } else {
        tierMap.set(tier, uniqueTiers[uniqueTiers.length - 1]);
      }
    });
    data.members.forEach(member => {
      if (member.organizationId === id && tierMap.has(member.tier)) member.tier = tierMap.get(member.tier);
    });
    data.organizations[index] = organization;
  }
  else data.organizations.push(organization);
  data.members
    .filter(member => member.organizationId === organization.id)
    .forEach(member => syncMemberChallengeRating(member, organization));
  data.selectedOrganizationId = organization.id;
  data.selectedMemberId = data.members.find(member => member.organizationId === organization.id)?.id ?? null;
  clearFilters();
  elements.organizationDialog.close();
  saveData(id ? "Organization updated." : `${organization.name} created.`);
  render();
}

function deleteMember(memberId) {
  const member = data.members.find(item => item.id === memberId);
  if (!member || !window.confirm(`Delete ${memberDisplayName(member)}? This cannot be undone.`)) return;
  data.members.forEach(item => {
    if (item.reportsTo === memberId) item.reportsTo = "";
    item.links = (item.links ?? []).filter(link => link.targetId !== memberId);
  });
  if (currentOrganization()?.successorId === memberId) {
    currentOrganization().successorId = "";
  }
  currentWorld()?.campaign.events.forEach(event => {
    event.memberIds = (event.memberIds ?? []).filter(id => id !== memberId);
  });
  currentWorld()?.campaign.schemes.forEach(scheme => {
    if (scheme.ownerId === memberId) scheme.ownerId = "";
  });
  organizationsInWorld().forEach(faction => faction.encounters?.forEach(encounter => {
    encounter.memberIds = (encounter.memberIds ?? []).filter(id => id !== memberId);
  }));
  data.members = data.members.filter(item => item.id !== memberId);
  data.selectedMemberId = membersInOrganization()[0]?.id ?? null;
  saveData(`${memberDisplayName(member)} removed from the roster.`);
  render();
}

function deleteOrganization() {
  const organization = currentOrganization();
  if (!organization || !window.confirm(`Delete ${organization.name} and all of its members? This cannot be undone.`)) return;
  const deletedMemberIds = new Set(data.members.filter(member => member.organizationId === organization.id).map(member => member.id));
  data.members.forEach(member => {
    member.links = (member.links ?? []).filter(link => !deletedMemberIds.has(link.targetId));
  });
  data.members = data.members.filter(member => member.organizationId !== organization.id);
  organizationsInWorld().forEach(faction => faction.encounters?.forEach(encounter => {
    encounter.memberIds = (encounter.memberIds ?? []).filter(id => !deletedMemberIds.has(id));
  }));
  currentWorld()?.campaign.events.forEach(event => {
    event.memberIds = (event.memberIds ?? []).filter(id => !deletedMemberIds.has(id));
  });
  currentWorld()?.campaign.schemes.forEach(scheme => {
    if (deletedMemberIds.has(scheme.ownerId)) scheme.ownerId = "";
  });
  data.organizations = data.organizations.filter(item => item.id !== organization.id);
  data.selectedOrganizationId = organizationsInWorld()[0]?.id ?? null;
  data.selectedMemberId = membersInOrganization()[0]?.id ?? null;
  clearFilters();
  saveData(`${organization.name} deleted.`);
  render();
}

function clearFilters() {
  elements.search.value = "";
  elements.roleFilter.value = "";
  elements.statusFilter.value = "";
}

function saveTierChanges(message) {
  syncFactionChallengeRatings();
  saveData(message);
  render();
}

function renderTierManager() {
  const organization = currentOrganization();
  if (!organization) return;
  const memberCounts = new Map();
  membersInOrganization().forEach(member => memberCounts.set(member.tier, (memberCounts.get(member.tier) ?? 0) + 1));
  document.querySelector("#tier-manager-list").innerHTML = organization.hierarchyTiers.map((tier, index) => `
    <div class="tier-manager-row" data-tier-index="${index}">
      <span class="tier-position">${String(index + 1).padStart(2, "0")}</span>
      <label>
        <span class="sr-only">Row ${index + 1} name</span>
        <input class="tier-name-input" value="${escapeHtml(tier)}" maxlength="60" data-original-tier="${escapeHtml(tier)}">
        <small class="tier-member-count">${memberCounts.get(tier) ?? 0} ${(memberCounts.get(tier) ?? 0) === 1 ? "member" : "members"}</small>
      </label>
      <div class="tier-row-actions">
        <button type="button" data-tier-up title="Move row up" aria-label="Move ${escapeHtml(tier)} up" ${index === 0 ? "disabled" : ""}>↑</button>
        <button type="button" data-tier-down title="Move row down" aria-label="Move ${escapeHtml(tier)} down" ${index === organization.hierarchyTiers.length - 1 ? "disabled" : ""}>↓</button>
        <button class="delete-tier" type="button" data-tier-delete title="Delete row" aria-label="Delete ${escapeHtml(tier)}" ${organization.hierarchyTiers.length === 1 ? "disabled" : ""}>×</button>
      </div>
    </div>
  `).join("");
}

function openTierManager() {
  renderTierManager();
  document.querySelector("#new-tier-name").value = "";
  document.querySelector("#tier-dialog").showModal();
}

function addTier(event) {
  event.preventDefault();
  const input = document.querySelector("#new-tier-name");
  const tier = input.value.trim();
  if (!tier) return;
  const organization = currentOrganization();
  if (organization.hierarchyTiers.some(existing => existing.toLowerCase() === tier.toLowerCase())) {
    input.setCustomValidity("A row with this name already exists.");
    input.reportValidity();
    return;
  }
  input.setCustomValidity("");
  organization.hierarchyTiers.push(tier);
  input.value = "";
  saveTierChanges(`Added the ${tier} row.`);
  renderTierManager();
}

function renameTier(input) {
  const organization = currentOrganization();
  const row = input.closest("[data-tier-index]");
  const index = Number(row.dataset.tierIndex);
  const oldTier = input.dataset.originalTier;
  const newTier = input.value.trim();
  if (!newTier) {
    input.value = oldTier;
    showToast("A row name cannot be empty.");
    return;
  }
  if (organization.hierarchyTiers.some((tier, tierIndex) => tierIndex !== index && tier.toLowerCase() === newTier.toLowerCase())) {
    input.value = oldTier;
    showToast("That row name is already in use.");
    return;
  }
  if (oldTier === newTier) return;
  organization.hierarchyTiers[index] = newTier;
  membersInOrganization().forEach(member => {
    if (member.tier === oldTier) member.tier = newTier;
  });
  input.dataset.originalTier = newTier;
  saveTierChanges(`Renamed row to ${newTier}.`);
  renderTierManager();
}

function moveTier(index, offset) {
  const tiers = currentOrganization().hierarchyTiers;
  const destination = index + offset;
  if (destination < 0 || destination >= tiers.length) return;
  [tiers[index], tiers[destination]] = [tiers[destination], tiers[index]];
  saveTierChanges("Row order updated.");
  renderTierManager();
}

function deleteTier(index) {
  const organization = currentOrganization();
  if (organization.hierarchyTiers.length === 1) return;
  const tier = organization.hierarchyTiers[index];
  const affected = membersInOrganization().filter(member => member.tier === tier);
  if (affected.length && !window.confirm(`Delete "${tier}"? Its ${affected.length} ${affected.length === 1 ? "member" : "members"} will move to the row below or above.`)) return;
  const fallback = organization.hierarchyTiers[index + 1] ?? organization.hierarchyTiers[index - 1];
  affected.forEach(member => { member.tier = fallback; });
  organization.hierarchyTiers.splice(index, 1);
  saveTierChanges(`Deleted the ${tier} row.`);
  renderTierManager();
}

function isReportingCycle(memberId, superiorId) {
  const visited = new Set();
  let cursor = superiorId;
  while (cursor && !visited.has(cursor)) {
    if (cursor === memberId) return true;
    visited.add(cursor);
    cursor = data.members.find(member => member.id === cursor)?.reportsTo;
  }
  return false;
}

function assignSuperior(memberId, superiorId) {
  const member = data.members.find(item => item.id === memberId);
  const superior = data.members.find(item => item.id === superiorId);
  if (!member || !superior || member.id === superior.id) return;
  if (isReportingCycle(member.id, superior.id)) {
    showToast("That assignment would create a reporting loop.");
    return;
  }
  member.reportsTo = superior.id;
  data.selectedMemberId = member.id;
  saveData(`${memberDisplayName(member)} now reports to ${memberDisplayName(superior)}.`);
  renderRoster();
  renderSelectedMember();
}

function moveMemberToTier(memberId, tier) {
  const member = data.members.find(item => item.id === memberId);
  if (!member || member.organizationId !== data.selectedOrganizationId || !hierarchyTiers().includes(tier)) return;
  member.tier = tier;
  syncMemberChallengeRating(member);
  data.selectedMemberId = member.id;
  saveData(`${memberDisplayName(member)} moved to ${tier}.`);
  renderRoster();
  renderSelectedMember();
}

function openChainManager() {
  const members = membersInOrganization();
  const byId = new Map(members.map(member => [member.id, member]));
  document.querySelector("#chain-member-list").innerHTML = members.map(member => `
    <label class="chain-member">
      <input type="checkbox" value="${escapeHtml(member.id)}" data-chain-member>
      <span>
        <strong>${escapeHtml(memberDisplayName(member))}</strong>
        <small>${escapeHtml(member.tier)} · ${escapeHtml(member.role)}</small>
      </span>
      <span class="chain-current">${member.reportsTo && byId.has(member.reportsTo) ? `→ ${escapeHtml(memberDisplayName(byId.get(member.reportsTo)))}` : "Independent"}</span>
    </label>
  `).join("");
  document.querySelector("#chain-superior").innerHTML = `<option value="">Choose a superior</option>${members
    .slice()
    .sort((a, b) => hierarchyTiers().indexOf(a.tier) - hierarchyTiers().indexOf(b.tier) || memberDisplayName(a).localeCompare(memberDisplayName(b)))
    .map(member => `<option value="${escapeHtml(member.id)}">${escapeHtml(member.tier)} · ${escapeHtml(memberDisplayName(member))}</option>`)
    .join("")}`;
  updateChainSelectionCount();
  const dialog = document.querySelector("#chain-dialog");
  if (!dialog.open) dialog.showModal();
}

function selectedChainMemberIds() {
  return [...document.querySelectorAll("[data-chain-member]:checked")].map(input => input.value);
}

function updateChainSelectionCount() {
  const count = selectedChainMemberIds().length;
  document.querySelector("#chain-selected-count").textContent = `${count} selected`;
  document.querySelector("#apply-chain").disabled = count === 0;
  document.querySelector("#clear-chain").disabled = count === 0;
}

function assignSelectedToSuperior() {
  const superiorId = document.querySelector("#chain-superior").value;
  const memberIds = selectedChainMemberIds();
  const superior = data.members.find(member => member.id === superiorId);
  if (!superior || !memberIds.length) {
    showToast("Choose at least one subordinate and a superior.");
    return;
  }
  let changed = 0;
  memberIds.forEach(memberId => {
    const member = data.members.find(item => item.id === memberId);
    if (!member || member.id === superior.id || isReportingCycle(member.id, superior.id)) return;
    member.reportsTo = superior.id;
    changed += 1;
  });
  if (!changed) {
    showToast("No assignments changed. The selected relationship would be invalid or create a loop.");
    return;
  }
  saveData(`${changed} ${changed === 1 ? "member now reports" : "members now report"} to ${memberDisplayName(superior)}.`);
  render();
  openChainManager();
}

function clearSelectedSuperiors() {
  const memberIds = new Set(selectedChainMemberIds());
  let changed = 0;
  membersInOrganization().forEach(member => {
    if (memberIds.has(member.id) && member.reportsTo) {
      member.reportsTo = "";
      changed += 1;
    }
  });
  if (!changed) {
    showToast("The selected members are already independent.");
    return;
  }
  saveData(`${changed} ${changed === 1 ? "member is" : "members are"} now independent.`);
  render();
  openChainManager();
}

function autoArrangeChain() {
  const members = membersInOrganization();
  if (members.length < 2) {
    showToast("Add at least two members before arranging the chain.");
    return;
  }
  const tiers = hierarchyTiers();
  const byTier = new Map(tiers.map(tier => [tier, members.filter(member => member.tier === tier)]));
  let changed = 0;
  members.forEach(member => {
    const tierIndex = tiers.indexOf(member.tier);
    let candidates = [];
    for (let index = tierIndex - 1; index >= 0 && !candidates.length; index -= 1) {
      candidates = byTier.get(tiers[index]) ?? [];
    }
    const siblingIndex = (byTier.get(member.tier) ?? []).indexOf(member);
    const nextSuperior = candidates.length ? candidates[Math.max(0, siblingIndex) % candidates.length].id : "";
    if (member.reportsTo !== nextSuperior) {
      member.reportsTo = nextSuperior;
      changed += 1;
    }
  });
  saveData(changed ? `Rebuilt the chain of command for ${changed} ${changed === 1 ? "member" : "members"}.` : "The chain of command was already aligned.");
  render();
  openChainManager();
}

function openCatalogEditor() {
  if (document.querySelector("#catalog-dialog").classList.contains("inline-workspace")) {
    loadCatalogList();
    return;
  }
  elements.catalogCategory.innerHTML = Object.entries(catalogLabels)
    .map(([key, label]) => `<option value="${key}">${label}</option>`)
    .join("");
  loadCatalogList();
  elements.catalogDialog.showModal();
  elements.catalogValues.focus();
}

function loadCatalogList() {
  const category = elements.catalogCategory.value;
  elements.catalogValues.value = catalogs()[category].join("\n");
  const hints = {
    names: "One name per line. Add | F or | M to attach gender, for example Veyra | F.",
    titles: "One entry per line: Title | Strength, Weakness, Ability, or Item | defining feature.",
    strengths: "One strength per line. Generated characters receive two strengths.",
    weaknesses: "One weakness per line. Generated characters receive two weaknesses."
  };
  document.querySelector("#catalog-format-hint").textContent = hints[category] || "Enter one option per line.";
  updateCatalogCount();
}

function parseCatalogValues() {
  return [...new Set(
    elements.catalogValues.value
      .split("\n")
      .map(value => value.trim())
      .filter(Boolean)
  )];
}

function updateCatalogCount() {
  const count = parseCatalogValues().length;
  document.querySelector("#catalog-count").textContent = `${count} ${count === 1 ? "option" : "options"}`;
}

function saveCatalog(event) {
  event.preventDefault();
  const values = parseCatalogValues();
  if (!values.length) {
    elements.catalogValues.setCustomValidity("Add at least one option to this list.");
    elements.catalogValues.reportValidity();
    return;
  }
  elements.catalogValues.setCustomValidity("");
  data.catalogs[elements.catalogCategory.value] = values;
  saveData(`${catalogLabels[elements.catalogCategory.value]} list updated.`);
  renderFilters();
}

function openPresetManager(presetId = null) {
  document.querySelector("#preset-form").reset();
  document.querySelector("#preset-id").value = "";
  document.querySelector("#preset-speed").value = 30;
  document.querySelector("#preset-armor-bonus").value = 2;
  document.querySelector("#preset-damage-die").value = 6;
  if (presetId) editPreset(presetId);
  else renderPresetList();
  if (!document.querySelector("#preset-dialog").classList.contains("inline-workspace")) {
    document.querySelector("#preset-dialog").showModal();
  }
}

function renderPresetList() {
  document.querySelector("#preset-list").innerHTML = data.statPresets.map(preset => `
    <article class="preset-card ${document.querySelector("#preset-id").value === preset.id ? "selected" : ""}">
      <h3>${escapeHtml(preset.name)}</h3>
      <p>${escapeHtml(preset.primary)} primary · ${escapeHtml(preset.armor)} armor · ${preset.speed} ft.</p>
      <p>${escapeHtml(preset.trait || "No signature trait")}</p>
      <div class="preset-card-actions">
        <button class="text-button" type="button" data-edit-preset="${escapeHtml(preset.id)}">Edit</button>
        <button class="text-button danger-text" type="button" data-delete-preset="${escapeHtml(preset.id)}">Delete</button>
      </div>
    </article>
  `).join("");
}

function editPreset(presetId) {
  const preset = data.statPresets.find(item => item.id === presetId);
  if (!preset) return;
  document.querySelector("#preset-id").value = preset.id;
  document.querySelector("#preset-name").value = preset.name;
  document.querySelector("#preset-primary").value = preset.primary;
  document.querySelector("#preset-armor").value = preset.armor;
  document.querySelector("#preset-speed").value = preset.speed;
  document.querySelector("#preset-armor-bonus").value = preset.armorBonus;
  document.querySelector("#preset-damage-die").value = preset.damageDie;
  document.querySelector("#preset-trait").value = preset.trait;
  document.querySelector("#preset-action").value = preset.action;
  renderPresetList();
}

function savePreset(event) {
  event.preventDefault();
  const id = document.querySelector("#preset-id").value;
  const preset = {
    id: id || uid("preset"),
    name: document.querySelector("#preset-name").value.trim(),
    primary: document.querySelector("#preset-primary").value,
    armor: document.querySelector("#preset-armor").value,
    speed: Number(document.querySelector("#preset-speed").value),
    armorBonus: Number(document.querySelector("#preset-armor-bonus").value),
    damageDie: Number(document.querySelector("#preset-damage-die").value),
    trait: document.querySelector("#preset-trait").value.trim(),
    action: document.querySelector("#preset-action").value.trim()
  };
  const index = data.statPresets.findIndex(item => item.id === id);
  if (index >= 0) data.statPresets[index] = preset;
  else data.statPresets.push(preset);
  document.querySelector("#preset-id").value = preset.id;
  saveData(index >= 0 ? "Stat block preset updated." : "Stat block preset created.");
  renderPresetList();
  if (elements.memberDialog.open) renderPresetOptions(document.querySelector("#member-presetId"), preset.id);
}

function deletePreset(presetId) {
  if (data.statPresets.length === 1) {
    showToast("Keep at least one stat block preset.");
    return;
  }
  const preset = data.statPresets.find(item => item.id === presetId);
  if (!preset || !window.confirm(`Delete the ${preset.name} preset? Members using it will switch to the first remaining preset.`)) return;
  data.statPresets = data.statPresets.filter(item => item.id !== presetId);
  const fallbackId = data.statPresets[0].id;
  data.members.forEach(member => {
    if (member.presetId === presetId) member.presetId = fallbackId;
  });
  if (document.querySelector("#preset-id").value === presetId) document.querySelector("#preset-form").reset();
  saveData(`${preset.name} preset deleted.`);
  renderPresetList();
}

function generateFaction(event) {
  event.preventDefault();
  const size = Math.max(3, Math.min(30, Number(document.querySelector("#faction-generator-size").value)));
  const tiers = [...new Set(document.querySelector("#faction-generator-tiers").value
    .split("\n")
    .map(tier => tier.trim())
    .filter(Boolean))];
  if (!tiers.length) {
    document.querySelector("#faction-generator-tiers").setCustomValidity("Enter at least one hierarchy tier.");
    document.querySelector("#faction-generator-tiers").reportValidity();
    return;
  }
  document.querySelector("#faction-generator-tiers").setCustomValidity("");
  const generatedName = document.querySelector("#faction-generator-name").value.trim()
    || `${pick(["Ashen", "Gilded", "Obsidian", "Crimson", "Silent", "Hollow", "Iron"])} ${pick(["Conclave", "Choir", "Legion", "Veil", "Covenant", "Court", "Hand"])}`;
  const organization = {
    id: uid("organization"),
    worldId: currentWorld().id,
    name: generatedName,
    description: `${generatedName} is a ${pick(["disciplined", "secretive", "fanatical", "mercenary", "ancient"])} organization pursuing ${pick(["regional control", "an old prophecy", "revenge against a fallen dynasty", "the recovery of a forbidden relic", "the destruction of its rivals"])}.`,
    threat: document.querySelector("#faction-generator-threat").value,
    hierarchyTiers: tiers,
    successionMode: "danger",
    successorId: "",
    consequences: [],
    encounters: []
  };
  const style = document.querySelector("#faction-generator-style").value;
  const newMembers = [];
  const usedNames = new Set();
  const leaderCount = style === "triumvirate"
    ? Math.min(3, Math.max(1, size - 1))
    : style === "council"
      ? Math.min(3, Math.max(1, size - 1))
      : 1;
  const tierPlan = buildFactionTierPlan(size, tiers.length, leaderCount);

  for (let index = 0; index < size; index += 1) {
    const tierIndex = tierPlan[index] ?? tiers.length - 1;
    const tier = tiers[tierIndex];
    const directLeaders = newMembers.filter(member => tiers.indexOf(member.tier) === tierIndex - 1);
    const exceptionLeaders = newMembers.filter(member => tiers.indexOf(member.tier) < tierIndex - 1);
    const leaderPool = directLeaders.length && (Math.random() > 0.12 || !exceptionLeaders.length)
      ? directLeaders
      : exceptionLeaders.length ? exceptionLeaders : directLeaders;
    const reportsTo = tierIndex === 0 || !leaderPool.length ? "" : leaderPool[index % leaderPool.length].id;
    const identity = generatedIdentity(usedNames);
    const featureFields = titleFeatureFields(identity);
    const role = pick(catalogs().roles);
    const danger = "Moderate";
    const member = {
      id: uid("member"),
      organizationId: organization.id,
      ...identity,
      role,
      tier,
      reportsTo,
      status: "Active",
      danger,
      origin: pick(catalogs().origins),
      level: null,
      strengths: pickDistinct(catalogs().strengths, featureFields.strengths ? 3 : 2, featureFields.strengths).join(", "),
      weaknesses: pickDistinct(catalogs().weaknesses, featureFields.weaknesses ? 3 : 2, featureFields.weaknesses).join(", "),
      fears: pick(catalogs().fears),
      goals: pick(catalogs().goals),
      relationships: pick(catalogs().relationships),
      notes: [featureFields.notes, pick(catalogs().notes)].filter(Boolean).join(". "),
      events: [],
      links: [],
      combatForm: "standard",
      statBlockMode: "generated",
      presetId: inferPreset({ role, tier }).id
    };
    syncMemberChallengeRating(member, organization);
    member.combatForm = generatedCombatForm(member);
    newMembers.push(member);
  }

  function buildFactionTierPlan(size, tierCount, leaderCount) {
    if (tierCount <= 1) return Array(size).fill(0);
    const topCount = Math.min(leaderCount, size);
    const remaining = size - topCount;
    const nonTopTierCount = tierCount - 1;
    const counts = Array(tierCount).fill(0);
    counts[0] = topCount;
    if (!remaining) return Array(size).fill(0);

    const weights = Array.from({ length: nonTopTierCount }, (_, index) => 3 ** index);
    const weightTotal = weights.reduce((sum, weight) => sum + weight, 0);
    const raw = weights.map(weight => remaining * weight / weightTotal);
    raw.forEach((value, index) => { counts[index + 1] = Math.floor(value); });
    let unassigned = remaining - counts.slice(1).reduce((sum, count) => sum + count, 0);
    const fractions = raw
      .map((value, index) => ({ index: index + 1, fraction: value - Math.floor(value) }))
      .sort((a, b) => b.fraction - a.fraction || b.index - a.index);
    fractions.forEach(entry => {
      if (!unassigned) return;
      counts[entry.index] += 1;
      unassigned -= 1;
    });

    const innerTargetMin = Math.max(1, topCount - 2);
    const innerTargetMax = Math.max(innerTargetMin, topCount + 2);
    if (counts[1] < innerTargetMin) {
      const needed = innerTargetMin - counts[1];
      for (let index = tierCount - 1; index > 1 && counts[1] < innerTargetMin; index -= 1) {
        const amount = Math.min(needed - (counts[1] - innerTargetMin + needed), counts[index]);
        counts[index] -= amount;
        counts[1] += amount;
      }
    } else if (counts[1] > innerTargetMax) {
      counts[tierCount - 1] += counts[1] - innerTargetMax;
      counts[1] = innerTargetMax;
    }

    const desiredBottomMinimum = Math.floor(size / 2) + 1;
    for (let index = 2; index < tierCount - 1 && counts[tierCount - 1] < desiredBottomMinimum; index += 1) {
      const movable = counts[index];
      const needed = desiredBottomMinimum - counts[tierCount - 1];
      const amount = Math.min(movable, needed);
      counts[index] -= amount;
      counts[tierCount - 1] += amount;
    }

    return counts.flatMap((count, tierIndex) => Array(count).fill(tierIndex));
  }

  newMembers.forEach((member, index) => {
    if (index === 0 || newMembers.length < 2) return;
    const existingTarget = newMembers[index - 1];
    createReciprocalRelationship(member, existingTarget, {
      type: pick(["Loyalty", "Rivalry", "Debt", "Alliance", "Secret allegiance"]),
      strength: pick([2, 3, 3, 4])
    });
    const candidates = newMembers.filter(other => other.id !== member.id && Math.abs(tiers.indexOf(other.tier) - tiers.indexOf(member.tier)) <= 1);
    if (!candidates.length || Math.random() > 0.35) return;
    const extraTarget = pick(candidates);
    if (member.links.some(link => link.targetId === extraTarget.id)) return;
    createReciprocalRelationship(member, extraTarget, {
      type: pick(["Loyalty", "Rivalry", "Debt", "Alliance", "Secret allegiance"]),
      strength: pick([2, 3, 3, 4]),
      secret: Math.random() < 0.25,
      notes: pick(["They depend on each other to protect a shared secret.", "Their ambitions align for now, but neither fully trusts the other.", "An old favor still shapes this relationship.", "They have agreed on a private plan unknown to the rest of the faction."])
    });
  });

  organization.successorId = newMembers.find(member => member.tier !== tiers[0] && member.reportsTo)?.id ?? "";
  data.organizations.push(organization);
  data.members.push(...newMembers);
  data.selectedOrganizationId = organization.id;
  data.selectedMemberId = newMembers[0].id;
  document.querySelector("#faction-generator-dialog").close();
  clearFilters();
  saveData(`${generatedName} generated with ${newMembers.length} members.`);
  render();
}

function dangerToLevel(member) {
  if (Number(member.level)) return Math.max(1, Math.min(30, Number(member.level)));
  return { Low: 1, Moderate: 3, High: 6, Severe: 10, Legendary: 16 }[member.danger] ?? 3;
}

function inferPreset(member = {}) {
  const presets = data.statPresets ?? defaultStatPresets;
  const text = `${member.role ?? ""} ${member.tier ?? ""}`.toLowerCase();
  let name = "Commander";
  if (/mage|warlock|cult|oracle/.test(text)) name = "Spellcaster";
  else if (/spy|scout|assassin|executioner|beast/.test(text)) name = "Skirmisher";
  else if (/siege|captain|knight|brute|handler/.test(text)) name = "Brute";
  else if (/leader|lieutenant|mastermind|pretender|emissary/.test(text)) name = "Mastermind";
  return presets.find(preset => preset.name === name) ?? presets[0];
}

function renderPresetOptions(select, selectedId) {
  select.innerHTML = data.statPresets
    .map(preset => `<option value="${escapeHtml(preset.id)}">${escapeHtml(preset.name)}</option>`)
    .join("");
  const validId = data.statPresets.some(preset => preset.id === selectedId) ? selectedId : data.statPresets[0]?.id;
  select.value = validId ?? "";
}

function modifier(score) {
  return Math.floor((score - 10) / 2);
}

function signed(value) {
  return value >= 0 ? `+${value}` : String(value);
}

function encounterLabel(member) {
  const level = dangerToLevel(member);
  const partyBudget = data.settings.partyLevel * data.settings.partySize;
  const ratio = partyBudget ? level / partyBudget : 0;
  return ratio < 0.2 ? "Easy solo" : ratio < 0.38 ? "Standard solo" : ratio < 0.7 ? "Hard solo" : "Boss-level solo";
}

function secretNatureTraits(origin = "") {
  const text = String(origin).toLowerCase();
  if (/changeling|doppelganger/.test(text)) return ["Shapechanger", "The creature can use a bonus action to assume the appearance of a Small or Medium humanoid it has seen. Its statistics do not change."];
  if (/werewolf|weretouched/.test(text)) return ["Hidden Lycanthrope", "While transformed, the creature has advantage on Wisdom (Perception) checks relying on smell and its weapon attacks deal an extra 1d8 damage. Silvered weapons suppress this bonus until the start of its next turn."];
  if (/mind flayer|illithid|aberration/.test(text)) return ["Psionic Masquerade", "The creature can telepathically probe creatures within 30 feet and has advantage on checks made to maintain its stolen identity. It resists psychic damage."];
  if (/slaad/.test(text)) return ["Unstable Metamorph", "When first reduced below half its hit points, the creature ends one charm or restraint affecting it and its next attack deals an extra 1d10 necrotic damage."];
  if (/construct|warforged|clockwork|animated armor/.test(text)) return ["Constructed Body", "The creature does not need air, food, drink, or sleep. It has advantage on saving throws against poison and is immune to the poisoned condition."];
  if (/hag/.test(text)) return ["Borrowed Face", "The creature can disguise its true nature. A creature can see through the disguise by succeeding on a DC {dc} Wisdom (Insight) check, without interrupting the illusion."];
  if (/rakshasa|fiend|tiefling/.test(text)) return ["Veiled Fiend", "The creature has resistance to fire and advantage on saving throws against spells cast by creatures that do not know its true nature."];
  return null;
}

function generatedAbilityScores(member, preset, cr) {
  const primaryGrowth = Math.min(14, Math.floor(cr * 0.55) + 4);
  const secondaryGrowth = Math.min(10, Math.floor(cr * 0.35) + 3);
  const profiles = {
    brute: { STR: 14, CON: 13, DEX: 10, WIS: 10, INT: 7, CHA: 8 },
    skirmisher: { DEX: 14, CON: 11, WIS: 11, CHA: 10, STR: 8, INT: 9 },
    spellcaster: { INT: 14, WIS: 12, CON: 11, DEX: 10, CHA: 10, STR: 7 },
    commander: { CHA: 14, CON: 12, STR: 11, WIS: 11, INT: 10, DEX: 10 },
    mastermind: { INT: 14, CHA: 12, WIS: 12, DEX: 10, CON: 10, STR: 7 }
  };
  const profileName = String(preset.name).toLowerCase();
  const defaultProfile = { STR: 8, DEX: 9, CON: 12, INT: 9, WIS: 11, CHA: 9 };
  defaultProfile[preset.primary] = 14;
  const scores = { ...(profiles[profileName] ?? defaultProfile) };
  scores[preset.primary] = (scores[preset.primary] ?? 14) + primaryGrowth;
  const secondary = Object.entries(scores)
    .filter(([ability]) => ability !== preset.primary)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 2)
    .map(([ability]) => ability);
  secondary.forEach(ability => {
    scores[ability] += Math.max(1, secondaryGrowth - 2);
  });
  Object.keys(scores).forEach(ability => {
    const dumpStat = scores[ability] <= 9;
    scores[ability] += dumpStat ? Math.floor(cr / 14) : Math.floor(cr / 18);
    scores[ability] = Math.max(6, Math.min(30, scores[ability]));
  });
  if (/leader|captain|emissary|lieutenant|pretender/i.test(`${member.role} ${member.tier}`)) {
    scores.CHA = Math.min(30, scores.CHA + 2);
  }
  return scores;
}

function generatedArmorClass(member, preset, scores, cr) {
  const descriptiveText = [
    member.origin,
    member.role,
    member.strengths,
    member.weaknesses,
    member.titleFeature
  ].join(" ").toLowerCase();
  const dexterity = modifier(scores.DEX);
  const power = modifier(scores[preset.primary]);
  let baseAc;
  if (preset.armor === "heavy") baseAc = 12 + Number(preset.armorBonus);
  else if (preset.armor === "medium") baseAc = 11 + Math.min(2, dexterity) + Number(preset.armorBonus);
  else if (preset.armor === "arcane") baseAc = 10 + Math.max(dexterity, Math.min(7, power)) + Number(preset.armorBonus);
  else baseAc = 10 + dexterity + Number(preset.armorBonus);

  let defenseBonus = Math.min(4, Math.floor(cr / 7));
  if (/masterwork armor|bone-white armor|plate|shield|hardened|bark|defensive ward|ward woven/.test(descriptiveText)) defenseBonus += 2;
  if (/construct|warforged|clockwork|animated armor|ironroot/.test(descriptiveText)) defenseBonus += 1;
  if (/naked|unarmored|fragile|slow|exposed|injury|cumbersome/.test(descriptiveText) && preset.armor !== "arcane") defenseBonus -= 1;
  return {
    value: Math.max(11, Math.min(26, baseAc + defenseBonus)),
    defenseBonus
  };
}

function statBlockFor(member, stage = null) {
  const cr = dangerToLevel(member);
  const preset = data.statPresets.find(item => item.id === member.presetId) ?? inferPreset(member);
  const magicRole = preset.primary === "INT" || /mage|warlock|mage|cult|hierophant|oracle/i.test(member.role);
  const agileRole = preset.primary === "DEX";
  const tankRole = preset.primary === "STR" || preset.armor === "heavy";
  const scores = generatedAbilityScores(member, preset, cr);
  const proficiency = Math.min(9, 2 + Math.floor((cr - 1) / 4));
  const hitDiceCount = Math.max(2, Math.ceil(cr * 1.7 + 5));
  const hitPoints = Math.max(12, Math.round(hitDiceCount * (6.5 + modifier(scores.CON))));
  const armor = generatedArmorClass(member, preset, scores, cr);
  const armorClass = armor.value;
  const attackBonus = proficiency + modifier(scores[preset.primary]);
  const damageDie = Number(preset.damageDie);
  const attackCount = cr >= 14 ? 3 : cr >= 5 ? 2 : 1;
  const saveDc = 8 + proficiency + (magicRole ? modifier(scores.INT) : modifier(scores.CHA));
  const strengthText = `${member.strengths ?? ""}`.toLowerCase();
  const weaknessText = `${member.weaknesses ?? ""}`.toLowerCase();
  const traits = [];
  if (preset.trait) traits.push(`<strong>${escapeHtml(preset.name)} Trait.</strong> ${escapeHtml(preset.trait)}`);
  if (member.titleFeature) traits.push(`<strong>${escapeHtml(member.title)} ${escapeHtml(String(member.titleFeatureType || "Feature"))}.</strong> ${escapeHtml(member.titleFeature)}`);
  if (/memory|patience|tactical|terrain|commanding|read motives/.test(strengthText)) traits.push(`<strong>Calculated Advantage.</strong> Once per round, this creature adds ${proficiency} to an attack, check, or save after rolling but before learning the outcome.`);
  if (/armor|endurance|unwavering|loyalty/.test(strengthText)) traits.push(`<strong>Hard to Break.</strong> The creature has advantage on saving throws against being frightened and has resistance to nonmagical bludgeoning, piercing, and slashing damage.`);
  if (/deception|improvisation|political|empathy|trust/.test(strengthText)) traits.push(`<strong>Social Weapon.</strong> The creature can use a bonus action to grant one ally advantage on its next attack or ability check before the start of this creature's next turn.`);
  if (!traits.length) traits.push(`<strong>Driven Purpose.</strong> This creature has advantage on checks directly supporting its stated goal.`);
  if (/artifact|control|ego|pride|challenge|pressure/.test(weaknessText)) traits.push(`<strong>Exploitable Flaw.</strong> When reminded of its recorded weakness, it has disadvantage on its next Wisdom saving throw; this can affect it once per encounter.`);
  if (/fear|water|injury|pride/.test(weaknessText)) traits.push(`<strong>Exploitable Weakness.</strong> ${escapeHtml(member.weaknesses)} A creature that identifies and pressures this weakness can impose disadvantage on one of this creature's actions per encounter.`);
  if (!traits.length || !weaknessText) traits.push(`<strong>Human Frailty.</strong> ${escapeHtml(member.weaknesses || "A character flaw creates an opening when exploited narratively.")}`);
  const secretNature = secretNatureTraits(member.origin);
  if (secretNature) traits.push(`<strong>${escapeHtml(secretNature[0])}.</strong> ${escapeHtml(secretNature[1]).replaceAll("{dc}", saveDc)}`);
  if (stage?.transition) traits.push(`<strong>${escapeHtml(stage.trigger)}.</strong> ${escapeHtml(stage.transition)}`);
  if (stage?.legendaryResistance) traits.push(`<strong>Legendary Resistance (${stage.legendaryResistance}/Day).</strong> If the creature fails a saving throw, it can choose to succeed instead.`);
  if (cr >= 20) traits.push(`<strong>Mythic Resurgence (1/Day).</strong> The first time the creature is reduced to 0 hit points, it is restored to ${Math.ceil(hitPoints / 2)} hit points and becomes the final-stage form. It then gains access to its Mythic Actions.`);

  const edition = data.settings.gameSystem === "5.5e" ? "D&D 5.5e (2024)" : "D&D 5e (2014)";
  const initiative = data.settings.gameSystem === "5.5e" ? `<p class="stat-meta"><strong>Initiative</strong> ${signed(modifier(scores.DEX) + 1)}</p>` : "";
  const stageName = stage?.name ? ` — ${stage.name}` : "";
  const legendaryActions = cr >= 10 ? `
        <h4>Legendary Actions</h4>
        <p>The creature can take ${cr >= 18 ? "3" : "2"} legendary actions, choosing from the options below. Only one legendary action can be used at a time and only at the end of another creature's turn. The creature regains spent legendary actions at the start of its turn.</p>
        <p><strong>Move.</strong> The creature moves up to half its speed without provoking opportunity attacks.</p>
        <p><strong>Commanding Strike.</strong> The creature makes one weapon attack. The attack deals an extra ${Math.max(1, Math.ceil(cr / 6))}d6 damage.</p>
        <p><strong>Break the Line (Costs 2 Actions).</strong> Creatures of the creature's choice in a 15-foot cone must succeed on a DC ${saveDc} Strength saving throw or take ${Math.max(2, Math.ceil(cr / 4))}d8 damage and be pushed 15 feet.</p>
        ${magicRole ? `<p><strong>Psychic Reversal (Costs 2 Actions).</strong> One creature that the creature can see within 60 feet repeats its last failed saving throw or suffers ${Math.max(2, Math.ceil(cr / 3))}d8 psychic damage (DC ${saveDc}).</p>` : ""}`
    : "";
  const mythicActions = cr >= 20 && (!stage || stage.mythic) ? `
        <h4>Mythic Actions</h4>
        <p>Once Mythic Resurgence activates, the creature may take the following actions when it uses its legendary actions.</p>
        <p><strong>Unmake (Costs 1 Action).</strong> One creature within 60 feet loses any temporary hit points and takes ${Math.max(3, Math.ceil(cr / 3))}d8 force damage, or half as much on a successful DC ${saveDc} Constitution save.</p>
        <p><strong>Rewrite the Field (Costs 2 Actions).</strong> The creature moves up to its speed and chooses up to three creatures it can see. Each must succeed on a DC ${saveDc} Wisdom save or fall prone and be unable to take reactions until the end of its next turn.</p>
        <p><strong>Last Dominion (Costs 3 Actions).</strong> The battlefield changes around the creature. Until the start of its next turn, hostile creatures entering an area within 15 feet take ${Math.max(2, Math.ceil(cr / 4))}d10 damage of a type appropriate to the creature's origin.</p>`
    : "";
  return {
    edition,
    cr,
    proficiency,
    scores,
    armorClass,
    hitPoints,
    speed: 30 + (agileRole ? 10 : 0),
    attackBonus,
    damageDie,
    attackCount,
    saveDc,
    html: `
      <article class="statblock">
        <h3>${escapeHtml(memberDisplayName(member))}${escapeHtml(stageName)}</h3>
        <p class="stat-subtitle">${escapeHtml(member.origin || "Unknown origin")} · ${escapeHtml(member.role)} · ${escapeHtml(preset.name)} · ${edition}</p>
        <hr class="stat-rule">
        <p class="stat-meta"><strong>Armor Class</strong> ${armorClass} (${escapeHtml(preset.armor)} armor)</p>
        <p class="stat-meta"><strong>Hit Points</strong> ${hitPoints} (${hitDiceCount}d8${modifier(scores.CON) >= 0 ? " + " : " − "}${Math.abs(hitDiceCount * modifier(scores.CON))})</p>
        <p class="stat-meta"><strong>Speed</strong> ${Number(preset.speed)} ft.</p>
        ${initiative}
        <hr class="stat-rule">
        <div class="stat-scores">${Object.entries(scores).map(([key, score]) => `<div><strong>${key}</strong>${score} (${signed(modifier(score))})</div>`).join("")}</div>
        <hr class="stat-rule">
        <p class="stat-meta"><strong>Saving Throws</strong> ${tankRole ? `Str ${signed(modifier(scores.STR) + proficiency)}, Con` : `Dex ${signed(modifier(scores.DEX) + proficiency)}, Wis`} ${signed(modifier(tankRole ? scores.CON : scores.WIS) + proficiency)}</p>
        <p class="stat-meta"><strong>Skills</strong> Intimidation ${signed(modifier(scores.CHA) + proficiency)}, Perception ${signed(modifier(scores.WIS) + proficiency)}</p>
        <p class="stat-meta"><strong>Senses</strong> passive Perception ${10 + modifier(scores.WIS) + proficiency}</p>
        <p class="stat-meta"><strong>Languages</strong> Common and two campaign-appropriate languages</p>
        <p class="stat-meta"><strong>Challenge</strong> CR ${cr} · <strong>Proficiency Bonus</strong> +${proficiency}</p>
        <hr class="stat-rule">
        <h4>Traits</h4>
        <p>${traits.join("</p><p>")}</p>
        <h4>Actions</h4>
        <p><strong>Multiattack.</strong> The ${escapeHtml(member.role.toLowerCase())} makes ${attackCount} weapon ${attackCount === 1 ? "attack" : "attacks"}.</p>
        <p><strong>Signature Weapon.</strong> Melee or Ranged Weapon Attack: ${signed(attackBonus)} to hit, reach 5 ft. or range 60/180 ft., one target. Hit: ${Math.ceil(cr / 3 + 1)}d${damageDie} + ${Math.max(1, modifier(scores[preset.primary]))} damage.</p>
        ${preset.action ? `<p><strong>${escapeHtml(preset.name)} Signature.</strong> ${escapeHtml(preset.action).replaceAll("{dc}", saveDc).replaceAll("{cr}", cr)}</p>` : ""}
        ${magicRole ? `<p><strong>Command the Unseen (Recharge 5–6).</strong> One target within 60 ft. makes a DC ${saveDc} Wisdom saving throw, taking ${Math.max(2, Math.ceil(cr / 2))}d6 psychic damage and becoming disoriented until the end of its next turn on a failure, or half damage on a success.</p>` : `<p><strong>Rally or Ruin (Recharge 5–6).</strong> An ally gains ${cr >= 10 ? "15" : "10"} temporary hit points and can move half its speed, or one foe must succeed on a DC ${saveDc} Wisdom save or lose reactions until the start of this creature's next turn.</p>`}
        <h4>Roleplay Hooks</h4>
        <p><strong>Goal.</strong> ${escapeHtml(member.goals || "Advance the faction's current plan.")}</p>
        <p><strong>Fear.</strong> ${escapeHtml(member.fears || "No known fear.")}</p>
        <p><strong>Secret.</strong> ${escapeHtml(member.notes || "No secret recorded.")}</p>
        ${data.settings.gameSystem === "5.5e" && cr >= 8 ? `<h4>Reactions</h4><p><strong>Bloodied Resolve.</strong> The first time this creature becomes bloodied, it can immediately move up to half its speed without provoking opportunity attacks.</p>` : ""}
        ${legendaryActions}
        ${mythicActions}
      </article>`
  };
}

function combatStagesFor(member) {
  const cr = dangerToLevel(member);
  if (member.combatForm === "transformation") {
    return [
      { name: "Mortal Form", level: Math.max(1, cr - Math.max(2, Math.floor(cr / 4))), trigger: "Hidden Nature", transition: "When this form is reduced to 0 hit points, its true form replaces it and begins with the hit points shown in that stage." },
      { name: "True Form", level: cr, trigger: "Transformation", transition: "This form appears after the mortal disguise is destroyed.", legendaryResistance: cr >= 14 ? 1 : 0, mythic: true }
    ];
  }
  if (member.combatForm === "multistage") {
    const stages = [
      { name: "Stage I: Containment", level: Math.max(1, cr - 3), trigger: "Stage Trigger", transition: "At 0 hit points, this stage collapses and Stage II begins." },
      { name: "Stage II: Unleashed", level: cr, trigger: "Escalation", transition: "This stage begins at the end of the same round in which Stage I is defeated.", legendaryResistance: cr >= 14 ? 1 : 0 }
    ];
    if (cr >= 18) stages.push({ name: "Stage III: Final Dominion", level: Math.min(30, cr + 2), trigger: "Final Form", transition: "This stage replaces Stage II at 0 hit points and renews the creature's legendary actions.", legendaryResistance: 2, mythic: true });
    return stages;
  }
  return [{ level: cr, mythic: true }];
}

function generatedStatBlocksHtml(member) {
  return combatStagesFor(member)
    .map(stage => statBlockFor({ ...member, level: stage.level }, stage).html)
    .join("");
}

function isSafeStatBlockUrl(value) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function customStatBlockHtml(member) {
  if (member.statBlockMode === "custom") {
    return `<article class="statblock-custom">${escapeHtml(member.statBlockCustom || "No custom stat block has been written yet.")}</article>`;
  }
  if (member.statBlockMode === "upload" && member.statBlockUpload) {
    const upload = member.statBlockUpload;
    if (upload.type.startsWith("image/")) {
      return `<article class="statblock-upload"><img src="${escapeHtml(upload.data)}" alt="${escapeHtml(memberDisplayName(member))} stat block"></article>`;
    }
    if (upload.type === "application/pdf") {
      return `<article class="statblock-upload"><iframe src="${escapeHtml(upload.data)}" title="${escapeHtml(upload.name)}"></iframe></article>`;
    }
    return `<article class="statblock-custom">${escapeHtml(upload.text || "This uploaded file cannot be previewed.")}</article>`;
  }
  if (member.statBlockMode === "link") {
    const href = isSafeStatBlockUrl(member.statBlockUrl) ? member.statBlockUrl : "";
    return `<article class="statblock-link"><p class="eyebrow">External stat block</p><p>${href ? escapeHtml(href) : "Add a valid stat block URL in this member's record."}</p>${href ? `<a class="button button-gold" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">Open stat block</a>` : ""}</article>`;
  }
  return generatedStatBlocksHtml(member);
}

function showStatBlock(memberId) {
  const member = data.members.find(item => item.id === memberId);
  if (!member) return;
  const stat = statBlockFor(member);
  document.querySelector("#statblock-title").textContent = memberDisplayName(member);
  document.querySelector("#statblock-system-label").textContent = member.statBlockMode === "generated" ? stat.edition : "Custom combat record";
  document.querySelector("#statblock-content").innerHTML = customStatBlockHtml(member);
  document.querySelector("#statblock-dialog").dataset.memberId = member.id;
  document.querySelector("#statblock-dialog").showModal();
}

function updateStatBlockFields() {
  const mode = document.querySelector("#member-statBlockMode").value;
  document.querySelector("#custom-stat-block-field").hidden = mode !== "custom";
  document.querySelector("#uploaded-stat-block-field").hidden = mode !== "upload";
  document.querySelector("#linked-stat-block-field").hidden = mode !== "link";
  document.querySelector("#member-presetId").closest("label").hidden = mode !== "generated";
}

function renderStatBlockFile() {
  const upload = pendingStatBlockUpload;
  document.querySelector("#statblock-file-label").textContent = upload
    ? upload.name
    : "PNG, JPG, WebP, PDF, or text · 2 MB maximum";
  document.querySelector("#remove-statblock-file").hidden = !upload;
}

async function selectStatBlockFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showToast("Stat block files must be 2 MB or smaller.");
    event.target.value = "";
    return;
  }
  const allowed = ["image/png", "image/jpeg", "image/webp", "application/pdf", "text/plain"];
  if (!allowed.includes(file.type)) {
    showToast("Choose a PNG, JPG, WebP, PDF, or text file.");
    event.target.value = "";
    return;
  }
  try {
    const data = await readFileAsDataUrl(file);
    const text = file.type === "text/plain" ? await file.text() : "";
    pendingStatBlockUpload = { name: file.name, type: file.type, data, text };
    renderStatBlockFile();
  } catch (error) {
    console.error("Could not read stat block upload:", error);
    showToast("That stat block file could not be read.");
    event.target.value = "";
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function renderPortraitPreview(source) {
  const preview = document.querySelector("#member-portrait-preview");
  const placeholder = document.querySelector("#portrait-placeholder");
  const remove = document.querySelector("#remove-portrait");
  preview.hidden = !source;
  placeholder.hidden = Boolean(source);
  remove.hidden = !source;
  if (source) preview.src = source;
  else preview.removeAttribute("src");
}

async function selectPortrait(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("Choose a PNG, JPG, or WebP image.");
    event.target.value = "";
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    showToast("Portraits must be smaller than 8 MB.");
    event.target.value = "";
    return;
  }
  try {
    pendingPortrait = await compressPortrait(file);
    renderPortraitPreview(pendingPortrait);
  } catch (error) {
    console.error("Could not process portrait:", error);
    showToast("That portrait could not be processed.");
  }
}

function compressPortrait(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);
    image.onload = () => {
      const size = 420;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const context = canvas.getContext("2d");
      const sourceSize = Math.min(image.naturalWidth, image.naturalHeight);
      context.drawImage(image, (image.naturalWidth - sourceSize) / 2, (image.naturalHeight - sourceSize) / 2, sourceSize, sourceSize, 0, 0, size, size);
      URL.revokeObjectURL(objectUrl);
      resolve(canvas.toDataURL("image/webp", Number(data.settings.portraitQuality)));
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Invalid image"));
    };
    image.src = objectUrl;
  });
}

function openTimeline(memberId) {
  const member = data.members.find(item => item.id === memberId);
  if (!member) return;
  document.querySelector("#event-member-id").value = member.id;
  document.querySelector("#timeline-title").textContent = memberDisplayName(member);
  document.querySelector("#event-form").reset();
  renderTimeline(member);
  document.querySelector("#timeline-dialog").showModal();
}

function renderTimeline(member) {
  const list = document.querySelector("#timeline-list");
  if (!member.events.length) {
    list.innerHTML = `<p class="timeline-empty">No campaign events recorded yet.</p>`;
    return;
  }
  list.innerHTML = [...member.events].reverse().map(event => `
    <article class="timeline-event">
      <time>${escapeHtml(event.date)}</time>
      <div><h3>${escapeHtml(event.title)} · ${escapeHtml(event.type)}</h3><p>${escapeHtml(event.notes || "")}</p></div>
      <div class="card-actions">
        <button class="text-button" type="button" data-edit-event="${escapeHtml(event.id)}" aria-label="Edit ${escapeHtml(event.title)}">Edit</button>
        <button class="text-button danger-text" type="button" data-delete-event="${escapeHtml(event.id)}" aria-label="Delete ${escapeHtml(event.title)}">Delete</button>
      </div>
    </article>
  `).join("");
}

function saveTimelineEvent(event) {
  event.preventDefault();
  const member = data.members.find(item => item.id === document.querySelector("#event-member-id").value);
  if (!member) return;
  const eventId = document.querySelector("#event-id").value;
  const index = member.events.findIndex(item => item.id === eventId);
  const timelineEvent = {
    id: eventId || uid("event"),
    relationshipId: index >= 0 ? member.events[index].relationshipId : undefined,
    date: document.querySelector("#event-date").value.trim(),
    title: document.querySelector("#event-title").value.trim(),
    type: document.querySelector("#event-type").value,
    notes: document.querySelector("#event-notes").value.trim()
  };
  if (index >= 0) member.events[index] = timelineEvent;
  else member.events.push(timelineEvent);
  saveData(index >= 0 ? "Timeline event updated." : "Timeline event added.");
  document.querySelector("#event-form").reset();
  document.querySelector("#event-id").value = "";
  document.querySelector("#event-form button[type='submit']").textContent = "Add event";
  renderTimeline(member);
}

function editTimelineEvent(eventId) {
  const member = data.members.find(item => item.id === document.querySelector("#event-member-id").value);
  const timelineEvent = member?.events.find(event => event.id === eventId);
  if (!timelineEvent) return;
  document.querySelector("#event-id").value = timelineEvent.id;
  document.querySelector("#event-date").value = timelineEvent.date;
  document.querySelector("#event-title").value = timelineEvent.title;
  document.querySelector("#event-type").value = timelineEvent.type;
  document.querySelector("#event-notes").value = timelineEvent.notes;
  document.querySelector("#event-form button[type='submit']").textContent = "Save event";
  document.querySelector("#event-title").focus();
}

function deleteTimelineEvent(eventId) {
  const member = data.members.find(item => item.id === document.querySelector("#event-member-id").value);
  if (!member) return;
  member.events = member.events.filter(event => event.id !== eventId);
  saveData("Timeline event removed.");
  renderTimeline(member);
}

function renderRelationshipMap() {
  const members = membersInWorld();
  const map = document.querySelector("#relationship-map");
  if (!members.length) {
    map.innerHTML = `<p class="timeline-empty">Add members to a faction in this world to build its relationship map.</p>`;
    return;
  }
  const byId = new Map(members.map(member => [member.id, member]));
  const relationshipLinks = new Map();
  members.forEach(member => {
    (member.links ?? []).forEach(link => {
      if (byId.has(link.targetId) && !relationshipLinks.has(link.id)) {
        relationshipLinks.set(link.id, { ...link, sourceId: member.id });
      }
    });
  });
  const memberCard = member => `<button class="map-node" type="button" data-map-member="${escapeHtml(member.id)}">
    <small>${escapeHtml(member.tier)}</small>
    <strong>${escapeHtml(memberDisplayName(member))}</strong>
    <span>${escapeHtml(member.role)}</span>
    ${member.reportsTo && byId.has(member.reportsTo) ? `<span>↓ Reports to ${escapeHtml(memberDisplayName(byId.get(member.reportsTo)))}</span>` : "<span>Faction authority</span>"}
  </button>`;
  map.innerHTML = organizationsInWorld().map(organization => {
    const factionMembers = members.filter(member => member.organizationId === organization.id);
    if (!factionMembers.length) return "";
    return `<section class="map-faction" aria-label="${escapeHtml(organization.name)}">
      <div class="map-faction-heading"><p class="eyebrow">Faction</p><h3>${escapeHtml(organization.name)}</h3></div>
      ${organization.hierarchyTiers.map((tier, index) => {
        const tierMembers = factionMembers.filter(member => member.tier === tier);
        if (!tierMembers.length) return "";
        return `${index ? `<div class="map-connector" aria-hidden="true">↓</div>` : ""}<section class="map-tier" aria-label="${escapeHtml(tier)}">${tierMembers.map(memberCard).join("")}</section>`;
      }).join("")}
    </section>`;
  }).join("") + `
    <section class="map-network" aria-label="All faction relationships">
      <div class="map-network-heading"><strong>World relationship network</strong><span>${relationshipLinks.size} connections</span></div>
      ${relationshipLinks.size ? `<div class="map-network-links">${[...relationshipLinks.values()].map(link => {
        const source = byId.get(link.sourceId);
        const target = byId.get(link.targetId);
        return `<article class="map-network-link ${link.secret ? "secret" : ""}">
          <span>${escapeHtml(memberDisplayName(source))}</span>
          <strong>${link.secret ? "◈ " : ""}${escapeHtml(link.type)} · ${"◆".repeat(Number(link.strength) || 1)}</strong>
          <span>${escapeHtml(memberDisplayName(target))}</span>
          <small>${escapeHtml(link.notes || "No notes recorded.")}</small>
        </article>`;
      }).join("")}</div>` : `<p class="timeline-empty">No typed relationships recorded yet.</p>`}
    </section>`;
}

function openRelationshipEditor(memberId) {
  const member = data.members.find(item => item.id === memberId);
  if (!member) return;
  document.querySelector("#relationship-editor-title").textContent = `${memberDisplayName(member)}'s relationships`;
  document.querySelector("#relationship-source-id").value = member.id;
  document.querySelector("#relationship-form").reset();
  document.querySelector("#relationship-id").value = "";
  document.querySelector("#relationship-target").innerHTML = membersInWorld()
    .filter(item => item.id !== member.id)
    .map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(memberOptionLabel(item))}</option>`)
    .join("");
  if (!document.querySelector("#relationship-target").options.length) {
    document.querySelector("#relationship-form").hidden = true;
  } else {
    document.querySelector("#relationship-form").hidden = false;
  }
  renderRelationshipList(member);
  document.querySelector("#relationship-editor-dialog").showModal();
}

function renderRelationshipList(member) {
  const list = document.querySelector("#relationship-list");
  if (!(member.links ?? []).length) {
    list.innerHTML = `<p class="timeline-empty">No typed relationships recorded yet. Add allies, rivals, family, debts, or secret allegiances above.</p>`;
    return;
  }
  const byId = new Map(data.members.map(item => [item.id, item]));
  list.innerHTML = member.links.map(link => {
    const target = byId.get(link.targetId);
    return `<article class="relationship-item ${link.secret ? "secret" : ""}">
      <div>
        <h3>${link.secret ? "◈ " : ""}${escapeHtml(link.type)} · ${escapeHtml(target ? memberDisplayName(target) : "Unknown character")}</h3>
        <p class="relationship-strength" aria-label="Strength ${link.strength} out of 5">${"◆".repeat(Number(link.strength))}${"◇".repeat(5 - Number(link.strength))}</p>
        <p>${escapeHtml(link.notes || "No notes recorded.")}</p>
      </div>
      <div class="relationship-actions">
        <button class="text-button" type="button" data-edit-relationship="${escapeHtml(link.id)}">Edit</button>
        <button class="text-button danger-text" type="button" data-delete-relationship="${escapeHtml(link.id)}">Delete</button>
      </div>
    </article>`;
  }).join("");
}

function saveRelationship(event) {
  event.preventDefault();
  const member = data.members.find(item => item.id === document.querySelector("#relationship-source-id").value);
  if (!member) return;
  member.links ??= [];
  const relationshipId = document.querySelector("#relationship-id").value;
  const relationship = {
    id: relationshipId || uid("relationship"),
    targetId: document.querySelector("#relationship-target").value,
    type: document.querySelector("#relationship-type").value,
    strength: Number(document.querySelector("#relationship-strength").value),
    secret: document.querySelector("#relationship-secret").checked,
    notes: document.querySelector("#relationship-notes").value.trim()
  };
  if (relationship.targetId === member.id) return;
  const target = data.members.find(item => item.id === relationship.targetId);
  if (!target || !membersInWorld().some(item => item.id === target.id)) {
    showToast("Relationships can only connect factions inside the same world.");
    return;
  }
  const index = member.links.findIndex(link => link.id === relationshipId);
  const oldTargetId = index >= 0 ? member.links[index].targetId : "";
  if (index >= 0) member.links[index] = relationship;
  else member.links.push(relationship);
  if (oldTargetId && oldTargetId !== relationship.targetId) {
    const oldTarget = data.members.find(item => item.id === oldTargetId);
    if (oldTarget) oldTarget.links = (oldTarget.links ?? []).filter(link => link.id !== relationship.id);
  }
  target.links ??= [];
  const mirrorIndex = target.links.findIndex(link => link.id === relationship.id);
  const mirror = { ...relationship, targetId: member.id };
  if (mirrorIndex >= 0) target.links[mirrorIndex] = mirror;
  else target.links.push(mirror);
  if (index < 0) {
    const date = randomPastDate();
    const title = `${memberDisplayName(member)} and ${memberDisplayName(target)} formed a ${relationship.type.toLowerCase()} bond`;
    [member, target].forEach(owner => {
      owner.events ??= [];
      owner.events.push({ id: uid("event"), relationshipId: relationship.id, date, title, type: "Relationship", notes: relationship.notes });
    });
  } else {
    [member, target, ...(oldTargetId ? [data.members.find(item => item.id === oldTargetId)].filter(Boolean) : [])].forEach(owner => {
      owner.events ??= [];
      owner.events.filter(item => item.relationshipId === relationship.id).forEach(item => {
        item.title = `${memberDisplayName(member)} and ${memberDisplayName(target)} updated their ${relationship.type.toLowerCase()} bond`;
        item.notes = relationship.notes;
        item.type = "Relationship";
      });
    });
  }
  document.querySelector("#relationship-form").reset();
  document.querySelector("#relationship-id").value = "";
  saveData(index >= 0 ? "Relationship updated." : "Relationship added.");
  renderRelationshipList(member);
  renderRoster();
}

function editRelationship(relationshipId) {
  const member = data.members.find(item => item.id === document.querySelector("#relationship-source-id").value);
  const relationship = member?.links.find(link => link.id === relationshipId);
  if (!relationship) return;
  document.querySelector("#relationship-id").value = relationship.id;
  document.querySelector("#relationship-target").value = relationship.targetId;
  document.querySelector("#relationship-type").value = relationship.type;
  document.querySelector("#relationship-strength").value = String(relationship.strength);
  document.querySelector("#relationship-secret").checked = relationship.secret;
  document.querySelector("#relationship-notes").value = relationship.notes;
  document.querySelector("#relationship-target").focus();
}

function deleteRelationship(relationshipId) {
  const member = data.members.find(item => item.id === document.querySelector("#relationship-source-id").value);
  if (!member || !window.confirm("Delete this relationship?")) return;
  const link = member.links.find(item => item.id === relationshipId);
  const target = data.members.find(item => item.id === link?.targetId);
  member.links = member.links.filter(item => item.id !== relationshipId);
  if (target) target.links = (target.links ?? []).filter(item => item.id !== relationshipId);
  saveData("Relationship deleted.");
  renderRelationshipList(member);
  renderRoster();
}

function renderConsequenceCount() {
  const count = currentOrganization()?.consequences.filter(item => !item.resolved).length ?? 0;
  document.querySelector("#consequence-count").textContent = count;
  document.querySelector("#consequence-button").disabled = !currentOrganization();
}

function openConsequences() {
  const consequences = currentOrganization()?.consequences ?? [];
  const list = document.querySelector("#consequence-list");
  if (!consequences.length) {
    list.innerHTML = `<div class="empty-state"><span aria-hidden="true">◇</span><h3>No fallout recorded</h3><p>Consequences will appear when leaders fall, statuses change, or defining relationships are tested.</p></div>`;
  } else {
    list.innerHTML = consequences.map(consequence => `
      <article class="consequence-card ${consequence.severity} ${consequence.resolved ? "resolved" : ""}">
        <div class="consequence-meta"><span>${escapeHtml(consequence.severity)} consequence</span><time>${escapeHtml(new Date(consequence.createdAt).toLocaleDateString())}</time></div>
        <h3>${escapeHtml(consequence.title)}</h3>
        <p>${escapeHtml(consequence.detail)}</p>
        <button class="text-button" type="button" data-resolve-consequence="${escapeHtml(consequence.id)}">${consequence.resolved ? "Reopen" : "Mark resolved"}</button>
      </article>
    `).join("");
  }
  document.querySelector("#consequence-dialog").showModal();
}

function toggleConsequence(consequenceId) {
  const consequence = currentOrganization()?.consequences.find(item => item.id === consequenceId);
  if (!consequence) return;
  consequence.resolved = !consequence.resolved;
  saveData(consequence.resolved ? "Consequence resolved." : "Consequence reopened.");
  document.querySelector("#consequence-dialog").close();
  renderConsequenceCount();
  openConsequences();
}

function campaign() {
  return currentWorld()?.campaign;
}

function campaignDateForDay(dayIndex, calendar = campaign()?.calendar) {
  if (!calendar) return null;
  let monthIndex = calendar.startMonth;
  let year = calendar.startYear;
  let dayIndexInMonth = calendar.startDay - 1;
  let remaining = Number(dayIndex) || 0;
  while (remaining > 0) {
    const remainingInMonth = calendar.months[monthIndex].days - dayIndexInMonth - 1;
    if (remaining <= remainingInMonth) {
      dayIndexInMonth += remaining;
      remaining = 0;
    } else {
      remaining -= remainingInMonth + 1;
      dayIndexInMonth = 0;
      monthIndex += 1;
      if (monthIndex >= calendar.months.length) {
        monthIndex = 0;
        year += 1;
      }
    }
  }
  while (remaining < 0) {
    if (-remaining <= dayIndexInMonth) {
      dayIndexInMonth += remaining;
      remaining = 0;
    } else {
      remaining += dayIndexInMonth + 1;
      monthIndex -= 1;
      if (monthIndex < 0) {
        monthIndex = calendar.months.length - 1;
        year -= 1;
      }
      dayIndexInMonth = calendar.months[monthIndex].days - 1;
    }
  }
  const weekdayIndex = ((Number(dayIndex) % calendar.weekdays.length) + calendar.weekdays.length) % calendar.weekdays.length;
  return {
    day: dayIndexInMonth + 1,
    dayIndexInMonth,
    monthIndex,
    month: calendar.months[monthIndex].name,
    monthDays: calendar.months[monthIndex].days,
    year,
    weekday: calendar.weekdays[weekdayIndex],
    weekdayIndex
  };
}

function campaignDateLabel(dayIndex = campaign()?.currentDay ?? 0, fallback = "") {
  const calendar = campaign()?.calendar;
  const date = campaignDateForDay(dayIndex, calendar);
  if (!date) return fallback || (dayIndex === campaign()?.currentDay ? campaign()?.dateLabel : `Day ${Number(dayIndex) + 1}`);
  const yearText = calendar.yearLabel ? `, ${calendar.yearLabel} ${date.year}` : ` ${date.year}`;
  return `${date.weekday}, ${date.day} ${date.month}${yearText}`;
}

function openCampaignDialog() {
  const world = currentWorld();
  if (!world) return;
  document.querySelector("#campaign-title").textContent = world.name;
  document.querySelector("#campaign-event-form").hidden = true;
  document.querySelector("#scheme-form").hidden = true;
  document.querySelector("#campaign-event-members").innerHTML = membersInWorld()
    .map(member => `<option value="${escapeHtml(member.id)}">${escapeHtml(memberOptionLabel(member))}</option>`)
    .join("");
  document.querySelector("#scheme-owner").innerHTML = `<option value="">Unassigned</option>${membersInWorld()
    .map(member => `<option value="${escapeHtml(member.id)}">${escapeHtml(memberOptionLabel(member))}</option>`)
    .join("")}`;
  renderCampaign();
  if (!document.querySelector("#campaign-dialog").classList.contains("inline-workspace")) {
    document.querySelector("#campaign-dialog").showModal();
  }
}

function renderCampaign() {
  const state = campaign();
  if (!state) return;
  document.querySelector("#campaign-day-number").textContent = state.currentDay + 1;
  document.querySelector("#campaign-date").textContent = campaignDateLabel(state.currentDay);
  document.querySelector("#campaign-days").textContent = `${state.currentDay} ${state.currentDay === 1 ? "day" : "days"}`;
  renderCampaignEvents();
  renderSchemes();
  renderWorldTimeline();
  renderCalendarGrid();
}

function renderCampaignEvents() {
  const state = campaign();
  const byId = new Map(data.members.map(member => [member.id, member]));
  const list = document.querySelector("#campaign-event-list");
  if (!state.events.length) {
    list.innerHTML = `<p class="timeline-empty">No world events recorded. Add a victory, setback, betrayal, or discovery involving any faction.</p>`;
    return;
  }
  list.innerHTML = [...state.events].sort((a, b) => b.day - a.day).map(event => `
    <article class="campaign-event-card">
      <div class="campaign-event-meta"><span>Day ${event.day + 1} · ${escapeHtml(event.type)}</span><time>${escapeHtml(campaignDateLabel(event.day, event.dateLabel))}</time></div>
      <h4>${escapeHtml(event.title)}</h4>
      <p>${escapeHtml(event.notes)}</p>
      ${event.memberIds?.length ? `<p><strong>Involved:</strong> ${event.memberIds.map(id => escapeHtml(byId.has(id) ? memberDisplayName(byId.get(id)) : "Unknown")).join(", ")}</p>` : ""}
      <div class="card-actions">
        <button class="text-button" type="button" data-edit-campaign-event="${escapeHtml(event.id)}">Edit</button>
        <button class="text-button danger-text" type="button" data-delete-campaign-event="${escapeHtml(event.id)}">Delete</button>
      </div>
    </article>
  `).join("");
}

function showCampaignEventForm(campaignEvent = null) {
  document.querySelector("#campaign-event-form").reset();
  document.querySelector("#campaign-event-id").value = campaignEvent?.id ?? "";
  if (campaignEvent) {
    document.querySelector("#campaign-event-title").value = campaignEvent.title;
    document.querySelector("#campaign-event-type").value = campaignEvent.type;
    document.querySelector("#campaign-event-notes").value = campaignEvent.notes;
    document.querySelector("#campaign-event-day").value = campaignEvent.day + 1;
    document.querySelector("#campaign-event-date-label").value = campaignEvent.dateLabel;
    [...document.querySelector("#campaign-event-members").options].forEach(option => {
      option.selected = campaignEvent.memberIds.includes(option.value);
    });
  } else {
    document.querySelector("#campaign-event-day").value = campaign().currentDay + 1;
    document.querySelector("#campaign-event-date-label").value = campaign().calendar ? "" : campaign().dateLabel;
  }
  document.querySelector("#campaign-event-form").hidden = false;
  document.querySelector("#campaign-event-title").focus();
}

function saveCampaignEvent(event) {
  event.preventDefault();
  const state = campaign();
  const id = document.querySelector("#campaign-event-id").value;
  const campaignEvent = {
    id: id || uid("faction-event"),
    day: Number(document.querySelector("#campaign-event-day").value) - 1,
    dateLabel: document.querySelector("#campaign-event-date-label").value.trim() || campaignDateLabel(Number(document.querySelector("#campaign-event-day").value) - 1),
    title: document.querySelector("#campaign-event-title").value.trim(),
    type: document.querySelector("#campaign-event-type").value,
    notes: document.querySelector("#campaign-event-notes").value.trim(),
    memberIds: [...document.querySelector("#campaign-event-members").selectedOptions].map(option => option.value)
  };
  const index = state.events.findIndex(item => item.id === id);
  if (index >= 0) state.events[index] = campaignEvent;
  else state.events.push(campaignEvent);
  syncFactionEventToMemberTimelines(campaignEvent);
  document.querySelector("#campaign-event-form").hidden = true;
  saveData(id ? "World event updated." : "World event recorded.");
  renderCampaign();
}

function syncFactionEventToMemberTimelines(campaignEvent) {
  const campaignEventKey = `faction:${campaignEvent.id}`;
  data.members.forEach(member => {
    const prior = member.events.find(event => event.sourceKey === campaignEventKey);
    const involved = campaignEvent.memberIds.includes(member.id);
    if (!involved) {
      member.events = member.events.filter(event => event.sourceKey !== campaignEventKey);
    } else if (prior) {
      Object.assign(prior, {
        date: `${campaignEvent.dateLabel} (Day ${campaignEvent.day + 1})`,
        title: campaignEvent.title,
        type: campaignEvent.type,
        notes: campaignEvent.notes
      });
    } else {
      member.events.push({
        id: uid("event"),
        sourceKey: campaignEventKey,
        date: `${campaignEvent.dateLabel} (Day ${campaignEvent.day + 1})`,
        title: campaignEvent.title,
        type: campaignEvent.type,
        notes: campaignEvent.notes
      });
    }
  });
}

function deleteCampaignEvent(eventId) {
  if (!window.confirm("Delete this world event and its linked timeline entries?")) return;
  const state = campaign();
  state.events = state.events.filter(event => event.id !== eventId);
  data.members.forEach(member => {
    member.events = member.events.filter(event => event.sourceKey !== `faction:${eventId}`);
  });
  saveData("World event deleted.");
  renderCampaign();
}

function renderSchemes() {
  const state = campaign();
  const byId = new Map(data.members.map(member => [member.id, member]));
  const list = document.querySelector("#scheme-list");
  if (!state.schemes.length) {
    list.innerHTML = `<p class="timeline-empty">No schemes recorded. Add a long-term faction plan with a deadline to keep world pressure visible.</p>`;
    return;
  }
  list.innerHTML = [...state.schemes].sort((a, b) => a.deadlineDay - b.deadlineDay).map(scheme => {
    const remaining = scheme.deadlineDay - state.currentDay;
    const overdue = remaining < 0 && !["Completed", "Failed"].includes(scheme.status);
    const progress = Math.max(0, Math.min(100, ((state.currentDay - scheme.startDay) / Math.max(1, scheme.deadlineDay - scheme.startDay)) * 100));
    return `<article class="scheme-card ${overdue ? "overdue" : ""} ${scheme.status === "Completed" ? "completed" : ""}">
      <div class="scheme-meta"><span>${escapeHtml(scheme.status)}${scheme.ownerId ? ` · ${escapeHtml(byId.has(scheme.ownerId) ? memberDisplayName(byId.get(scheme.ownerId)) : "Missing owner")}` : ""}</span><span>${escapeHtml(campaignDateLabel(scheme.deadlineDay))} · ${remaining < 0 ? `${Math.abs(remaining)} days overdue` : remaining === 0 ? "Due now" : `${remaining} days left`}</span></div>
      <h4>${escapeHtml(scheme.title)}</h4>
      <p><strong>Success:</strong> ${escapeHtml(scheme.success)}</p>
      <p><strong>At risk:</strong> ${escapeHtml(scheme.consequence)}</p>
      <div class="scheme-progress"><span style="width:${progress}%"></span></div>
      <div class="card-actions">
        <button class="text-button" type="button" data-edit-scheme="${escapeHtml(scheme.id)}">Edit</button>
        <button class="text-button danger-text" type="button" data-delete-scheme="${escapeHtml(scheme.id)}">Delete</button>
      </div>
    </article>`;
  }).join("");
}

function showSchemeForm(scheme = null) {
  document.querySelector("#scheme-form").reset();
  document.querySelector("#scheme-id").value = scheme?.id ?? "";
  document.querySelector("#scheme-deadline").min = campaign().currentDay + 1;
  document.querySelector("#scheme-deadline").value = scheme ? scheme.deadlineDay + 1 : campaign().currentDay + 8;
  if (scheme) {
    document.querySelector("#scheme-title").value = scheme.title;
    document.querySelector("#scheme-owner").value = scheme.ownerId;
    document.querySelector("#scheme-status").value = scheme.status;
    document.querySelector("#scheme-success").value = scheme.success;
    document.querySelector("#scheme-consequence").value = scheme.consequence;
  }
  document.querySelector("#scheme-form").hidden = false;
  document.querySelector("#scheme-title").focus();
}

function saveScheme(event) {
  event.preventDefault();
  const state = campaign();
  const id = document.querySelector("#scheme-id").value;
  const previous = state.schemes.find(item => item.id === id);
  const scheme = {
    id: id || uid("scheme"),
    title: document.querySelector("#scheme-title").value.trim(),
    ownerId: document.querySelector("#scheme-owner").value,
    deadlineDay: Number(document.querySelector("#scheme-deadline").value) - 1,
    startDay: previous?.startDay ?? state.currentDay,
    status: document.querySelector("#scheme-status").value,
    success: document.querySelector("#scheme-success").value.trim(),
    consequence: document.querySelector("#scheme-consequence").value.trim(),
    resolvedAt: previous?.resolvedAt ?? null,
    deadlineTriggered: previous?.deadlineTriggered ?? false
  };
  if (["Completed", "Failed"].includes(scheme.status) && !previous?.resolvedAt) resolveScheme(scheme);
  const index = state.schemes.findIndex(item => item.id === id);
  if (index >= 0) state.schemes[index] = scheme;
  else state.schemes.push(scheme);
  document.querySelector("#scheme-form").hidden = true;
  saveData(id ? "Scheme updated." : "Scheme added.");
  renderCampaign();
}

function resolveScheme(scheme) {
  scheme.resolvedAt = new Date().toISOString();
  const owner = data.members.find(member => member.id === scheme.ownerId);
  if (scheme.status === "Failed") {
    addConsequence(
      `Scheme failed: ${scheme.title}`,
      `${scheme.consequence} Review which rivals learned about the plan and what resources the faction lost.`,
      "severe",
      owner ? [owner.id] : []
    );
  }
  if (owner) {
    addCampaignEvent(
      owner,
      `${scheme.status}: ${scheme.title}`,
      scheme.status === "Completed" ? "Victory" : "Setback",
      scheme.status === "Completed" ? scheme.success : scheme.consequence
    );
  }
}

function deleteScheme(schemeId) {
  if (!window.confirm("Delete this scheme? Its campaign events will remain in history.")) return;
  campaign().schemes = campaign().schemes.filter(scheme => scheme.id !== schemeId);
  saveData("Scheme deleted.");
  renderCampaign();
}

function openAdvanceDialog() {
  document.querySelector("#advance-form").reset();
  document.querySelector("#advance-days").value = 1;
  document.querySelector("#advance-date-label").value = "";
  document.querySelector("#advance-date-label").disabled = Boolean(campaign().calendar);
  updateAdvanceDatePreview();
  document.querySelector("#advance-dialog").showModal();
}

function advanceCampaign(event) {
  event.preventDefault();
  const state = campaign();
  const days = Number(document.querySelector("#advance-days").value);
  const previousDay = state.currentDay;
  state.currentDay += days;
  state.dateLabel = state.calendar
    ? campaignDateLabel(state.currentDay)
    : document.querySelector("#advance-date-label").value.trim() || `Day ${state.currentDay + 1}`;

  let dueCount = 0;
  state.schemes.forEach(scheme => {
    const becameDue = !["Completed", "Failed"].includes(scheme.status)
      && !scheme.deadlineTriggered
      && scheme.deadlineDay > previousDay
      && scheme.deadlineDay <= state.currentDay;
    if (!becameDue) return;
    scheme.deadlineTriggered = true;
    dueCount += 1;
    const owner = data.members.find(member => member.id === scheme.ownerId);
    addConsequence(
      `Scheme deadline reached: ${scheme.title}`,
      `Decide whether the faction achieved "${scheme.success}" or suffered: ${scheme.consequence}`,
      "severe",
      owner ? [owner.id] : []
    );
    if (owner) addCampaignEvent(owner, `Deadline reached: ${scheme.title}`, "Faction activity", `Success condition: ${scheme.success} Potential consequence: ${scheme.consequence}`);
  });

  document.querySelector("#advance-dialog").close();
  saveData(`Campaign advanced to ${state.dateLabel}.${dueCount ? ` ${dueCount} scheme ${dueCount === 1 ? "deadline" : "deadlines"} reached.` : ""}`);
  renderCampaign();
  renderConsequenceCount();
}

function renderWorldTimeline() {
  const state = campaign();
  const byId = new Map(data.members.map(member => [member.id, member]));
  const entries = [
    ...state.events.map(event => ({
      day: event.day,
      dateLabel: event.dateLabel,
      kind: "event",
      title: event.title,
      detail: `${event.type}${event.memberIds?.length ? ` · ${event.memberIds.map(id => byId.has(id) ? memberDisplayName(byId.get(id)) : "Unknown").join(", ")}` : ""}. ${event.notes}`
    })),
    ...state.schemes.map(scheme => ({
      day: scheme.deadlineDay,
      dateLabel: campaignDateLabel(scheme.deadlineDay),
      kind: "scheme",
      title: `${scheme.title} · ${scheme.status}`,
      detail: `${scheme.ownerId ? `${byId.has(scheme.ownerId) ? memberDisplayName(byId.get(scheme.ownerId)) : "Unassigned"} · ` : ""}Deadline. ${scheme.success}`
    }))
  ];
  if (!entries.some(entry => entry.kind === "today" && entry.day === state.currentDay)) {
    entries.push({
      day: state.currentDay,
      dateLabel: campaignDateLabel(state.currentDay, state.dateLabel),
      kind: "today",
      title: "Current day",
      detail: "The campaign is currently here."
    });
  }
  entries.sort((a, b) => a.day - b.day || Number(a.kind === "today") - Number(b.kind === "today"));
  const list = document.querySelector("#world-timeline");
  list.innerHTML = entries.map(entry => `
    <article class="world-timeline-item ${entry.kind} ${entry.day < state.currentDay ? "past" : ""}" ${entry.kind === "today" ? 'aria-current="date"' : ""}>
      <time class="world-timeline-date">Day ${entry.day + 1}<br>${escapeHtml(campaignDateLabel(entry.day, entry.dateLabel))}</time>
      <div class="world-timeline-content">
        <span class="world-timeline-kind">${entry.kind === "scheme" ? "Scheme deadline" : entry.kind === "today" ? "Now" : "World event"}</span>
        <h4>${escapeHtml(entry.title)}</h4>
        <p>${escapeHtml(entry.detail)}</p>
      </div>
    </article>
  `).join("");
}

function renderCalendarGrid() {
  const state = campaign();
  const panel = document.querySelector("#campaign-calendar-panel");
  const grid = document.querySelector("#calendar-grid");
  if (!state?.calendar) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  const calendar = state.calendar;
  const current = campaignDateForDay(state.currentDay, calendar);
  const firstOfMonthDay = state.currentDay - current.dayIndexInMonth;
  const firstDate = campaignDateForDay(firstOfMonthDay, calendar);
  const eventDays = new Set(state.events
    .filter(event => {
      const date = campaignDateForDay(event.day, calendar);
      return date.year === current.year && date.monthIndex === current.monthIndex;
    })
    .map(event => campaignDateForDay(event.day, calendar).day));
  state.schemes.forEach(scheme => {
    const date = campaignDateForDay(scheme.deadlineDay, calendar);
    if (date.year === current.year && date.monthIndex === current.monthIndex) eventDays.add(date.day);
  });
  grid.style.gridTemplateColumns = `repeat(${calendar.weekdays.length}, minmax(38px, 1fr))`;
  grid.innerHTML = `
    ${calendar.weekdays.map(day => `<div class="calendar-weekday">${escapeHtml(day.slice(0, 3))}</div>`).join("")}
    ${Array.from({ length: firstDate.weekdayIndex }, () => `<div class="calendar-cell outside" aria-hidden="true"></div>`).join("")}
    ${Array.from({ length: current.monthDays }, (_, index) => {
      const day = index + 1;
      const classes = [day === current.day ? "today" : "", eventDays.has(day) ? "has-event" : ""].filter(Boolean).join(" ");
      return `<div class="calendar-cell ${classes}" ${day === current.day ? 'aria-current="date"' : ""}><strong>${day}</strong>${eventDays.has(day) ? `<small>Event</small>` : ""}</div>`;
    }).join("")}
  `;
  document.querySelector("#calendar-preview-title").textContent = `${current.month}, ${calendar.yearLabel} ${current.year}`;
  document.querySelector("#calendar-preview-summary").textContent = `${calendar.name} · ${calendar.weekdays.length}-day week · ${calendar.months.length} months`;
}

function parseCalendarMonths() {
  return document.querySelector("#calendar-months").value
    .split("\n")
    .map(line => {
      const [name, days] = line.split("|").map(value => value.trim());
      return { name, days: Math.floor(Number(days)) };
    })
    .filter(month => month.name && month.days > 0);
}

function parseCalendarWeekdays() {
  return document.querySelector("#calendar-weekdays").value
    .split("\n")
    .map(day => day.trim())
    .filter(Boolean);
}

function populateCalendarStartMonth(selectedIndex = 0) {
  const months = parseCalendarMonths();
  const select = document.querySelector("#calendar-start-month");
  select.innerHTML = months.map((month, index) => `<option value="${index}">${escapeHtml(month.name)} · ${month.days} days</option>`).join("");
  select.value = String(Math.max(0, Math.min(months.length - 1, Number(selectedIndex) || 0)));
  updateCalendarDefinitionPreview();
}

function updateCalendarDefinitionPreview() {
  const months = parseCalendarMonths();
  const weekdays = parseCalendarWeekdays();
  const selectedMonth = Number(document.querySelector("#calendar-start-month").value) || 0;
  const month = months[selectedMonth];
  const dayInput = document.querySelector("#calendar-start-day");
  dayInput.max = month?.days || 1;
  dayInput.value = Math.max(1, Math.min(month?.days || 1, Number(dayInput.value) || 1));
  const preview = normalizeCalendar({
    name: document.querySelector("#calendar-name").value.trim(),
    startYear: document.querySelector("#calendar-start-year").value,
    yearLabel: document.querySelector("#calendar-year-label").value.trim(),
    startMonth: selectedMonth,
    startDay: dayInput.value,
    months,
    weekdays
  });
  document.querySelector("#calendar-definition-preview").textContent = preview
    ? campaignDateLabelForCalendar(0, preview)
    : "Enter valid months and weekdays";
  document.querySelector("#calendar-month-count").textContent = `${months.length} ${months.length === 1 ? "month" : "months"}`;
  document.querySelector("#calendar-week-count").textContent = `${weekdays.length}-day week`;
  document.querySelector("#calendar-year-length").textContent = `${months.reduce((sum, item) => sum + item.days, 0)} days per year`;
}

function campaignDateLabelForCalendar(dayIndex, calendar) {
  const date = campaignDateForDay(dayIndex, calendar);
  if (!date) return "";
  return `${date.weekday}, ${date.day} ${date.month}${calendar.yearLabel ? `, ${calendar.yearLabel} ${date.year}` : ` ${date.year}`}`;
}

function openCalendarEditor() {
  const calendar = campaign()?.calendar;
  if (calendar) {
    document.querySelector("#calendar-name").value = calendar.name;
    document.querySelector("#calendar-start-year").value = calendar.startYear;
    document.querySelector("#calendar-year-label").value = calendar.yearLabel;
    document.querySelector("#calendar-start-day").value = calendar.startDay;
    document.querySelector("#calendar-weekdays").value = calendar.weekdays.join("\n");
    document.querySelector("#calendar-months").value = calendar.months.map(month => `${month.name} | ${month.days}`).join("\n");
    populateCalendarStartMonth(calendar.startMonth);
  } else {
    document.querySelector("#calendar-form").reset();
    populateCalendarStartMonth(0);
  }
  document.querySelector("#calendar-dialog").showModal();
}

function saveCalendar(event) {
  event.preventDefault();
  const months = parseCalendarMonths();
  const weekdays = parseCalendarWeekdays();
  if (!months.length || !weekdays.length) {
    showToast("Add at least one valid month and weekday.");
    return;
  }
  const calendar = normalizeCalendar({
    name: document.querySelector("#calendar-name").value.trim(),
    startYear: document.querySelector("#calendar-start-year").value,
    yearLabel: document.querySelector("#calendar-year-label").value.trim(),
    startMonth: document.querySelector("#calendar-start-month").value,
    startDay: document.querySelector("#calendar-start-day").value,
    months,
    weekdays
  });
  campaign().calendar = calendar;
  campaign().dateLabel = campaignDateLabel();
  if (!document.querySelector("#calendar-dialog").classList.contains("inline-workspace")) {
    document.querySelector("#calendar-dialog").close();
  }
  saveData(`${calendar.name} calendar saved.`);
  renderCampaign();
}

function updateAdvanceDatePreview() {
  const dayIndex = campaign().currentDay + Math.max(0, Number(document.querySelector("#advance-days").value) || 0);
  document.querySelector("#advance-date-preview").textContent = campaignDateLabel(dayIndex);
}

function openRelationshipMap() {
  renderRelationshipMap();
  if (!document.querySelector("#relationship-dialog").classList.contains("inline-workspace")) {
    document.querySelector("#relationship-dialog").showModal();
  }
}

function openSettings() {
  document.querySelector("#game-system").value = data.settings.gameSystem;
  document.querySelector("#party-level").value = data.settings.partyLevel;
  document.querySelector("#party-size").value = data.settings.partySize;
  document.querySelector("#portrait-quality").value = String(data.settings.portraitQuality);
  document.querySelector("#high-contrast").checked = Boolean(data.settings.highContrast);
  document.querySelector("#reduce-motion").checked = Boolean(data.settings.reduceMotion);
  if (!document.querySelector("#settings-dialog").classList.contains("inline-workspace")) {
    document.querySelector("#settings-dialog").showModal();
  }
}

function saveSettings(event) {
  event.preventDefault();
  data.settings = {
    gameSystem: document.querySelector("#game-system").value,
    partyLevel: Number(document.querySelector("#party-level").value),
    partySize: Number(document.querySelector("#party-size").value),
    portraitQuality: Number(document.querySelector("#portrait-quality").value),
    highContrast: document.querySelector("#high-contrast").checked,
    reduceMotion: document.querySelector("#reduce-motion").checked
  };
  saveData("Settings saved.");
  applyDisplaySettings();
  if (!document.querySelector("#settings-dialog").classList.contains("inline-workspace")) {
    document.querySelector("#settings-dialog").close();
  }
  render();
}

function openEncounterBuilder(encounterId = null) {
  const organization = currentOrganization();
  if (!organization) return;
  organization.encounters ??= [];
  renderEncounterMemberOptions();
  renderSavedEncounters();
  resetEncounterForm(encounterId ? organization.encounters.find(item => item.id === encounterId) : null);
  if (!document.querySelector("#encounter-dialog").classList.contains("inline-workspace")) {
    document.querySelector("#encounter-dialog").showModal();
  }
}

function renderEncounterMemberOptions(selectedIds = []) {
  document.querySelector("#encounter-member-options").innerHTML = membersInWorld().map(member => `
    <label class="encounter-member-option">
      <input type="checkbox" value="${escapeHtml(member.id)}" ${selectedIds.includes(member.id) ? "checked" : ""}>
      <span><strong>${escapeHtml(memberDisplayName(member))}</strong><small>${escapeHtml(memberOptionLabel(member))} · CR ${dangerToLevel(member)} · ${escapeHtml(member.status)}</small></span>
    </label>
  `).join("");
}

function selectedEncounterMemberIds() {
  return [...document.querySelectorAll("#encounter-member-options input:checked")].map(input => input.value);
}

function resetEncounterForm(encounter = null) {
  document.querySelector("#encounter-form").reset();
  document.querySelector("#encounter-id").value = encounter?.id ?? "";
  document.querySelector("#encounter-name").value = encounter?.name ?? "";
  document.querySelector("#encounter-location").value = encounter?.location ?? "";
  document.querySelector("#encounter-type").value = encounter?.type ?? "Combat";
  document.querySelector("#encounter-objective").value = encounter?.objective ?? "";
  document.querySelector("#encounter-notes").value = encounter?.notes ?? "";
  renderEncounterMemberOptions(encounter?.memberIds ?? []);
  updateEncounterMetrics();
}

function encounterAssessment(memberIds = selectedEncounterMemberIds()) {
  const selected = data.members.filter(member => memberIds.includes(member.id));
  const effectiveCr = selected.reduce((sum, member) => sum + dangerToLevel(member), 0);
  const partyBudget = data.settings.partyLevel * data.settings.partySize;
  const ratio = partyBudget ? effectiveCr / partyBudget : 0;
  let difficulty = "No combatants";
  if (selected.length) {
    if (ratio < 0.45) difficulty = "Easy";
    else if (ratio < 0.8) difficulty = "Standard";
    else if (ratio < 1.25) difficulty = "Hard";
    else difficulty = "Deadly";
  }
  return { selected, effectiveCr, partyBudget, ratio, difficulty };
}

function updateEncounterMetrics() {
  const assessment = encounterAssessment();
  document.querySelector("#encounter-metrics").innerHTML = `
    <p class="eyebrow">Current assessment</p>
    <h3 class="encounter-difficulty">${assessment.difficulty}</h3>
    <div class="metric-row"><span>Participants</span><strong>${assessment.selected.length}</strong></div>
    <div class="metric-row"><span>Combined CR</span><strong>${assessment.effectiveCr}</strong></div>
    <div class="metric-row"><span>Party budget</span><strong>${assessment.partyBudget}</strong></div>
    <div class="metric-row"><span>Pressure ratio</span><strong>${Math.round(assessment.ratio * 100)}%</strong></div>
    <p>${assessment.selected.length
      ? `Designed for ${data.settings.partySize} players at level ${data.settings.partyLevel}. Terrain, reinforcements, surprise, and objectives can change the true difficulty.`
      : "Select at least one roster member to assess this encounter."}</p>
  `;
}

function saveEncounter(event) {
  event.preventDefault();
  const organization = currentOrganization();
  organization.encounters ??= [];
  const id = document.querySelector("#encounter-id").value;
  const encounter = {
    id: id || uid("encounter"),
    name: document.querySelector("#encounter-name").value.trim(),
    location: document.querySelector("#encounter-location").value.trim(),
    type: document.querySelector("#encounter-type").value,
    objective: document.querySelector("#encounter-objective").value.trim(),
    notes: document.querySelector("#encounter-notes").value.trim(),
    memberIds: selectedEncounterMemberIds(),
    updatedAt: new Date().toISOString()
  };
  if (!encounter.memberIds.length) {
    showToast("Select at least one participant.");
    return;
  }
  const index = organization.encounters.findIndex(item => item.id === id);
  if (index >= 0) organization.encounters[index] = encounter;
  else organization.encounters.push(encounter);
  document.querySelector("#encounter-id").value = encounter.id;
  saveData(id ? "Encounter updated." : "Encounter saved.");
  renderSavedEncounters();
}

function renderSavedEncounters() {
  const encounters = currentOrganization()?.encounters ?? [];
  const selectedId = document.querySelector("#encounter-id").value;
  document.querySelector("#saved-encounter-count").textContent = encounters.length;
  document.querySelector("#saved-encounter-list").innerHTML = encounters.length
    ? encounters.map(encounter => `
      <article class="saved-encounter ${encounter.id === selectedId ? "active" : ""}">
        <div><h4>${escapeHtml(encounter.name)}</h4><p>${encounter.memberIds.length} participants · ${escapeHtml(encounter.type)}${encounter.location ? ` · ${escapeHtml(encounter.location)}` : ""}</p></div>
        <div class="saved-encounter-actions">
          <button class="text-button" type="button" data-load-encounter="${escapeHtml(encounter.id)}">Open</button>
          <button class="text-button danger-text" type="button" data-delete-encounter="${escapeHtml(encounter.id)}">Delete</button>
        </div>
      </article>
    `).join("")
    : `<p class="timeline-empty">No saved encounters owned by this faction.</p>`;
}

function deleteEncounter(encounterId) {
  if (!window.confirm("Delete this encounter?")) return;
  const organization = currentOrganization();
  organization.encounters = organization.encounters.filter(item => item.id !== encounterId);
  if (document.querySelector("#encounter-id").value === encounterId) resetEncounterForm();
  saveData("Encounter deleted.");
  renderSavedEncounters();
}

function currentEncounterDraft() {
  return {
    name: document.querySelector("#encounter-name").value.trim() || "Untitled Encounter",
    location: document.querySelector("#encounter-location").value.trim(),
    type: document.querySelector("#encounter-type").value,
    objective: document.querySelector("#encounter-objective").value.trim(),
    notes: document.querySelector("#encounter-notes").value.trim(),
    memberIds: selectedEncounterMemberIds()
  };
}

function printEncounterSheet() {
  const encounter = currentEncounterDraft();
  if (!encounter.memberIds.length) {
    showToast("Select at least one participant before printing.");
    return;
  }
  const assessment = encounterAssessment(encounter.memberIds);
  const html = `<section class="encounter-print">
    <h1>${escapeHtml(encounter.name)}</h1>
    <p><strong>${escapeHtml(currentWorld().name)}</strong>${encounter.location ? ` · ${escapeHtml(encounter.location)}` : ""} · ${escapeHtml(encounter.type)}</p>
    <div class="encounter-print-summary">
      <div><strong>${assessment.difficulty}</strong><br>Difficulty</div>
      <div><strong>${data.settings.partySize} at level ${data.settings.partyLevel}</strong><br>Party</div>
      <div><strong>CR ${assessment.effectiveCr}</strong><br>Combined threat</div>
    </div>
    <p><strong>Objective:</strong> ${escapeHtml(encounter.objective || "No objective recorded.")}</p>
    <p><strong>GM notes:</strong> ${escapeHtml(encounter.notes || "No special notes recorded.")}</p>
    ${assessment.selected.map(member => `<section class="encounter-participant"><h2>${escapeHtml(memberDisplayName(member))}</h2><p>${escapeHtml(member.role)} · CR ${dangerToLevel(member)} · ${escapeHtml(member.tier)}</p><p><strong>Goal:</strong> ${escapeHtml(member.goals)}</p><p><strong>Fear:</strong> ${escapeHtml(member.fears)}</p><p><strong>Weakness:</strong> ${escapeHtml(member.weaknesses)}</p>${customStatBlockHtml(member)}</section>`).join("")}
  </section>`;
  printHtml(html);
}

function printEncounterHandout() {
  const encounter = currentEncounterDraft();
  if (!encounter.memberIds.length) {
    showToast("Select at least one participant before printing.");
    return;
  }
  const members = data.members.filter(member => encounter.memberIds.includes(member.id));
  const visibleNames = members.map(member => escapeHtml(memberDisplayName(member))).join(", ");
  const html = `<section class="player-handout">
    <h1>${escapeHtml(encounter.name)}</h1>
    <div class="handout-box">
      <p><strong>Location:</strong> ${escapeHtml(encounter.location || "Undisclosed")}</p>
      <p><strong>Situation:</strong> ${escapeHtml(encounter.objective || "A dangerous situation develops.")}</p>
      <p><strong>Known figures:</strong> ${visibleNames || "Unknown"}</p>
      <p><strong>World:</strong> ${escapeHtml(currentWorld().name)}</p>
    </div>
    <h2>What the players know</h2>
    ${members.map(member => `<section class="handout-box"><h3>${escapeHtml(memberDisplayName(member))}</h3><p>${escapeHtml(member.role)} · ${escapeHtml(member.origin)}</p><p><strong>Public goals:</strong> ${escapeHtml(member.goals)}</p><p><strong>Visible presence:</strong> ${escapeHtml(member.strengths)}</p></section>`).join("")}
  </section>`;
  printHtml(html);
}

function applyDisplaySettings() {
  document.documentElement.classList.toggle("high-contrast", Boolean(data.settings.highContrast));
  document.documentElement.classList.toggle("reduce-motion", Boolean(data.settings.reduceMotion));
}

function moveMemberByKeyboard(memberId, direction) {
  const member = data.members.find(item => item.id === memberId);
  if (!member) return;
  const tiers = hierarchyTiers();
  const currentIndex = tiers.indexOf(member.tier);
  const nextIndex = Math.max(0, Math.min(tiers.length - 1, currentIndex + direction));
  if (nextIndex === currentIndex) {
    showToast(direction < 0 ? "This member is already in the highest row." : "This member is already in the lowest row.");
    return;
  }
  moveMemberToTier(memberId, tiers[nextIndex]);
  requestAnimationFrame(() => document.querySelector(`[data-member-id="${CSS.escape(memberId)}"]`)?.focus());
}

function changeSuperiorByKeyboard(memberId, assign) {
  const member = data.members.find(item => item.id === memberId);
  if (!member) return;
  if (!assign) {
    member.reportsTo = "";
    saveData(`${memberDisplayName(member)} is now independent.`);
    renderRoster();
    renderSelectedMember();
    requestAnimationFrame(() => document.querySelector(`[data-member-id="${CSS.escape(memberId)}"]`)?.focus());
    return;
  }
  const superior = selectedMember();
  if (!superior || superior.id === member.id) {
    showToast("Select the intended superior first, then focus the subordinate and press Alt+Left Arrow.");
    return;
  }
  assignSuperior(member.id, superior.id);
  requestAnimationFrame(() => document.querySelector(`[data-member-id="${CSS.escape(memberId)}"]`)?.focus());
}

function exportData() {
  const payload = {
    format: "nemesis-forge-backup",
    version: 3,
    exportedAt: new Date().toISOString(),
    data
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  downloadBlob(blob, `nemesis-forge-${new Date().toISOString().slice(0, 10)}.json`);
  showToast("Backup exported.");
}

function downloadBlob(blob, filename) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.style.display = "none";
  document.body.append(link);
  link.click();
  window.setTimeout(() => {
    URL.revokeObjectURL(link.href);
    link.remove();
  }, 1000);
}

async function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const imported = parsed.format === "nemesis-forge-backup" ? parsed.data : parsed;
    if (!Array.isArray(imported?.organizations) || !Array.isArray(imported?.members)) throw new Error("Not a Nemesis Forge backup");
    if (!window.confirm("Import this backup and replace all current Nemesis Forge data?")) return;
    data = normalizeData(imported);
    saveData("Backup imported.");
    document.querySelector("#settings-dialog").close();
    render();
  } catch (error) {
    console.error("Could not import backup:", error);
    showToast("That file is not a valid Nemesis Forge backup.");
  } finally {
    event.target.value = "";
  }
}

function printMember(memberId) {
  const member = data.members.find(item => item.id === memberId);
  if (!member) return;
  printHtml(`  <section class="print-dossier">${customStatBlockHtml(member)}<hr><h2>Campaign dossier</h2><p><strong>Strengths:</strong> ${escapeHtml(member.strengths)}</p><p><strong>Weaknesses:</strong> ${escapeHtml(member.weaknesses)}</p><p><strong>Relationships:</strong> ${escapeHtml(member.relationships)}</p></section>`);
}

function printFaction() {
  const organization = currentOrganization();
  if (!organization) return;
  const members = membersInOrganization();
  const dossier = `
    <section class="print-dossier">
      <h1>${escapeHtml(organization.name)}</h1>
      <p>${escapeHtml(organization.description)}</p>
      ${members.map(member => `${customStatBlockHtml(member)}`).join("")}
    </section>`;
  printHtml(dossier);
}

function printHtml(html) {
  const output = document.createElement("div");
  output.id = "print-output";
  output.className = "print-area";
  output.innerHTML = html;
  document.body.append(output);
  document.querySelectorAll("dialog[open]").forEach(dialog => dialog.close());
  const cleanup = () => {
    output.remove();
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  window.print();
}

async function downloadToken() {
  const member = data.members.find(item => item.id === document.querySelector("#statblock-dialog").dataset.memberId);
  if (!member) return;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  context.fillStyle = "#17151c";
  context.beginPath();
  context.arc(256, 256, 250, 0, Math.PI * 2);
  context.fill();
  context.lineWidth = 12;
  context.strokeStyle = "#d6a84f";
  context.stroke();
  if (member.portrait) {
    const image = await loadImage(member.portrait);
    context.save();
    context.beginPath();
    context.arc(256, 256, 240, 0, Math.PI * 2);
    context.clip();
    context.drawImage(image, 16, 16, 480, 480);
    context.restore();
  } else {
    context.fillStyle = "#b83a4b";
    context.font = "bold 160px Georgia";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(memberDisplayName(member).split(" ").filter(word => !/^(the|of)$/i.test(word)).map(word => word[0]).slice(0, 2).join(""), 256, 252);
  }
  context.fillStyle = "rgba(23, 21, 28, 0.86)";
  context.fillRect(75, 405, 362, 55);
  context.fillStyle = "#f4ebdd";
  context.font = "bold 28px Georgia";
  context.textAlign = "center";
  context.fillText(memberDisplayName(member), 256, 438, 330);
  canvas.toBlob(blob => {
    if (blob) downloadBlob(blob, `${memberDisplayName(member).toLowerCase().replace(/[^a-z0-9]+/g, "-")}-token.png`);
  }, "image/png");
}

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

function tourTarget() {
  return tourSteps[tourIndex]?.selector ? document.querySelector(tourSteps[tourIndex].selector) : null;
}

function positionTourStep() {
  const overlay = document.querySelector("#tour-overlay");
  const spotlight = document.querySelector("#tour-spotlight");
  const card = document.querySelector("#tour-card");
  if (overlay.hidden) return;
  const target = tourTarget();
  const padding = 8;
  if (!target) {
    spotlight.hidden = true;
    card.style.left = "50%";
    card.style.top = "50%";
    card.style.transform = "translate(-50%, -50%)";
    return;
  }

  const rect = target.getBoundingClientRect();
  spotlight.hidden = false;
  spotlight.style.left = `${Math.max(6, rect.left - padding)}px`;
  spotlight.style.top = `${Math.max(6, rect.top - padding)}px`;
  spotlight.style.width = `${Math.min(window.innerWidth - 12, rect.width + padding * 2)}px`;
  spotlight.style.height = `${Math.min(window.innerHeight - 12, rect.height + padding * 2)}px`;

  const cardRect = card.getBoundingClientRect();
  const gap = 18;
  let left = rect.left + rect.width / 2 - cardRect.width / 2;
  let top = rect.bottom + gap;
  if (top + cardRect.height > window.innerHeight - 12) top = rect.top - cardRect.height - gap;
  if (top < 12) {
    left = rect.right + gap;
    top = Math.max(12, rect.top);
  }
  if (left + cardRect.width > window.innerWidth - 12) left = window.innerWidth - cardRect.width - 12;
  card.style.left = `${Math.max(12, left)}px`;
  card.style.top = `${Math.min(window.innerHeight - cardRect.height - 12, Math.max(12, top))}px`;
  card.style.transform = "none";
}

function showTourStep(index) {
  tourIndex = Math.max(0, Math.min(tourSteps.length - 1, index));
  const step = tourSteps[tourIndex];
  step.prepare?.();
  document.querySelector("#tour-title").textContent = step.title;
  document.querySelector("#tour-copy").textContent = step.copy;
  document.querySelector("#tour-progress").textContent = `Quick tour · ${tourIndex + 1} of ${tourSteps.length}`;
  document.querySelector("#tour-announcement").textContent = `${step.title}. Step ${tourIndex + 1} of ${tourSteps.length}.`;
  document.querySelector("#tour-back").disabled = tourIndex === 0;
  document.querySelector("#tour-next").textContent = tourIndex === tourSteps.length - 1 ? "Finish" : "Next";
  document.querySelectorAll(".tour-target").forEach(element => element.classList.remove("tour-target"));
  const target = tourTarget();
  if (target) {
    target.classList.add("tour-target");
    target.scrollIntoView({ block: "center", inline: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  window.setTimeout(positionTourStep, 180);
}

function prefersReducedMotion() {
  return Boolean(data.settings.reduceMotion)
    || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function startTour() {
  tourPreviousFocus = document.activeElement;
  const overlay = document.querySelector("#tour-overlay");
  setTourPageInert(true);
  overlay.hidden = false;
  document.body.classList.add("tour-open");
  showTourStep(0);
  window.setTimeout(() => document.querySelector("#tour-next").focus(), 0);
}

function setTourPageInert(inert) {
  document.querySelectorAll(".site-header, .app-shell, footer, .history-toolbar")
    .forEach(element => {
      element.inert = inert;
      if (inert) element.setAttribute("aria-hidden", "true");
      else element.removeAttribute("aria-hidden");
    });
}

function endTour(completed = false) {
  document.querySelector("#tour-overlay").hidden = true;
  document.body.classList.remove("tour-open");
  setTourPageInert(false);
  document.querySelectorAll(".tour-target").forEach(element => element.classList.remove("tour-target"));
  try {
    localStorage.setItem(TOUR_STORAGE_KEY, "1");
  } catch (error) {
    console.warn("Could not remember tour preference:", error);
  }
  if (tourPreviousFocus instanceof HTMLElement) tourPreviousFocus.focus();
  tourPreviousFocus = null;
  if (completed) showToast("Tour complete. Reopen it anytime from the site guide.");
}

elements.organizationSelect.addEventListener("change", event => {
  data.selectedOrganizationId = event.target.value;
  data.selectedMemberId = membersInOrganization()[0]?.id ?? null;
  clearFilters();
  saveData();
  render();
});

elements.worldSelect.addEventListener("change", event => {
  data.selectedWorldId = event.target.value;
  data.selectedOrganizationId = organizationsInWorld()[0]?.id ?? null;
  data.selectedMemberId = membersInOrganization()[0]?.id ?? null;
  clearFilters();
  saveData();
  render();
});

elements.roster.addEventListener("click", event => {
  if (event.target.closest("[data-manage-tiers]")) {
    openTierManager();
    return;
  }
  const card = event.target.closest("[data-member-id]");
  if (!card) return;
  data.selectedMemberId = card.dataset.memberId;
  saveData();
  renderRoster();
  renderSelectedMember();
});

elements.roster.addEventListener("keydown", event => {
  const card = event.target.closest("[data-member-id]");
  if (!card) return;
  if (event.altKey && event.key === "ArrowUp") {
    event.preventDefault();
    moveMemberByKeyboard(card.dataset.memberId, -1);
  } else if (event.altKey && event.key === "ArrowDown") {
    event.preventDefault();
    moveMemberByKeyboard(card.dataset.memberId, 1);
  } else if (event.altKey && event.key === "ArrowLeft") {
    event.preventDefault();
    changeSuperiorByKeyboard(card.dataset.memberId, true);
  } else if (event.altKey && event.key === "ArrowRight") {
    event.preventDefault();
    changeSuperiorByKeyboard(card.dataset.memberId, false);
  }
});

elements.roster.addEventListener("dragstart", event => {
  const card = event.target.closest("[data-member-id]");
  if (!card) return;
  draggedMemberId = card.dataset.memberId;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", draggedMemberId);
  requestAnimationFrame(() => card.classList.add("dragging"));
});

elements.roster.addEventListener("dragover", event => {
  if (!draggedMemberId) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  document.querySelectorAll(".drag-over, .card-drop-target").forEach(element => element.classList.remove("drag-over", "card-drop-target"));
  const targetCard = event.target.closest("[data-member-id]");
  if (targetCard && targetCard.dataset.memberId !== draggedMemberId) {
    targetCard.classList.add("card-drop-target");
  } else {
    event.target.closest("[data-tier-target], [data-tier]")?.closest("[data-tier]")?.classList.add("drag-over");
  }
});

elements.roster.addEventListener("drop", event => {
  if (!draggedMemberId) return;
  event.preventDefault();
  const targetCard = event.target.closest("[data-member-id]");
  if (targetCard && targetCard.dataset.memberId !== draggedMemberId) {
    assignSuperior(draggedMemberId, targetCard.dataset.memberId);
  } else {
    const tier = event.target.closest("[data-tier-target]")?.dataset.tierTarget
      ?? event.target.closest("[data-tier]")?.dataset.tier;
    if (tier) moveMemberToTier(draggedMemberId, tier);
  }
  draggedMemberId = null;
  document.querySelectorAll(".dragging, .drag-over, .card-drop-target").forEach(element => element.classList.remove("dragging", "drag-over", "card-drop-target"));
});

elements.roster.addEventListener("dragend", () => {
  draggedMemberId = null;
  document.querySelectorAll(".dragging, .drag-over, .card-drop-target").forEach(element => element.classList.remove("dragging", "drag-over", "card-drop-target"));
});

elements.memberDetail.addEventListener("click", event => {
  const editButton = event.target.closest("[data-edit-member]");
  const statButton = event.target.closest("[data-statblock-member]");
  const timelineButton = event.target.closest("[data-timeline-member]");
  const relationsButton = event.target.closest("[data-relations-member]");
  const deleteButton = event.target.closest("[data-delete-member]");
  if (event.target.closest("[data-empty-add]")) {
    if (currentOrganization()) openMemberDialog();
    else if (currentWorld()) openOrganizationDialog();
    else openWorldDialog();
  }
  if (editButton) openMemberDialog(data.members.find(member => member.id === editButton.dataset.editMember));
  if (statButton) showStatBlock(statButton.dataset.statblockMember);
  if (timelineButton) openTimeline(timelineButton.dataset.timelineMember);
  if (relationsButton) openRelationshipEditor(relationsButton.dataset.relationsMember);
  if (deleteButton) deleteMember(deleteButton.dataset.deleteMember);
});

[elements.search, elements.roleFilter, elements.statusFilter].forEach(control => control.addEventListener("input", renderRoster));
document.querySelector("#clear-filters").addEventListener("click", () => { clearFilters(); renderRoster(); });
document.querySelector("#generate-member").addEventListener("click", generateMember);
document.querySelector("#add-member").addEventListener("click", () => openMemberDialog());
document.querySelector("#add-world").addEventListener("click", () => openWorldDialog());
document.querySelector("#edit-world").addEventListener("click", () => openWorldDialog(currentWorld()));
document.querySelector("#delete-world").addEventListener("click", deleteWorld);
elements.worldForm.addEventListener("submit", saveWorld);
document.querySelector("#add-organization").addEventListener("click", () => openOrganizationDialog());
document.querySelector("#edit-organization").addEventListener("click", () => openOrganizationDialog(currentOrganization()));
document.querySelector("#delete-organization").addEventListener("click", deleteOrganization);
elements.memberForm.addEventListener("submit", saveMember);
document.querySelector("#member-name").addEventListener("input", updateMemberIdentityPreview);
document.querySelector("#member-title").addEventListener("input", updateMemberIdentityPreview);
document.querySelector("#member-tier").addEventListener("change", () => {
  const memberId = document.querySelector("#member-id").value;
  document.querySelector("#member-level").value = challengeRatingForTier(
    currentOrganization(),
    document.querySelector("#member-tier").value,
    memberId
  );
});
document.querySelector("#member-name").addEventListener("change", () => {
  const selected = catalogs().names.map(parseNameOption).find(option => option.name.toLowerCase() === document.querySelector("#member-name").value.trim().toLowerCase());
  if (selected) document.querySelector("#member-gender").value = selected.gender;
  updateMemberIdentityPreview();
});
document.querySelector("#member-title").addEventListener("change", () => {
  const selected = catalogs().titles.map(parseTitleOption).find(option => option.title.toLowerCase() === document.querySelector("#member-title").value.trim().toLowerCase());
  if (selected) {
    document.querySelector("#member-titleFeatureType").value = selected.titleFeatureType;
    document.querySelector("#member-titleFeature").value = selected.titleFeature;
  }
  updateMemberIdentityPreview();
});
elements.organizationForm.addEventListener("submit", saveOrganization);
document.querySelector("#help-button").addEventListener("click", () => document.querySelector("#help-dialog").showModal());
document.querySelector("#catalog-button").addEventListener("click", openCatalogEditor);
document.querySelector("#preset-button").addEventListener("click", () => openPresetManager());
document.querySelector("#generate-faction").addEventListener("click", () => {
  document.querySelector("#faction-generator-form").reset();
  document.querySelector("#faction-generator-size").value = 10;
  document.querySelector("#faction-generator-threat").value = "Regional";
  document.querySelector("#faction-generator-style").value = "tyrant";
  document.querySelector("#faction-generator-dialog").showModal();
});
document.querySelector("#faction-generator-form").addEventListener("submit", generateFaction);
document.querySelector("#manage-presets-from-member").addEventListener("click", () => openPresetManager(document.querySelector("#member-presetId").value));
document.querySelector("#new-preset").addEventListener("click", () => {
  document.querySelector("#preset-form").reset();
  document.querySelector("#preset-id").value = "";
  document.querySelector("#preset-speed").value = 30;
  document.querySelector("#preset-armor-bonus").value = 2;
  document.querySelector("#preset-damage-die").value = 6;
  renderPresetList();
  document.querySelector("#preset-name").focus();
});
document.querySelector("#preset-form").addEventListener("submit", savePreset);
document.querySelector("#preset-list").addEventListener("click", event => {
  const editButton = event.target.closest("[data-edit-preset]");
  const deleteButton = event.target.closest("[data-delete-preset]");
  if (editButton) editPreset(editButton.dataset.editPreset);
  if (deleteButton) deletePreset(deleteButton.dataset.deletePreset);
});
document.querySelector("#relationship-button").addEventListener("click", openRelationshipMap);
document.querySelector("#campaign-button").addEventListener("click", openCampaignDialog);
document.querySelector("#calendar-button").addEventListener("click", () => {
  if (!currentWorld()) return;
  openCalendarEditor();
});
document.querySelector("#encounter-button").addEventListener("click", () => openEncounterBuilder());
document.querySelector("#encounter-form").addEventListener("submit", saveEncounter);
document.querySelector("#encounter-member-options").addEventListener("change", updateEncounterMetrics);
document.querySelector("#new-encounter").addEventListener("click", () => resetEncounterForm());
document.querySelector("#saved-encounter-list").addEventListener("click", event => {
  const openButton = event.target.closest("[data-load-encounter]");
  const deleteButton = event.target.closest("[data-delete-encounter]");
  if (openButton) resetEncounterForm(currentOrganization().encounters.find(item => item.id === openButton.dataset.loadEncounter));
  if (deleteButton) deleteEncounter(deleteButton.dataset.deleteEncounter);
});
document.querySelector("#print-encounter-sheet").addEventListener("click", printEncounterSheet);
document.querySelector("#print-encounter-handout").addEventListener("click", printEncounterHandout);
document.querySelector("#settings-button").addEventListener("click", openSettings);
document.querySelectorAll("[data-workspace]").forEach(button => {
  button.addEventListener("click", () => {
    selectWorkspace(button.dataset.workspace);
    openWorkspacePrimary(button.dataset.workspace);
  });
});
document.querySelector("#workspace-tools").addEventListener("click", event => {
  const fallback = event.target.closest("[data-workspace-fallback]")?.dataset.workspaceFallback;
  if (!fallback) return;
  if (fallback === "overview") document.querySelector("#main-content").scrollIntoView({ block: "start" });
  else document.querySelector(`#${fallback}`)?.click();
});
document.querySelector("#domain-workspace").addEventListener("click", event => {
  const action = event.target.closest("[data-domain-action]")?.dataset.domainAction;
  if (!action) return;
  if (action === "relationship-map") mountDialogInWorkspace("relationship-dialog", "relationships");
  else if (action === "member-relationships") selectedMember() ? openRelationshipEditor(selectedMember().id) : showToast("Select a faction member first.");
  else if (action === "member-timeline") selectedMember() ? openTimeline(selectedMember().id) : showToast("Select a faction member first.");
  else if (action === "consequences") openConsequences();
  else if (action === "campaign-overview") mountDialogInWorkspace("campaign-dialog", "campaign");
  else if (action === "advance-campaign") openAdvanceDialog();
  else if (action === "calendar") openCalendarEditor();
  else if (action === "campaign-events") {
    mountDialogInWorkspace("campaign-dialog", "campaign");
    showCampaignEventForm();
  }
  else if (action === "schemes") {
    mountDialogInWorkspace("campaign-dialog", "campaign");
    showSchemeForm();
  }
  else if (action === "encounter-builder") mountDialogInWorkspace("encounter-dialog", "encounters");
  else if (action === "new-encounter") mountDialogInWorkspace("encounter-dialog", "encounters");
  else if (action === "catalog") mountDialogInWorkspace("catalog-dialog", "library");
  else if (action === "presets") mountDialogInWorkspace("preset-dialog", "library");
  else if (action === "guide") document.querySelector("#help-dialog").showModal();
  else if (action === "settings") mountDialogInWorkspace("settings-dialog", "settings");
  else if (action === "export") exportData();
  else if (action === "reset") document.querySelector("#reset-data").click();
});
document.querySelector("#workspace-collapse").addEventListener("click", () => {
  setSidebarCollapsed(!document.querySelector(".app-shell").classList.contains("sidebar-collapsed"));
});
document.querySelector("#tour-close").addEventListener("click", () => endTour());
document.querySelector("#tour-skip").addEventListener("click", () => endTour());
document.querySelector("#tour-back").addEventListener("click", () => showTourStep(tourIndex - 1));
document.querySelector("#tour-next").addEventListener("click", () => {
  if (tourIndex === tourSteps.length - 1) endTour(true);
  else showTourStep(tourIndex + 1);
});
window.addEventListener("resize", positionTourStep);
window.addEventListener("scroll", positionTourStep, { passive: true });
document.querySelector("#undo-button").addEventListener("click", undoChange);
document.querySelector("#redo-button").addEventListener("click", redoChange);
document.querySelector("#consequence-button").addEventListener("click", openConsequences);
document.querySelector("#manage-tiers").addEventListener("click", openTierManager);
document.querySelector("#manage-chain").addEventListener("click", openChainManager);
document.querySelector("#chain-member-list").addEventListener("change", updateChainSelectionCount);
document.querySelector("#chain-select-all").addEventListener("click", () => {
  document.querySelectorAll("[data-chain-member]").forEach(input => { input.checked = true; });
  updateChainSelectionCount();
});
document.querySelector("#chain-clear-selection").addEventListener("click", () => {
  document.querySelectorAll("[data-chain-member]").forEach(input => { input.checked = false; });
  updateChainSelectionCount();
});
document.querySelector("#apply-chain").addEventListener("click", assignSelectedToSuperior);
document.querySelector("#clear-chain").addEventListener("click", clearSelectedSuperiors);
document.querySelector("#auto-chain").addEventListener("click", autoArrangeChain);
document.querySelector("#print-faction").addEventListener("click", printFaction);
document.querySelector("#member-portrait").addEventListener("change", selectPortrait);
document.querySelector("#member-statBlockMode").addEventListener("change", updateStatBlockFields);
document.querySelector("#member-statBlockFile").addEventListener("change", selectStatBlockFile);
document.querySelector("#remove-statblock-file").addEventListener("click", () => {
  pendingStatBlockUpload = null;
  document.querySelector("#member-statBlockFile").value = "";
  renderStatBlockFile();
});
document.querySelector("#remove-portrait").addEventListener("click", () => {
  pendingPortrait = "";
  document.querySelector("#member-portrait").value = "";
  renderPortraitPreview("");
});
document.querySelector("#event-form").addEventListener("submit", saveTimelineEvent);
document.querySelector("#timeline-list").addEventListener("click", event => {
  const editButton = event.target.closest("[data-edit-event]");
  const button = event.target.closest("[data-delete-event]");
  if (editButton) editTimelineEvent(editButton.dataset.editEvent);
  if (button) deleteTimelineEvent(button.dataset.deleteEvent);
});
document.querySelector("#relationship-map").addEventListener("click", event => {
  const button = event.target.closest("[data-map-member]");
  if (!button) return;
  const member = data.members.find(item => item.id === button.dataset.mapMember);
  if (!member) return;
  data.selectedOrganizationId = member.organizationId;
  data.selectedMemberId = member.id;
  if (document.querySelector("#relationship-dialog").classList.contains("inline-workspace")) {
    selectWorkspace("roster");
    openWorkspacePrimary("roster");
  } else {
    document.querySelector("#relationship-dialog").close();
  }
  saveData();
  renderRoster();
  renderSelectedMember();
});
document.querySelector("#settings-form").addEventListener("submit", saveSettings);
document.querySelector("#export-data").addEventListener("click", exportData);
document.querySelector("#import-data").addEventListener("change", importData);
document.querySelector("#print-member").addEventListener("click", () => printMember(document.querySelector("#statblock-dialog").dataset.memberId));
document.querySelector("#download-token").addEventListener("click", downloadToken);
document.querySelector("#edit-member-statblock").addEventListener("click", () => {
  const memberId = document.querySelector("#statblock-dialog").dataset.memberId;
  document.querySelector("#statblock-dialog").close();
  openMemberDialog(data.members.find(member => member.id === memberId));
  requestAnimationFrame(() => document.querySelector("#member-statBlockMode").scrollIntoView({ block: "center" }));
});
document.querySelector("#relationship-form").addEventListener("submit", saveRelationship);
document.querySelector("#relationship-list").addEventListener("click", event => {
  const editButton = event.target.closest("[data-edit-relationship]");
  const deleteButton = event.target.closest("[data-delete-relationship]");
  if (editButton) editRelationship(editButton.dataset.editRelationship);
  if (deleteButton) deleteRelationship(deleteButton.dataset.deleteRelationship);
});
document.querySelector("#consequence-list").addEventListener("click", event => {
  const button = event.target.closest("[data-resolve-consequence]");
  if (button) toggleConsequence(button.dataset.resolveConsequence);
});
document.querySelector("#advance-campaign").addEventListener("click", openAdvanceDialog);
document.querySelector("#advance-form").addEventListener("submit", advanceCampaign);
document.querySelector("#advance-days").addEventListener("input", updateAdvanceDatePreview);
document.querySelector("#edit-calendar").addEventListener("click", openCalendarEditor);
document.querySelector("#calendar-form").addEventListener("submit", saveCalendar);
document.querySelector("#calendar-months").addEventListener("input", () => populateCalendarStartMonth(document.querySelector("#calendar-start-month").value));
["#calendar-name", "#calendar-start-year", "#calendar-year-label", "#calendar-start-day", "#calendar-start-month", "#calendar-weekdays"]
  .forEach(selector => document.querySelector(selector).addEventListener("input", updateCalendarDefinitionPreview));
document.querySelector("#use-simple-calendar").addEventListener("click", () => {
  document.querySelector("#calendar-weekdays").value = ["Moonday", "Godsday", "Midweek", "Starfall", "Highday", "Restday", "Sunsday"].join("\n");
  document.querySelector("#calendar-months").value = ["Deepwinter", "Thawmere", "Seedswake", "Rainmoot", "Blossomtide", "Highsun", "Reaping", "Harvestwane", "Emberfall", "Frostmere", "Longnight", "Starrest"].map(name => `${name} | 30`).join("\n");
  populateCalendarStartMonth(0);
});
document.querySelector("#use-realistic-calendar").addEventListener("click", () => {
  document.querySelector("#calendar-weekdays").value = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].join("\n");
  document.querySelector("#calendar-months").value = ["January | 31", "February | 28", "March | 31", "April | 30", "May | 31", "June | 30", "July | 31", "August | 31", "September | 30", "October | 31", "November | 30", "December | 31"].join("\n");
  populateCalendarStartMonth(0);
});
document.querySelector("#remove-calendar").addEventListener("click", () => {
  if (!campaign()?.calendar || !window.confirm("Remove the custom calendar and return to a simple campaign-day counter?")) return;
  campaign().calendar = null;
  campaign().dateLabel = `Day ${campaign().currentDay + 1}`;
  if (!document.querySelector("#calendar-dialog").classList.contains("inline-workspace")) {
    document.querySelector("#calendar-dialog").close();
  }
  saveData("Custom calendar removed.");
  renderCampaign();
});
document.querySelector("#new-campaign-event").addEventListener("click", () => showCampaignEventForm());
document.querySelector("#cancel-campaign-event").addEventListener("click", () => {
  document.querySelector("#campaign-event-form").hidden = true;
});
document.querySelector("#campaign-event-form").addEventListener("submit", saveCampaignEvent);
document.querySelector("#campaign-event-list").addEventListener("click", event => {
  const editButton = event.target.closest("[data-edit-campaign-event]");
  const deleteButton = event.target.closest("[data-delete-campaign-event]");
  if (editButton) showCampaignEventForm(campaign().events.find(item => item.id === editButton.dataset.editCampaignEvent));
  if (deleteButton) deleteCampaignEvent(deleteButton.dataset.deleteCampaignEvent);
});
document.querySelector("#new-scheme").addEventListener("click", () => showSchemeForm());
document.querySelector("#cancel-scheme").addEventListener("click", () => {
  document.querySelector("#scheme-form").hidden = true;
});
document.querySelector("#scheme-form").addEventListener("submit", saveScheme);
document.querySelector("#scheme-list").addEventListener("click", event => {
  const editButton = event.target.closest("[data-edit-scheme]");
  const deleteButton = event.target.closest("[data-delete-scheme]");
  if (editButton) showSchemeForm(campaign().schemes.find(item => item.id === editButton.dataset.editScheme));
  if (deleteButton) deleteScheme(deleteButton.dataset.deleteScheme);
});
document.querySelector("#tier-add-form").addEventListener("submit", addTier);
document.querySelector("#new-tier-name").addEventListener("input", event => event.target.setCustomValidity(""));
document.querySelector("#tier-manager-list").addEventListener("change", event => {
  if (event.target.matches(".tier-name-input")) renameTier(event.target);
});
document.querySelector("#tier-manager-list").addEventListener("keydown", event => {
  if (event.key === "Enter" && event.target.matches(".tier-name-input")) {
    event.preventDefault();
    renameTier(event.target);
  }
});
document.querySelector("#tier-manager-list").addEventListener("click", event => {
  const row = event.target.closest("[data-tier-index]");
  if (!row) return;
  const index = Number(row.dataset.tierIndex);
  if (event.target.closest("[data-tier-up]")) moveTier(index, -1);
  if (event.target.closest("[data-tier-down]")) moveTier(index, 1);
  if (event.target.closest("[data-tier-delete]")) deleteTier(index);
});
elements.catalogCategory.addEventListener("change", loadCatalogList);
elements.catalogValues.addEventListener("input", () => {
  elements.catalogValues.setCustomValidity("");
  updateCatalogCount();
});
elements.catalogForm.addEventListener("submit", saveCatalog);
document.querySelector("#reset-catalog").addEventListener("click", () => {
  const category = elements.catalogCategory.value;
  elements.catalogValues.value = defaultCatalogs[category].join("\n");
  elements.catalogValues.setCustomValidity("");
  updateCatalogCount();
  showToast(`${catalogLabels[category]} restored. Save to keep the change.`);
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    const dialog = document.querySelector(`#${button.dataset.close}`);
    if (dialog.classList.contains("inline-workspace")) {
      if (mountedWorkspaceDialog?.dialog === dialog) unmountWorkspaceDialog();
      const workspace = document.querySelector("[data-workspace].active")?.dataset.workspace;
      if (workspace && workspace !== "roster") openWorkspacePrimary(workspace);
      return;
    }
    dialog.close();
  });
});

document.querySelectorAll("dialog").forEach((dialog, index) => {
  const heading = dialog.querySelector("h2, h3");
  if (heading && !dialog.getAttribute("aria-labelledby") && !dialog.getAttribute("aria-label")) {
    if (!heading.id) heading.id = `dialog-title-${index + 1}`;
    dialog.setAttribute("aria-labelledby", heading.id);
  }
  dialog.addEventListener("close", () => {
    if (dialogReturnFocus instanceof HTMLElement) dialogReturnFocus.focus();
    dialogReturnFocus = null;
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
      if (outside) dialog.close();
    }
  });
});

document.addEventListener("click", event => {
  if (event.target.closest("button, a") && !event.target.closest("dialog")) {
    dialogReturnFocus = event.target.closest("button, a");
  }
}, true);

document.addEventListener("keydown", event => {
  if (!document.querySelector("#tour-overlay").hidden) {
    if (event.key === "Escape") {
      event.preventDefault();
      endTour();
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      document.querySelector("#tour-next").click();
      return;
    }
    if (event.key === "ArrowLeft" && tourIndex > 0) {
      event.preventDefault();
      showTourStep(tourIndex - 1);
      return;
    }
    if (event.key === "Tab") {
      const controls = [...document.querySelector("#tour-card").querySelectorAll("button:not(:disabled)")];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
  }
  const typing = event.target.matches("input, textarea, select, [contenteditable='true']");
  if (typing || !(event.ctrlKey || event.metaKey) || event.altKey) return;
  if (event.key.toLowerCase() === "z" && !event.shiftKey) {
    event.preventDefault();
    undoChange();
  } else if (event.key.toLowerCase() === "y" || (event.key.toLowerCase() === "z" && event.shiftKey)) {
    event.preventDefault();
    redoChange();
  }
});

document.querySelector("#reset-data").addEventListener("click", () => {
  if (!window.confirm("Restore the sample organizations and discard your saved changes?")) return;
  data = cloneSeedData();
  clearFilters();
  saveData("Sample data restored.");
  applyDisplaySettings();
  updateHistoryControls();
  selectWorkspace("roster");
  render();
});

selectWorkspace("roster");
try {
  setSidebarCollapsed(localStorage.getItem("nemesis-forge-sidebar-collapsed") === "1");
} catch (error) {
  console.warn("Could not load sidebar preference:", error);
}
render();

let shouldStartTour = new URLSearchParams(window.location.search).has("tour");
if (!shouldStartTour) {
  try {
    shouldStartTour = localStorage.getItem(TOUR_STORAGE_KEY) !== "1";
  } catch (error) {
    console.warn("Could not load tour preference:", error);
  }
}
if (shouldStartTour) window.setTimeout(startTour, 500);
