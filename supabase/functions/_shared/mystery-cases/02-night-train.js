// Case 2. Format notes live in ./README.md. Seal the solution with tools/mystery-seal.mjs before shipping.
export default {
  id: "night-train",
  title: "Night Train East",
  level: 4,
  setting: "Sleeper coach 2 of the Lintas Fajar night express, Semarang to Surabaya",
  intro: "The Lintas Fajar left Semarang at nine, with dinner in the dining car and sleepers for the long run east. Sleeper coach 2 has six compartments along one corridor: number 1 at the front, by the conductor's fold-down seat, and number 6 at the back, by the door through to the dining car. There is a toilet at the back end and a door down to the platform at each end. Just after midnight, as the train slowed for Bojonegoro, the conductor opened compartment 4 and found Pak Surya Atmaja, a gem dealer, dead on the floor. The train is being held at Bojonegoro until the police arrive at dawn. Nobody has left coach 2 or the dining car.",
  victim: { id: "surya", name: "Pak Surya Atmaja", about: "63, gem dealer from Semarang, travelling with a sample case of sapphires. Polite, rich, and remembers every face he has ever done business with." },
  times: ["22:00", "22:30", "23:00", "23:30", "00:00"],
  objects: [
    { id: "strap", name: "Luggage strap", about: "A thick leather strap with a brass stud buckle, around Pak Surya's sample case." },
    { id: "icepick", name: "Dining-car ice pick", about: "Udin's ice pick, kept on the dining-car counter." },
    { id: "sword", name: "Magician's trick sword", about: "The Great Rangga's stage sword, kept in his case in compartment 6." },
    { id: "punch", name: "Brass ticket punch", about: "The conductor's heavy brass ticket punch, on a chain at his belt." },
    { id: "pills", name: "Sleeping pills", about: "A strip of sleeping pills from Pak Surya's jacket." },
    { id: "latch", name: "Window latch handle", about: "The iron handle that locks the window in compartment 4." }
  ],
  cast: [
    {
      id: "slamet", name: "Pak Slamet", role: "Conductor", core: true,
      about: "57. Conductor of sleeper coach 2 for twenty years. Knows every bend of the line.",
      brief: "You are Pak Slamet, conductor of sleeper coach 2. Your fold-down seat is at the front end of the coach, by compartment 1; from it you can see straight down the corridor to the dining-car door at the far end. You have ridden this line every night for twenty years. Tonight: compartment 2 the journalist, 3 the General, 4 Pak Surya, 5 the honeymoon couple, 6 the magician.",
      secret: "Every month Pak Surya pays you to carry a small parcel off the train at Surabaya without anyone looking inside it.",
      dodge: ["person:surya"],
      answers: {
        "time:22:00": "Punching tickets in coach 1 from about ten to ten until a quarter past. Then back to my seat at the front of coach 2. From there I can see the whole corridor, right down to the dining-car door.",
        "time:22:30": "In my seat. At about twenty to eleven Pak Surya came back from the dining car. He stopped at the door of 5, which was half open, and talked to someone inside for a minute. I couldn't see who. Then he went into 4 and shut the door. At ten to eleven the General walked down the corridor to the dining car with his chess box.",
        "time:23:00": "In my seat until Cepu. At about ten past eleven the groom came out of 5 and went toward the back end of the coach. We stopped at Cepu at a quarter past. I was down on the platform at our front door the whole ten minutes, in the drizzle. The journalist was at the tea stall, the magician was under the lamp at the back end. Nobody boarded our coach. We left at twenty-five past.",
        "time:23:30": "Back in my seat. At twenty to twelve I went to 4 to check Pak Surya's ticket after Cepu. Through the louvres in the door I could see him in the window seat facing the engine, his newspaper on his lap and his head against the curtain. Asleep, I thought. I didn't wake him.",
        "time:00:00": "At five past twelve the driver braked hard for the Kali curve before Bojonegoro, like every night. I heard a heavy thump from 4. I went and slid the door open: Pak Surya was on the floor between the seats, blood on his chin. He wasn't breathing.",
        "person:surya": "Every month Pak Surya pays me to carry a little parcel off at Surabaya, no questions asked. I never asked.",
        "person:bayu": "The groom in 5. He walked off toward the back end of the coach at about ten past eleven. He never came back up the corridor; next time I saw him he was at the chessboard in the dining car.",
        "person:citra": "The bride stayed in 5 all evening after dinner, as far as I saw.",
        "person:rangga": "The magician got off at Cepu by the back door to do tricks for the stall lady's children.",
        "person:maya": "The journalist asked me which compartment Pak Surya was in before we'd even left Semarang.",
        "person:udin": "Udin has run that dining car for fifteen years. He knows every curve on this line, same as me.",
        "object:punch": "My punch never leaves my belt. Look, it's right here.",
        "object:latch": "There was blood on the window latch handle in 4, where his chin must have hit it."
      }
    },
    {
      id: "udin", name: "Udin", role: "Dining-car steward", core: true,
      about: "44. Runs the dining car. Remembers how every regular takes his coffee.",
      brief: "You are Udin, steward of the dining car behind sleeper coach 2. You've served this line for fifteen years and Pak Surya was a regular. At night you keep the dining car's own platform door locked, so the only way in is through coach 2.",
      secret: "",
      dodge: [],
      answers: {
        "time:22:00": "Serving dinner. Pak Surya made me move him to a seat facing backward. 'I never ride facing the engine,' he said, 'it turns my stomach.' At about a quarter past ten the General shouted at him about a ring.",
        "time:22:30": "Clearing up. At half past ten Pak Surya asked for hot water and took a sleeping pill with it at his table, then went back to his coach. At ten to eleven the General came back with his chess box and sat at table one.",
        "time:23:00": "Behind my counter. The General sat over a chess problem. At Cepu I kept the dining car's platform door locked, as I always do at night; nobody came in or out. Just as we pulled out, about twenty-five past eleven, the groom came in from the sleeper end and said he'd been down on the platform for kretek.",
        "time:23:30": "Serving coffee to the General and the groom at their chess. It had drizzled at Cepu: the journalist came in at about twenty-five to twelve with rain on her shoulders. The groom's shirt was dry.",
        "time:00:00": "At midnight I chipped ice for the General. At five past twelve the brakes went for the Kali curve; I'd already put the glasses in the rack, I do it every night. Then the conductor came running through, shouting.",
        "person:surya": "A good tipper. Always the same thing: tea, and a seat facing backward.",
        "person:haryo": "The General says Pak Surya sold him a fake stone. He called him a thief in front of the whole car.",
        "person:bayu": "The groom lost three games of chess in a row. His mind was somewhere else.",
        "person:maya": "The journalist left dinner early, at about five to ten.",
        "person:rangga": "The magician did card tricks at dinner. Pak Surya laughed at his sword.",
        "object:icepick": "My ice pick stayed on my counter all night. I used it at midnight for the General's ice.",
        "object:pills": "Pak Surya took one pill from a strip with his hot water at half past ten. He said it was his usual."
      }
    },
    {
      id: "bayu", name: "Bayu", role: "Honeymooner", core: true,
      about: "31. Married Citra on Saturday. Says he is a bank clerk from Jakarta. Compartment 5.",
      brief: "You are Bayu, on your honeymoon with Citra in compartment 5.",
      secret: "",
      dodge: [],
      answers: {
        "time:22:00": "At dinner with my wife. The gem dealer at the next table kept looking our way.",
        "time:22:30": "Back in 5. At about twenty to eleven Pak Surya stopped at our door and asked me for a light. I stepped out and we chatted in the corridor for a minute.",
        "time:23:30": "Playing chess with Pak Jenderal in the dining car. I lost badly.",
        "time:00:00": "Still at chess. At five past twelve the brakes went and the pieces flew everywhere. Then the conductor came running through, shouting.",
        "person:surya": "He asked me for a light and said he thought he knew my face from somewhere. I told him he was mistaken.",
        "person:citra": "My wife. We married on Saturday. She's the best thing that ever happened to me.",
        "person:haryo": "The General shouted at Pak Surya at dinner about a fake sapphire.",
        "person:rangga": "Pak Surya mocked the magician's sword at dinner. The magician laughed it off, but his eyes didn't.",
        "person:slamet": "The conductor sits at the front of the coach all night like a guard dog.",
        "object:strap": "His sample case had a thick leather strap with a brass buckle. He never let it out of his sight.",
        "object:latch": "They say there was blood on the window latch. Maybe someone hit him with it."
      }
    },
    {
      id: "citra", name: "Citra", role: "Honeymooner", core: false,
      about: "27. Married Bayu on Saturday. Compartment 5, next door to Pak Surya.",
      brief: "You are Citra, on your honeymoon with Bayu in compartment 5. Only a thin wall separates you from compartment 4. When Pak Surya walked into the dining car tonight, your heart stopped.",
      secret: "Three years ago you worked in Pak Surya's shop in Semarang. He fired you and accused you of stealing a ring, which you didn't. Bayu doesn't know.",
      dodge: ["person:surya"],
      answers: {
        "time:22:00": "At dinner with my husband. The gem dealer at the next table kept staring at us.",
        "time:22:30": "Back in 5. At about twenty to eleven Pak Surya stopped at our door and asked Bayu for a light. Bayu stepped out and they talked in the corridor for a minute. When he came back he said, 'Lonely old man.'",
        "time:23:00": "Bayu left at about ten past eleven; he said he'd get kretek at Cepu and then play chess with the General. I stayed in 5 reading. During the stop at Cepu I heard the door of 4 slide open, and a few minutes later slide shut. I thought Pak Surya was going to the toilet.",
        "time:23:30": "Reading in 5. Not a sound from next door.",
        "time:00:00": "At five past twelve the brakes threw my book off the bunk, and right then something heavy thumped against the wall from 4. Then the conductor was knocking and shouting.",
        "person:surya": "I worked in his shop three years ago. He fired me and said I'd stolen a ring. I hadn't. Bayu doesn't know.",
        "person:bayu": "We met six months ago and married on Saturday. He works in a bank in Jakarta. Everything happened so fast.",
        "person:maya": "The journalist kept asking me about Pak Surya at dinner. I told her nothing.",
        "person:rangga": "The magician sold me a trick deck at dinner. He's kind.",
        "person:haryo": "The General shouted at Pak Surya at dinner. The whole car heard.",
        "object:latch": "When they opened 4, the window latch handle was bent, with blood on it."
      }
    },
    {
      id: "haryo", name: "Pak Jenderal Haryo", role: "Retired general", core: false,
      about: "71. Retired army general, travelling alone. Compartment 3. Plays chess with anyone.",
      brief: "You are General (retired) Haryo. Last year Pak Surya sold you a star sapphire for your wife's anniversary. Last week a jeweller told you it was synthetic. Tonight you told Surya so, loudly, in front of everyone.",
      secret: "",
      dodge: [],
      answers: {
        "time:22:00": "At dinner. I told that crook Surya that the star sapphire he sold me is glass. I said it loudly. I'm not sorry.",
        "time:22:30": "Back to compartment 3 to change into my sarong. At ten to eleven I took my chess box to the dining car.",
        "time:23:00": "In the dining car with a glass of tea and a chess problem. Only Udin was there. Nobody came through either door until we pulled out of Cepu; then the young groom came in from the sleeper end and asked for a game.",
        "time:23:30": "Playing chess with the groom. He played like a man who'd seen a ghost. I took his queen in nine moves.",
        "time:00:00": "Still at chess. At five past twelve the brakes went and the pieces flew off the board. A few minutes later the conductor came through shouting for help.",
        "person:surya": "A thief with good manners. He sold me glass and called it a star sapphire.",
        "person:bayu": "When the boy sat down to play, his hands were ice cold and he kept looking at the door.",
        "person:rangga": "The magician did tricks at dinner. Surya called his sword a toy. It is a toy.",
        "person:maya": "The journalist wrote in her little notebook all through dinner.",
        "person:udin": "Udin brings your tea before you've asked for it.",
        "object:sword": "The magician's sword? I held it at dinner. The blade slides into the handle; it couldn't cut a banana."
      }
    },
    {
      id: "maya", name: "Maya Kusuma", role: "Journalist", core: false,
      about: "35. Investigative journalist from Jakarta. Compartment 2.",
      brief: "You are Maya Kusuma, an investigative journalist. For a year you've been trying to prove that Pak Surya sells smuggled stones. You booked this train because he was on it. You smoke kretek when you're nervous, and you've run out.",
      secret: "You left dinner at five to ten, let yourself into Pak Surya's unlocked compartment while he was still eating, and photographed his ledger. You were out by ten past ten.",
      dodge: ["time:22:00"],
      answers: {
        "time:22:00": "I left dinner at five to ten and let myself into Pak Surya's compartment while he was still eating. I photographed his ledger and was out by ten past. He never knew.",
        "time:22:30": "In my compartment, number 2, writing with the door shut.",
        "time:23:00": "At Cepu I got off by our front door and went to the stall for kretek, but she had none, only sweet tea and boiled peanuts. It was drizzling, so I stood under the stall's tarp the whole stop. The conductor was at our door; the magician was under the lamp at the back end with the stall lady's children. I didn't see anyone else get off.",
        "time:23:30": "Back on board, then I went to the dining car at about twenty-five to twelve for coffee. The General and the groom were at chess, with a pack of kretek on the table between them.",
        "time:00:00": "In the dining car with my coffee when the brakes went at five past twelve. Cups everywhere. Then the conductor came running.",
        "person:surya": "I've spent a year trying to prove he sells smuggled stones. Years ago he told me in an interview that he can't ride facing the engine without being sick. Funny what you remember.",
        "person:citra": "The bride went white when Pak Surya walked into the dining car. I think she knows him.",
        "person:bayu": "The groom is charming. A little too charming for a bank clerk.",
        "person:rangga": "The magician was out on the platform the whole stop, getting soaked for those kids.",
        "person:slamet": "The conductor and Pak Surya seemed to know each other very well.",
        "object:strap": "His sample case has a thick leather strap with a brass stud buckle. He never unbuckled it in public."
      }
    },
    {
      id: "rangga", name: "The Great Rangga", role: "Stage magician", core: true,
      about: "50. Touring stage magician and escape artist. Compartment 6, at the back.",
      brief: "You are Rangga, 'The Great Rangga', a touring magician on your way to a show in Surabaya. Your compartment, 6, is at the back end of coach 2, right by the toilet and the back door to the platform. Pak Surya mocked your trick sword at dinner.",
      secret: "Two years ago you pawned your late wife's pearl necklace with Pak Surya. You can't pay it back, and he refused to wait any longer.",
      dodge: ["person:surya"],
      answers: {
        "time:22:00": "At dinner doing card tricks for anyone who'd watch. Pak Surya laughed at my sword trick and said the blade couldn't cut butter. He's right. It can't.",
        "time:22:30": "In my compartment practising. At about twenty to eleven I heard Pak Surya's voice in the corridor near my door: '...in Surabaya. Think it over.' Then a door slid shut.",
        "time:23:00": "At Cepu I got off by the back door of our coach, next to my compartment, and did card tricks for the stall lady's children under the lamp right by that door, the whole stop, in the drizzle. Nobody else used that door; they'd have had to step round me. About halfway through the stop I saw a hand draw the curtain of compartment 4 shut from inside.",
        "time:23:30": "Back in 6 drying my cards on the heater. Quiet.",
        "time:00:00": "Dozing. The brakes at five past twelve threw me against the wall. Then shouting in the corridor.",
        "person:surya": "I pawned my late wife's pearl necklace with him two years ago. I can't pay, and he won't wait.",
        "person:maya": "The journalist was at the tea stall the whole stop, under the tarp.",
        "person:bayu": "At dinner the groom never looked at Pak Surya once. Odd, because everyone else did.",
        "person:citra": "She bought my trick deck at dinner. Lovely girl.",
        "person:slamet": "The conductor stood at the front door of our coach the whole stop at Cepu.",
        "object:sword": "My trick sword. The blade slides into the handle. It's been in my case in 6 all night."
      }
    }
  ],
  clues: [
    { id: "floor", title: "Compartment 4", text: "Pak Surya lies face down between the seats, in front of the window seat that faces the engine. His newspaper and reading glasses are under him. The seat facing backward is made up with his pillow and blanket." },
    { id: "latch", title: "The window latch", text: "The window latch handle is bent, with a smear of blood and a few grey beard hairs on it." },
    { id: "case", title: "The sample case", text: "Forty sapphires in their papers, untouched. The leather strap is buckled one hole tighter than the worn crease in the leather." },
    { id: "notebook", title: "Pak Surya's notebook", text: "Tonight's last page has been torn out. Pressed into the page beneath, you can just read: '...sure of it now. Police at Surabaya, unless...'" },
    { id: "timetable", title: "The conductor's timetable", text: "'Cepu arr 23:15, dep 23:25.' Pencilled in the margin in an old hand: 'Kali curve, brake hard, 00:05.'" },
    { id: "ticket", title: "Pak Surya's ticket", text: "In his jacket: punched at Semarang. Not punched after Cepu." },
    { id: "pills", title: "The pill strip", text: "In his jacket: a strip of sleeping pills in his own name, one gone." },
    { id: "staffcard", title: "Citra's handbag", text: "A three-year-old staff card from Surya Atmaja Gems, Semarang, with Citra's photo on it." },
    { id: "pawn", title: "Rangga's wallet", text: "A pawn ticket from Surya Atmaja Gems: 'one pearl necklace'. Stamped OVERDUE." },
    { id: "ring", title: "The General's coat", text: "A star sapphire ring, and a jeweller's report: 'synthetic, of little value'." },
    { id: "camera", title: "Maya's camera", text: "Twelve photos of ledger pages, time-stamped 22:02 to 22:09." },
    { id: "kretek", title: "Bayu's jacket", text: "A pack of kretek, three smoked, with a price sticker from the kiosk at Semarang station." }
  ],
  coroner: [
    "Time of death: between half past ten and half past midnight.",
    "He had taken a sleeping pill. It made him drowsy, but it did not kill him.",
    "He died of pressure on the neck. There is no stab wound, and no cut that could have killed him.",
    "The bruise on his forehead and the cut on his chin came after death: he hit the floor when he was already dead.",
    "Blood had settled in his legs and hips. After death he stayed sitting upright for at least half an hour before he fell.",
    "Around the neck: a smooth, even band two fingers wide, and the round print of a buckle stud under the left ear."
  ],
  solution: "sealed:eyJraWxsZXIiOiJiYXl1Iiwid2VhcG9uIjoic3RyYXAiLCJraWxsZXJCcmllZiI6IllvdSBraWxsZWQgUGFrIFN1cnlhLiAnQmF5dSB0aGUgYmFuayBjbGVyaycgaXMgYSBuYW1lIHlvdSd2ZSB1c2VkIGZvciBzaXggbW9udGhzOyB0aHJlZSB5ZWFycyBhZ28sIHVuZGVyIGFub3RoZXIgbmFtZSwgeW91IHNvbGQgU3VyeWEgYSBwYXJjZWwgb2YgZmFrZSBydWJpZXMuIEF0IGRpbm5lciBoZSByZWNvZ25pc2VkIHlvdSwgYW5kIGF0IHR3ZW50eSB0byBlbGV2ZW4sIG91dHNpZGUgeW91ciBkb29yLCBoZSB0b2xkIHlvdTogcGF5LCBvciB0aGUgcG9saWNlIG1lZXQgeW91IGF0IFN1cmFiYXlhLCBhbmQgeW91ciByaWNoIG5ldyB3aWZlIGxlYXJucyB3aG8geW91IGFyZS4gWW91J3ZlIHJpZGRlbiB0aGlzIGxpbmUgYmVmb3JlOiB5b3Uga25vdyB0aGUgY29uZHVjdG9yIHdhdGNoZXMgdGhlIGNvcnJpZG9yIGZyb20gdGhlIGZyb250IGFsbCBuaWdodCBleGNlcHQgYXQgdGhlIENlcHUgc3RvcCwgYW5kIHlvdSBrbm93IHRoZSBkcml2ZXIgYnJha2VzIGhhcmQgYXQgdGhlIEthbGkgY3VydmUgYXQgZml2ZSBwYXN0IG1pZG5pZ2h0LiBBdCB0ZW4gcGFzdCBlbGV2ZW4geW91IHRvbGQgQ2l0cmEgeW91J2QgYnV5IGtyZXRlayBhdCBDZXB1IGFuZCBoaWQgaW4gdGhlIHRvaWxldCBhdCB0aGUgYmFjayBlbmQuIFdoZW4gdGhlIHRyYWluIHN0b3BwZWQgYW5kIHRoZSBjb25kdWN0b3IgZ290IGRvd24sIHlvdSBzbGlwcGVkIGludG8gNC4gU3VyeWEgd2FzIGRyb3dzeSBmcm9tIGhpcyBwaWxsOyB5b3Ugc3RyYW5nbGVkIGhpbSB3aXRoIHRoZSBzdHJhcCBmcm9tIGhpcyBvd24gc2FtcGxlIGNhc2UsIHNhdCBoaW0gaW4gdGhlIHdpbmRvdyBzZWF0IGZhY2luZyB0aGUgZW5naW5lIHdpdGggaGlzIG5ld3NwYXBlciBvbiBoaXMgbGFwIGFuZCBoaXMgaGVhZCBhZ2FpbnN0IHRoZSBjdXJ0YWluLCBkcmV3IHRoZSBjdXJ0YWluLCB0b3JlIG91dCBoaXMgbm90ZWJvb2sgcGFnZSBhbmQgYnVja2xlZCB0aGUgc3RyYXAgYmFjayBvbiB0aGUgY2FzZS4gWW91IGhpZCBpbiB0aGUgdG9pbGV0IGFnYWluIHVudGlsIHRoZSB0cmFpbiBtb3ZlZCwgdGhlbiB3YWxrZWQgaW50byB0aGUgZGluaW5nIGNhciBhbmQgcGxheWVkIGNoZXNzIHdpdGggdGhlIEdlbmVyYWwgYWxsIHRocm91Z2ggdGhlICdtdXJkZXInOiBhdCAwMDowNSB0aGUgYnJha2luZyBwaXRjaGVkIHRoZSBib2R5IHRvIHRoZSBmbG9vciB3aXRoIGEgdGh1bXAuIFlvdXIgc3Rvcnk6IHlvdSBob3BwZWQgZG93biBhdCBDZXB1IGZvciBrcmV0ZWsuIiwiaG93IjoiQmF5dSBzdHJhbmdsZWQgUGFrIFN1cnlhIHdpdGggdGhlIHN0cmFwIGZyb20gaGlzIHNhbXBsZSBjYXNlIGR1cmluZyB0aGUgQ2VwdSBzdG9wICgyMzoxNS0yMzoyNSksIHRoZSBvbmx5IHRlbiBtaW51dGVzIHRoZSBjb25kdWN0b3Igd2Fzbid0IHdhdGNoaW5nIHRoZSBjb3JyaWRvci4gU3VyeWEgaGFkIHJlY29nbmlzZWQgaGltIGFzIHRoZSBjb24gbWFuIHdobyBvbmNlIHNvbGQgaGltIGZha2UgcnViaWVzLCBhbmQgd2FzIGdvaW5nIHRvIGNhbGwgdGhlIHBvbGljZSBhdCBTdXJhYmF5YS4gQmF5dSBzYXQgdGhlIGJvZHkgdXByaWdodCBpbiB0aGUgd2luZG93IHNlYXQgZmFjaW5nIHRoZSBlbmdpbmUsIGEgc2VhdCBTdXJ5YSBuZXZlciB1c2VkIGJlY2F1c2UgaXQgbWFkZSBoaW0gc2ljay4gT24gYSBzdHJhaWdodCB0cmFjayBpdCBzdGF5ZWQgcHV0LCBzbyB0aGUgY29uZHVjdG9yIHNhdyBhICdzbGVlcGluZycgbWFuIGF0IDIzOjQwLiBBdCAwMDowNSB0aGUgZHJpdmVyIGJyYWtlZCBoYXJkIGZvciB0aGUgS2FsaSBjdXJ2ZSwgYXMgaGUgZG9lcyBldmVyeSBuaWdodDsgdGhlIGJvZHkgcGl0Y2hlZCBmb3J3YXJkLCBjdXQgaXRzIGNoaW4gb24gdGhlIHdpbmRvdyBsYXRjaCBhbmQgaGl0IHRoZSBmbG9vciB3aXRoIHRoZSB0aHVtcCB0aGF0IGV2ZXJ5b25lIHRvb2sgZm9yIHRoZSBtdXJkZXIsIHdoaWxlIEJheXUgc2F0IGF0IGNoZXNzIGluIGZyb250IG9mIHRocmVlIHdpdG5lc3Nlcy4gSGlzIHN0b3J5IG9mIGJ1eWluZyBrcmV0ZWsgb24gdGhlIHBsYXRmb3JtIGZhbGxzIGFwYXJ0OiBub2JvZHkgdXNlZCB0aGUgYmFjayBkb29yLCB0aGUgc3RhbGwgaGFkIG5vIGtyZXRlaywgYW5kIGhpcyBzaGlydCB3YXMgZHJ5IGFmdGVyIHRoZSBkcml6emxlLiIsImdpdmVhd2F5cyI6WyJUaGUgZmFsbCBjYW1lIGFmdGVyIGRlYXRoIGFuZCB0aGUgYm9keSBzYXQgdXByaWdodCBmb3IgMzArIG1pbnV0ZXMgZmlyc3QgKGNvcm9uZXIpLCBzbyB0aGUgMDA6MDUgdGh1bXAgd2FzIHRoZSB0cmFpbiBicmFraW5nIGF0IHRoZSBLYWxpIGN1cnZlIChjb25kdWN0b3IsIFVkaW4sIHRoZSB0aW1ldGFibGUpLCBub3QgdGhlIG11cmRlci4gSGUgd2FzIGFscmVhZHkgZGVhZCB3aGVuIHRoZSBjb25kdWN0b3Igc2F3IGhpbSAnYXNsZWVwJyBhdCAyMzo0MC4iLCJQYWsgU3VyeWEgbmV2ZXIgcm9kZSBmYWNpbmcgdGhlIGVuZ2luZSAoVWRpbiwgTWF5YSkgYnV0IHdhcyBmb3VuZCBpbiB0aGUgc2VhdCBmYWNpbmcgaXQsIGhpcyBvd24gcGlsbG93IG9uIHRoZSBvdGhlciBzZWF0OiBzb21lb25lIHB1dCBoaW0gdGhlcmUuIiwiVGhlIGNvbmR1Y3RvciB3YXRjaGVkIHRoZSBjb3JyaWRvciBhbGwgZXZlbmluZyBleGNlcHQgZHVyaW5nIHRoZSBDZXB1IHN0b3A7IGR1cmluZyB0aGF0IHN0b3AgQ2l0cmEgaGVhcmQgdGhlIGRvb3Igb2YgNCBvcGVuIGFuZCBzaHV0LCBhbmQgUmFuZ2dhIHNhdyBhIGhhbmQgZHJhdyBpdHMgY3VydGFpbi4iLCJCYXl1IHNheXMgaGUgZ290IG9mZiBhdCB0aGUgYmFjayBkb29yIGF0IENlcHUgZm9yIGtyZXRlay4gUmFuZ2dhIHN0b29kIGF0IHRoYXQgZG9vciB0aGUgd2hvbGUgc3RvcCBhbmQgbm9ib2R5IHVzZWQgaXQ7IHRoZSBzdGFsbCBoYWQgbm8ga3JldGVrIChNYXlhKTsgaGlzIHNoaXJ0IHdhcyBkcnkgYWZ0ZXIgdGhlIGRyaXp6bGUgKFVkaW4pOyBoaXMgcGFjayBjYW1lIGZyb20gU2VtYXJhbmcuIiwiUGFrIFN1cnlhIHRvbGQgc29tZW9uZSBhdCB0aGUgZG9vciBvZiA1ICcuLi5pbiBTdXJhYmF5YS4gVGhpbmsgaXQgb3ZlcicsIGFuZCBoaXMgbm90ZWJvb2sgdGhyZWF0ZW5lZCB0aGUgcG9saWNlIGF0IFN1cmFiYXlhLiBUaGUgc2FwcGhpcmVzIHdlcmVuJ3QgdG91Y2hlZCwgc28gaXQgd2Fzbid0IGEgcm9iYmVyeS4iXSwiY292ZXIiOnsidGltZToyMzowMCI6IkkgbGVmdCBDaXRyYSByZWFkaW5nIGF0IGFib3V0IHRlbiBwYXN0IGVsZXZlbiBhbmQgd2FpdGVkIGF0IHRoZSBiYWNrIGVuZCBvZiBvdXIgY29hY2guIFdoZW4gd2Ugc3RvcHBlZCBhdCBDZXB1IEkgaG9wcGVkIGRvd24gYnkgdGhlIGJhY2sgZG9vciB0byBidXkga3JldGVrLCBnb3QgYmFjayBvbiBqdXN0IGJlZm9yZSB0aGUgd2hpc3RsZSBhbmQgd2VudCB0aHJvdWdoIHRvIHRoZSBkaW5pbmcgY2FyIGZvciBhIGdhbWUgd2l0aCBQYWsgSmVuZGVyYWwuIn0sImxpZXMiOnsicGVyc29uOnN1cnlhIjoiSSdkIG5ldmVyIHNlZW4gdGhlIG1hbiBiZWZvcmUgdG9uaWdodC4gSGUgYXNrZWQgZm9yIGEgbGlnaHQsIHRoYXQncyBhbGwuIiwidGltZToyMjozMCI6IkJhY2sgaW4gNSB3aXRoIENpdHJhLiBOb2JvZHkgY2FtZSBieSBhbGwgZXZlbmluZy4iLCJvYmplY3Q6c3RyYXAiOiJJIG5ldmVyIG5vdGljZWQgaGlzIGx1Z2dhZ2UuIn19"
};
