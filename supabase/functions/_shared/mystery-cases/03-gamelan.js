// Case 3. Format notes live in ./README.md.
export default {
  id: "gamelan-midnight",
  title: "Gamelan at Midnight",
  level: 3,
  setting: "A pendopo in Yogyakarta, after a late-night rehearsal",
  intro: "The rehearsal for Romo Wiryo's new album ran until half past ten. The old master was not happy with how his gamelan sounded, and said so. Afterwards the troupe and the guests scattered across the compound: the house, the kitchen, the guest pavilion, a van at the gate. At midnight the great gong sounded across the courtyard, as it has every night for forty years. At twenty to one his pupil carried a lamp into the dark pendopo and found Romo Wiryo lying dead beside the gong, the gong mallet by his hand. The gate is locked for the night. Nobody leaves, and somebody here did it.",
  victim: { id: "wiryo", name: "Romo Wiryo", about: "72, master of the antique Kyai Gandrung gamelan and the most respected teacher in Yogyakarta. Small, frail, walks with a stick, and has the sharpest ears in Java." },
  times: ["22:30", "23:00", "23:30", "00:00", "00:30"],
  objects: [
    { id: "mallet", name: "Gong mallet", about: "The big beater for the gong ageng: a wooden handle with a head wrapped in thick cloth. It hangs on the gong frame." },
    { id: "kris", name: "Display kris", about: "An old family kris that stands on a wooden rack in the front room of the house." },
    { id: "cable", name: "Recording cable", about: "Bayu's long black microphone cables, coiled all over the pendopo during the rehearsal." },
    { id: "jamu", name: "Jamu glass", about: "Ratri makes bitter jamu for the troupe after every rehearsal. Romo drank a glass every night." },
    { id: "saron", name: "Bronze saron bar", about: "One of the bronze keys of a saron: a heavy flat bar about thirty centimetres long. The antique set is kept in the gedong, the storeroom behind the pendopo." },
    { id: "incense", name: "Incense burner", about: "A heavy, round brass burner on the floor beside the gong, where Romo lit incense before the midnight gong." }
  ],
  cast: [
    {
      id: "laras", name: "Laras", role: "Star pupil",
      about: "24. Romo's best pupil, the only one allowed to play the kendhang beside him.",
      brief: "You are Laras, Romo Wiryo's star pupil. He was a father to you. Everyone knows he will soon name a successor to lead the troupe, and you hoped it would be you. After rehearsal you stayed behind in the kitchen to wash the troupe's glasses.",
      secret: "Just before midnight you went to the pendopo. It was dark, Romo wasn't there, and there was nothing and nobody by the gong. The gong has sounded at midnight here for forty years, so you struck it yourself, once, and whispered an apology. Only the master may touch that gong. If anyone finds out, you will never lead this troupe.",
      dodge: ["time:00:00", "object:mallet"],
      answers: {
        "time:22:30": "Playing kendhang beside Romo. When we finished he stood up, angry, and said, 'Kyai Gandrung did not sing tonight. Someone has touched her.' He looked around at all of us. Nobody spoke.",
        "time:23:00": "In the kitchen behind the house, washing the troupe's glasses. At about five past eleven Romo came in with his lamp and said he was going to the gedong to look closely at Kyai Gandrung's keys, and nobody was to disturb him.",
        "time:23:30": "Still in the kitchen. At about twenty-five past eleven I heard a clang from the direction of the gedong, bronze on stone. I thought Romo had dropped a key. I didn't go and look; he'd told me not to disturb him.",
        "time:00:00": "Just before midnight I went to the pendopo. It was dark and Romo wasn't there; there was nothing and nobody by the gong. The gong has sounded at midnight for forty years, so I struck it myself. Once. I'm not allowed to. I asked his forgiveness out loud.",
        "time:00:30": "I went into the house to look for Romo. His room was empty. I didn't dare knock on the gedong, so I waited in the kitchen. At about twenty to one I took a lamp to the pendopo, and he was lying by the gong with the mallet beside him.",
        "person:wiryo": "He was a father to me. Every night at midnight he lit three sticks of incense and struck the gong three times. In all my years here he never once missed.",
        "person:hendra": "Pak Hendra pays for everything here, and Romo hated owing him. And Pak Hendra never takes off those good leather sandals, not even on the pendopo floor. Romo hated that too.",
        "person:bagus": "Mas Bagus shouted at his father in the house after rehearsal, something about money and 'you've given everything to strangers'.",
        "person:darsono": "When Romo said someone had touched Kyai Gandrung, Pak Darsono went grey and stared at the floor.",
        "person:ratri": "Romo spoke to Mbak Ratri alone on the pendopo steps after rehearsal. She came back with red eyes.",
        "person:bayu": "Bayu left a recorder running in the pendopo for the night. Romo said he could record the midnight gong for the album.",
        "object:mallet": "Only Romo may touch the gong mallet. Tonight, at midnight, I did. It was hanging on its hook on the frame then.",
        "object:incense": "Romo always lit the incense in the brass burner before he struck the gong. Always."
      }
    },
    {
      id: "ratri", name: "Ratri", role: "Lead dancer", core: true,
      about: "31. Lead dancer of the troupe for ten years. She makes the troupe's jamu.",
      brief: "You are Ratri, lead dancer of Romo Wiryo's troupe for ten years. After every rehearsal you make jamu for everyone. Tonight Romo asked you to take some to the two guests in the guest pavilion before bed.",
      secret: "After rehearsal Romo dismissed you from the troupe because you've signed a contract to dance on a television show in Jakarta. Your bag is packed for the six o'clock train and you haven't told anyone.",
      dodge: ["person:wiryo"],
      answers: {
        "time:22:30": "Dancing, then serving jamu to everyone at a quarter to eleven. Romo drank his glass in one go, like always. Then he asked me to take jamu to the two guests in the guest pavilion before I went to bed.",
        "time:23:00": "In the dancers' room, changing out of my costume and sorting my things. It took a while.",
        "time:23:30": "At half past eleven I took two glasses of jamu to the guest pavilion. Pak Hendra's veranda was empty, his room dark, his door half open. I left his glass on his veranda table. I knocked on Pak Darsono's door and he grunted 'leave it' from his bed, so I left his glass by his door.",
        "time:00:00": "On the front veranda of the house with Mas Bagus and Pak Hendra. Pak Hendra came up the steps just after me, at about a quarter to twelve, out of breath, and asked for water. At midnight the gong sounded. Only once. We all went quiet.",
        "time:00:30": "Still on the veranda talking with Mas Bagus. Pak Hendra said goodnight at about ten past twelve and walked off round the side of the pendopo. Around twenty past, Bayu went by with his torch toward the pendopo and came back with his recorder. I went to bed at half past.",
        "person:wiryo": "He threw me out of the troupe tonight. Ten years. Because I took a television job in Jakarta.",
        "person:hendra": "Pak Hendra paid for my costumes. Tonight, when Romo said 'someone has touched her', Pak Hendra laughed. Nobody else did.",
        "person:bagus": "Mas Bagus came up to the veranda at about twenty to twelve from the direction of the front gate, smelling of cigarettes. He's not a bad man. He's just broke.",
        "person:darsono": "Pak Darsono re-tuned Kyai Gandrung last year. Since then Romo kept saying she sounded 'too young'.",
        "person:laras": "Laras would die for Romo. She stayed behind in the kitchen to wash the glasses.",
        "person:bayu": "Bayu was in and out of the pendopo with his cables until about eleven, then out at his van.",
        "object:jamu": "Kunyit asam, the same every night. At half past eleven I left a full glass on Pak Hendra's veranda table. There was nobody there to take it."
      }
    },
    {
      id: "darsono", name: "Pak Darsono", role: "Instrument maker", core: true,
      about: "58. A gong smith, broad and heavy-set. He keeps Romo's instruments in tune and sleeps in the guest pavilion tonight.",
      brief: "You are Darsono, a gong smith from a village of bronze casters. You keep Romo's instruments in tune, and tonight you are sleeping in the guest pavilion, in the room next to Pak Hendra's.",
      secret: "Last year Pak Hendra paid you in cash to cast a full set of saron and bonang keys in the exact pattern of Kyai Gandrung, aged with acid to look old, 'for a display copy in Jakarta'. When Romo said tonight that Kyai Gandrung had been touched, you realised your new keys are inside Kyai Gandrung and the real ones are gone. You're terrified you'll be blamed.",
      dodge: ["person:hendra", "object:saron"],
      answers: {
        "time:22:30": "Listening at the side of the pendopo. When Romo said Kyai Gandrung didn't sing tonight, my stomach turned over.",
        "time:23:00": "I walked over to the guest pavilion at eleven and I was in bed by ten past. I'm a village man; I sleep early.",
        "time:23:30": "Asleep in my room. Bu Ratri knocked once with jamu, I think, and I told her to leave it by the door. Nothing else until the gong.",
        "time:00:00": "The gong woke me. One stroke, then nothing. Romo always gives three. I sat up and drank the jamu Ratri left by my door.",
        "time:00:30": "Awake in my room. Pak Hendra's door is next to mine, and it didn't creak until about twenty-five past twelve. Then he was at the tap outside for a long time, scrubbing something. I thought he'd been sick.",
        "person:wiryo": "The best ears in Java. He could hear a key a hair out of tune from across the courtyard.",
        "person:hendra": "Last year Pak Hendra paid me to cast a set of keys in Kyai Gandrung's pattern and age them to look old. For a display copy, he said. Tonight I think my keys are in Kyai Gandrung, and her real ones are gone.",
        "person:bagus": "The son caught me in the courtyard after rehearsal and asked what Kyai Gandrung would fetch from a collector. I told him she's not for sale.",
        "person:laras": "The girl has better hands than any man in the troupe.",
        "person:bayu": "The sound man tripped over his own cables twice during rehearsal.",
        "object:saron": "Saron keys are bronze, heavy, flat, with sharp corners; a man could kill with one. And the keys in Kyai Gandrung tonight are new casting made to look old. I know, because I cast them.",
        "object:mallet": "The gong mallet is wood and thick cloth, made so it can't hurt the gong. It would hardly hurt a man."
      }
    },
    {
      id: "hendra", name: "Pak Hendra", role: "Patron", core: true,
      about: "55. A heavy-set property man from Jakarta. He has paid for the pendopo for ten years and is paying for the album.",
      brief: "You are Pak Hendra Kusuma, a wealthy property man and the patron who has paid for Romo Wiryo's pendopo for ten years. You're paying for the album being recorded this week, and you're sleeping in the guest pavilion tonight.",
      secret: "",
      dodge: [],
      answers: {
        "time:22:30": "Watching the rehearsal from the front. At the end Romo stood up and said Kyai Gandrung didn't sing tonight, that someone had touched her. Old men hear ghosts. I laughed.",
        "time:23:00": "I walked over to my room in the guest pavilion at about eleven.",
        "time:00:00": "On the front veranda of the house with Bagus and Ratri. At midnight the gong sounded, once. Ratri whispered, 'Romo's gong.'",
        "person:wiryo": "A genius and an impossible man. I paid for this pendopo for ten years and he still treated me like a tourist.",
        "person:darsono": "Darsono cast some keys for me last year, a copy of Kyai Gandrung's pattern for display in my house in Jakarta.",
        "person:bagus": "The son turned up after five years to ask for money. He shouted at his father in the house after rehearsal.",
        "person:ratri": "Her jamu is terrible and her dancing is wonderful.",
        "person:laras": "The pupil. She hung on his every word.",
        "person:bayu": "I hired Bayu to record the album. He works hard, I'll give him that.",
        "object:saron": "Kyai Gandrung's bronze is two hundred years old. I paid for her restoration myself.",
        "object:jamu": "I didn't drink any jamu tonight."
      }
    },
    {
      id: "bagus", name: "Bagus", role: "Estranged son",
      about: "40. Romo's only son. Left for Jakarta years ago and hadn't spoken to his father in five years.",
      brief: "You are Bagus, Romo Wiryo's only son. You left for Jakarta years ago and haven't spoken to your father in five years. Your business has failed and you came to ask him for money. He said no.",
      secret: "At about eleven you took your grandfather's kris from its rack in the front room and hid it in the boot of your car, wrapped in a sarong, to sell it. You were out at your car by the front gate from about a quarter past eleven to twenty to twelve.",
      dodge: ["object:kris", "time:23:30"],
      answers: {
        "time:22:30": "Sitting at the back of the pendopo. My father didn't look at me once. Then he made his little speech about someone touching Kyai Gandrung.",
        "time:23:00": "In the house. I asked my father for money, he said no, and I shouted. He went off toward the kitchen. I stayed in the front room for a while.",
        "time:23:30": "Out at my car by the front gate, from about a quarter past eleven to twenty to twelve. Bayu's van light was on next to me; he had his headphones on. On my way out I saw my father crossing the courtyard toward the gedong with his lamp, and a minute later somebody followed him that way. A big, heavy-set man. I didn't look twice. I had my own business.",
        "time:00:00": "On the front veranda with Ratri and Pak Hendra. The gong sounded at midnight. Once. My father always struck it three times; when I was a boy I used to count.",
        "time:00:30": "On the veranda talking with Ratri until half past. Pak Hendra went off to bed around ten past. Bayu walked by with a torch around twenty past and came back grumbling that someone had switched his recorder off.",
        "person:wiryo": "The last time I saw him alive he was crossing the courtyard to the gedong with his lamp, a little after a quarter past eleven. Someone heavy-set followed him a minute later. I wish I'd turned around.",
        "person:hendra": "Pak Hendra bought my father's loyalty with a pendopo roof. When he came up to the veranda at a quarter to twelve he was sweating like he'd been running, in this cool air.",
        "person:darsono": "The smith. Heavy-set, arms like a wrestler. He couldn't look at anyone after my father's speech.",
        "person:ratri": "Ratri was the only person here who was kind to me tonight.",
        "person:laras": "The pupil he loved more than his son.",
        "object:kris": "The kris was my grandfather's. It's in the boot of my car. I took it at about eleven to sell it. I didn't hurt anyone with it.",
        "object:saron": "When I was a boy he made me polish every key on Kyai Gandrung. Heavy bronze bars with corners that cut your fingers."
      }
    },
    {
      id: "bayu", name: "Bayu", role: "Sound engineer",
      about: "29. A thin, nervous sound engineer from Jakarta, hired to record the album.",
      brief: "You are Bayu, a sound engineer from Jakarta hired by Pak Hendra to record Romo Wiryo's album. You set up in the pendopo and work in your van at the front gate.",
      secret: "For a year you've been uploading Romo's unreleased rehearsal recordings to a streaming account under a fake name and keeping the money. Romo found out this week and told you he'd call a lawyer once the album was done.",
      dodge: ["person:wiryo"],
      answers: {
        "time:22:30": "At my desk at the side of the pendopo, recording the last piece. It sounded fine to me. Romo said it didn't.",
        "time:23:00": "Coiling cables. At eleven I put a recorder on the stand at the front of the pendopo and left it running, to catch the night sounds and Romo's midnight gong for the album intro. Four hours of battery. Then I went to my van at the front gate.",
        "time:23:30": "In my van with headphones on, editing. At about twenty-five past eleven I took them off to change a file and heard a clang from behind the pendopo, like a bronze key dropped on stone.",
        "time:00:00": "In the van. I took my headphones off just before twelve to hear the gong live. One stroke, soft, like someone was afraid of it. Romo always gave three big ones.",
        "time:00:30": "At about twenty past twelve I walked back to check the recorder. It was switched off, and I never switch it off. As I came up I saw someone walking away from the pendopo toward the guest pavilion path: big, no stick, so not Romo. I grabbed the recorder off the front stand and went back to the van. I didn't put the lamps on.",
        "person:wiryo": "Romo found out I'd been selling his old rehearsal tapes online. He was going to sue me after the album.",
        "person:hendra": "Pak Hendra pays my invoices. Late.",
        "person:laras": "Laras plays kendhang better than anyone I've ever recorded.",
        "person:darsono": "The smith spent the whole week bent over Kyai Gandrung, tapping her keys and frowning.",
        "person:ratri": "Ratri brought me jamu at a quarter to eleven. I poured it in a plant pot when she wasn't looking.",
        "object:cable": "All my cables were coiled and counted by eleven. None missing.",
        "object:mallet": "When I fetched the recorder at twenty past twelve I didn't go to the back of the pendopo where the gong hangs. It was pitch dark back there."
      }
    }
  ],
  clues: [
    { id: "mallet", title: "The gong mallet", text: "It lay by Romo's right hand. Blood is smeared over the outside of the cloth head, but it never soaked in: the cloth underneath is clean and dry." },
    { id: "incense", title: "The incense burner", text: "Three fresh sticks of incense stand in the brass burner beside the gong. None has been lit. The box of matches next to it is full." },
    { id: "recorder", title: "The recorder", text: "Switched off by hand at 00:14. On it: crickets from 23:00; one gong stroke at 00:00; a woman whispering 'nyuwun pangapunten, Romo' (forgive me, Romo); light footsteps going away. From 00:11, something heavy dragged slowly across the floor, then a click." },
    { id: "gedong", title: "The gedong floor", text: "Just inside the storeroom door, a patch of the stone floor has been scrubbed and is still damp. Romo's walking stick and his oil lamp lie behind the instrument racks." },
    { id: "saron", title: "Kyai Gandrung's saron", text: "Under a strong lamp the keys are new bronze, aged with acid to look old. One key has been wiped spotless and put back in the wrong slot." },
    { id: "orderbook", title: "Darsono's order book", text: "An entry from last year: '7 saron, 14 bonang, Kyai Gandrung pattern, aged finish. For a Jakarta client, display only. Paid in cash.'" },
    { id: "kris", title: "The display kris", text: "Its rack in the front room is empty. The kris turns up in the boot of Bagus's car, wrapped in a sarong. The blade is dusty and clean." },
    { id: "jamu", title: "The jamu glass", text: "On the guest pavilion veranda table: a full glass of jamu with a drowned moth floating in it. Nobody has touched it." },
    { id: "sandals", title: "Sandals at the guest pavilion", text: "Two pairs outside the two doors. A pair of leather sandals, scrubbed and still dripping. A pair of rubber sandals, dusty and dry." },
    { id: "notebook", title: "Romo's notebook", text: "Tonight's last entry, in shaky writing: 'Kyai Gandrung is mute. Those are not her keys. Someone has sold her voice. Tonight I will look closely, alone.'" },
    { id: "ticket", title: "The dancers' room", text: "Ratri's bag is packed and zipped. On top lies a train ticket to Jakarta for six o'clock tomorrow morning." },
    { id: "notary", title: "A letter in the front room", text: "From a notary, last week: Romo means to leave the pendopo and Kyai Gandrung to the troupe in trust, with Laras at its head. To Bagus he leaves his grandfather's kris, and nothing else." }
  ],
  coroner: [
    "Time of death: between eleven at night and half past twelve.",
    "One heavy blow to the left temple. No blade wound, no marks on the throat, and no poison in his stomach.",
    "The blood settled along his back, but he was found lying on his side by the gong: the body was moved some time after death.",
    "From his body temperature and the jamu he drank at a quarter to eleven, he died before midnight: between a quarter past eleven and a quarter to twelve.",
    "The wound has a straight edge and a sharp corner, with green bronze grit in it. Nothing padded and nothing round did this."
  ],
  solution: "sealed:eyJraWxsZXIiOiJoZW5kcmEiLCJ3ZWFwb24iOiJzYXJvbiIsImtpbGxlckJyaWVmIjoiWW91IGtpbGxlZCBSb21vIFdpcnlvLiBMYXN0IHllYXIgeW91IGhhZCBEYXJzb25vIGNhc3QgZmFrZSBrZXlzICdmb3IgYSBkaXNwbGF5IGNvcHknLCBzd2FwcGVkIHRoZW0gaW50byBLeWFpIEdhbmRydW5nIGFuZCBzb2xkIHRoZSB0d28taHVuZHJlZC15ZWFyLW9sZCBvcmlnaW5hbHMgdG8gYSBjb2xsZWN0b3IuIFRvbmlnaHQgdGhlIG9sZCBtYW4gaGVhcmQgdGhlIGRpZmZlcmVuY2UuIEF0IDIzOjE1IHlvdSBmb2xsb3dlZCBoaW0gZnJvbSB0aGUgZ3Vlc3QgcGF2aWxpb24gdG8gdGhlIGdlZG9uZzsgaGUgaGVsZCB1cCBhIGtleSBhbmQgc2FpZCBoZSBrbmV3LiBZb3UgaGl0IGhpbSBvbiB0aGUgdGVtcGxlIHdpdGggYSBicm9uemUgc2Fyb24ga2V5LCBzY3J1YmJlZCB0aGUgZmxvb3IsIHdpcGVkIHRoZSBrZXkgYW5kIHB1dCBpdCBiYWNrIChpbiB0aGUgd3Jvbmcgc2xvdCksIGFuZCB3YWxrZWQgcm91bmQgdG8gdGhlIGhvdXNlIHZlcmFuZGEgYXQgMjM6NDUuIEF0IG1pZG5pZ2h0IHRoZSBnb25nIHNvdW5kZWQsIGFuZCB5b3Uga25ldyBpdCB3YXNuJ3QgaGltLiBTbyBhdCB0ZW4gcGFzdCB0d2VsdmUgeW91IHNhaWQgZ29vZG5pZ2h0LCBjYXJyaWVkIGhpcyBsaWdodCBib2R5IGZyb20gdGhlIGdlZG9uZyB0byB0aGUgZ29uZywgc21lYXJlZCBoaXMgYmxvb2Qgb24gdGhlIG1hbGxldCBzbyBoZSdkIGxvb2sga2lsbGVkIGF0IG1pZG5pZ2h0IHdoaWxlIHlvdSBzYXQgd2l0aCB3aXRuZXNzZXMsIHN3aXRjaGVkIG9mZiB0aGUgcmVjb3JkZXIgeW91IHNwb3R0ZWQsIGFuZCB3ZW50IGJhY2sgdG8gdGhlIGd1ZXN0IHBhdmlsaW9uIGF0IDAwOjI1IHRvIHNjcnViIHlvdXIgc2FuZGFscy4gWW91ciBzdG9yeTogb24gdGhlIHBhdmlsaW9uIHZlcmFuZGEgd2l0aCB5b3VyIHBob25lIGZyb20gMjM6MTUgdG8gMjM6NDUsIGFuZCBpbiBiZWQgYnkgMDA6MTUuIiwiaG93IjoiUGFrIEhlbmRyYSBraWxsZWQgUm9tbyBXaXJ5byB3aXRoIGEgYnJvbnplIHNhcm9uIGtleS4gSGUgaGFkIHNvbGQgS3lhaSBHYW5kcnVuZydzIHJlYWwga2V5cyBhbmQgcmVwbGFjZWQgdGhlbSB3aXRoIGZha2VzIGNhc3QgYnkgRGFyc29ubywgYW5kIHRvbmlnaHQgUm9tbyBoZWFyZCBpdC4gQXQgYWJvdXQgMjM6MjAgaW4gdGhlIGdlZG9uZyBIZW5kcmEgc3RydWNrIGhpbSBvbiB0aGUgdGVtcGxlLCBzY3J1YmJlZCB0aGUgZmxvb3IgYW5kIHB1dCB0aGUga2V5IGJhY2sgaW4gdGhlIHdyb25nIHNsb3QsIHRoZW4gam9pbmVkIEJhZ3VzIGFuZCBSYXRyaSBvbiB0aGUgaG91c2UgdmVyYW5kYSBhdCAyMzo0NS4gQXQgbWlkbmlnaHQgTGFyYXMgc3RydWNrIHRoZSBnb25nIGhlcnNlbGYgYmVjYXVzZSBSb21vIGhhZG4ndCBjb21lLiBIZW5kcmEgc2F3IGhpcyBjaGFuY2U6IGF0IDAwOjExIGhlIGRyYWdnZWQgdGhlIGJvZHkgZnJvbSB0aGUgZ2Vkb25nIHRvIHRoZSBnb25nLCBzbWVhcmVkIGJsb29kIG9uIHRoZSBtYWxsZXQsIHN3aXRjaGVkIG9mZiBCYXl1J3MgcmVjb3JkZXIgYXQgMDA6MTQgYW5kIHdlbnQgYmFjayB0byB0aGUgZ3Vlc3QgcGF2aWxpb24gdG8gc2NydWIgaGlzIHNhbmRhbHMuIFRoZSBtaWRuaWdodCBnb25nIG1hZGUgZXZlcnlvbmUgdGhpbmsgUm9tbyBkaWVkIGF0IG1pZG5pZ2h0LCB3aGVuIEhlbmRyYSB3YXMgc2l0dGluZyB3aXRoIHdpdG5lc3Nlcy4iLCJnaXZlYXdheXMiOlsiUm9tbyBkaWVkIGJldHdlZW4gMjM6MTUgYW5kIDIzOjQ1IGFuZCB3YXMgbW92ZWQgYWZ0ZXJ3YXJkcywgc28gdGhlIG1pZG5pZ2h0IGdvbmcgd2Fzbid0IGhpbTogb25lIHN0cm9rZSBpbnN0ZWFkIG9mIHRocmVlLCB0aGUgaW5jZW5zZSB1bmxpdCwgYSB3b21hbidzIHdoaXNwZXIgb24gdGhlIHJlY29yZGVyIChMYXJhcykuIiwiSGVuZHJhIHNheXMgaGUgc2F0IG9uIHRoZSBndWVzdCBwYXZpbGlvbiB2ZXJhbmRhIGZyb20gMjM6MTUgdG8gMjM6NDUsIGJ1dCBhdCAyMzozMCBSYXRyaSBmb3VuZCBpdCBlbXB0eSBhbmQgbGVmdCBhIGdsYXNzIG9mIGphbXUgdGhlcmUgdGhhdCBub2JvZHkgdG91Y2hlZC4iLCJCYWd1cyBzYXcgYSBoZWF2eS1zZXQgbWFuIGZvbGxvdyBSb21vIHRvIHRoZSBnZWRvbmcgYXQgYWJvdXQgMjM6MTUuIERhcnNvbm8sIHRoZSBvdGhlciBoZWF2eS1zZXQgbWFuLCB3YXMgaW4gYmVkIGluIHRoZSBndWVzdCBwYXZpbGlvbiAoUmF0cmkgaGVhcmQgaGltIGFuc3dlciBhdCAyMzozMCkuIiwiSGVuZHJhIGxlZnQgdGhlIHZlcmFuZGEgYXQgMDA6MTA7IHRoZSByZWNvcmRlciB3YXMgc3dpdGNoZWQgb2ZmIGF0IDAwOjE0IGFmdGVyIHNvbWV0aGluZyBoZWF2eSB3YXMgZHJhZ2dlZCBpbjsgQmF5dSBzYXcgYSBiaWcgbWFuIHdhbGsgZnJvbSB0aGUgcGVuZG9wbyB0b3dhcmQgdGhlIGd1ZXN0IHBhdmlsaW9uIGF0IDAwOjIwOyBEYXJzb25vIGhlYXJkIEhlbmRyYSdzIGRvb3Igb25seSBhdCAwMDoyNSwgdGhlbiBzY3J1YmJpbmcgYXQgdGhlIHRhcCAodGhlIHdldCBsZWF0aGVyIHNhbmRhbHMpLiIsIlRoZSB3b3VuZCBoYXMgYSBzdHJhaWdodCBlZGdlLCBhIHNoYXJwIGNvcm5lciBhbmQgYnJvbnplIGdyaXQ6IGEgc2Fyb24ga2V5LCBub3QgdGhlIHBhZGRlZCBtYWxsZXQuIE9uZSBrZXkgd2FzIHdpcGVkIGFuZCBwdXQgYmFjayBpbiB0aGUgd3Jvbmcgc2xvdCBpbiB0aGUgZ2Vkb25nLCB3aGVyZSBSb21vJ3Mgc3RpY2sgYW5kIGxhbXAgc3RpbGwgbGF5LiIsIk1vdGl2ZTogS3lhaSBHYW5kcnVuZydzIGtleXMgYXJlIGZha2VzIERhcnNvbm8gY2FzdCBmb3IgYSAnSmFrYXJ0YSBjbGllbnQnLCBhbmQgUm9tbyBrbmV3LiBIZW5kcmEgaXMgdGhlIG1hbiB3aG8gcGFpZCBmb3IgaGVyICdyZXN0b3JhdGlvbicuIl0sImNvdmVyIjp7InRpbWU6MjM6MzAiOiJPbiB0aGUgdmVyYW5kYSBvZiB0aGUgZ3Vlc3QgcGF2aWxpb24gZnJvbSBhYm91dCBhIHF1YXJ0ZXIgcGFzdCBlbGV2ZW4sIHNtb2tpbmcgYW5kIGFuc3dlcmluZyBlbWFpbHMgb24gbXkgcGhvbmUsIHVudGlsIGEgcXVhcnRlciB0byB0d2VsdmUuIFRoZW4gSSB3YWxrZWQgb3ZlciB0byB0aGUgaG91c2UuIiwidGltZTowMDozMCI6Ikkgc2FpZCBnb29kbmlnaHQgYXQgYWJvdXQgdGVuIHBhc3QgdHdlbHZlIGFuZCB3ZW50IHN0cmFpZ2h0IGJhY2sgdG8gbXkgcm9vbSBpbiB0aGUgZ3Vlc3QgcGF2aWxpb24uIEkgd2FzIGFzbGVlcCBieSBhIHF1YXJ0ZXIgcGFzdC4ifSwibGllcyI6eyJwZXJzb246ZGFyc29ubyI6IkRhcnNvbm8/IFJvbW8ncyB0dW5lci4gSSd2ZSBoYXJkbHkgc3Bva2VuIHRlbiB3b3JkcyB0byB0aGUgbWFuLiIsIm9iamVjdDpqYW11IjoiUmF0cmkncyBqYW11PyBJIGRyYW5rIGl0IG9uIHRoZSBwYXZpbGlvbiB2ZXJhbmRhIHdoaWxlIEkgYW5zd2VyZWQgbXkgZW1haWxzLiBCaXR0ZXIgc3R1ZmYuIiwib2JqZWN0OnNhcm9uIjoiVGhlIHNhcm9uPyBJIGNvdWxkbid0IHRlbGwgb25lIGJyb256ZSBrZXkgZnJvbSBhbm90aGVyLiJ9fQ=="
};
