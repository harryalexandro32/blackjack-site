// Case 7. Format notes live in ./README.md.
export default {
  id: "wedding-eve",
  title: "The Wedding Eve",
  level: 1,
  setting: "A kampung house in Solo, on the midodareni night before a wedding",
  intro: "Tomorrow Sari marries Dimas. Tonight is midodareni: the groom's family visits the bride's house, the bride stays hidden in her room, and the yard is full of tent poles, fairy lights, frying oil and neighbours. The groom's uncle, Pakde Harjo, arrived at half past eight with his driver, his lawyer and a folder holding the wedding gift: a land certificate for the young couple. At five past eleven the caterer went behind the big tent to tip out old oil and found Pakde Harjo lying dead beside a folding chair. Nobody leaves the house tonight. Somebody here did it.",
  victim: { id: "harjo", name: "Pakde Harjo", about: "64, the groom's rich uncle, a landowner from Klaten who paid for half the wedding and never let anyone forget it. Diabetic, forbidden to smoke, smokes anyway." },
  times: ["21:00", "21:30", "22:00", "22:30", "23:00"],
  objects: [
    { id: "stake", name: "Tent stake", about: "Long iron stakes hold the big tent down, one at each corner." },
    { id: "wok", name: "Cast-iron wok", about: "Pak Slamet's huge frying wok in the kitchen tent at the back of the yard." },
    { id: "wire", name: "Decoration wire", about: "Rolls of thin wire for tying flowers and young coconut leaves to the arch and the tent." },
    { id: "kris", name: "Ceremonial kris", about: "The groom's kris for tomorrow, laid out on the offering table in the front room." },
    { id: "coffee", name: "Coffee", about: "Bu Endang made strong black coffee for the guests all evening." },
    { id: "chair", name: "Folding chair", about: "Stacks of steel folding chairs for tomorrow's three hundred guests." }
  ],
  cast: [
    {
      id: "sari", name: "Sari", role: "Bride",
      about: "25. Tomorrow's bride. By tradition she stays hidden in her room tonight.",
      brief: "You are Sari, and tomorrow you marry Dimas. Tonight, by tradition, you stay in your room and nobody from the groom's side may see you. Your back window looks out onto the back of the big tent.",
      secret: "",
      dodge: [],
      answers: {
        "time:21:00": "In my room, as tradition says. The make-up lady left at nine. I could hear Pakde Harjo laughing in the front tent.",
        "time:21:30": "In my room. Mbak Vina brought me the kris at about a quarter past nine. It was my late father's. I sat holding it for a long time.",
        "time:22:00": "In my room. At about ten past ten I peeked out of my back window. Pakde Harjo was sitting on a folding chair behind the tent, smoking where he thought nobody could see. Someone came along the side of the house toward him: a man, I think, but the bulb was behind him and I only saw a shape. I closed the curtain. A bride mustn't be seen tonight.",
        "time:22:30": "In my room. The lights went out for a few minutes at about twenty past ten. When they came back on, everything outside was quiet.",
        "time:23:00": "In my room until I heard Pak Slamet shouting. Then I broke tradition and ran out.",
        "person:harjo": "Last month he told me the gift was a piece of land for Dimas and me. Then he laughed and said, 'If Bram hasn't lost it.' I didn't understand.",
        "person:dimas": "Dimas owes his uncle money. He's ashamed of it.",
        "person:endang": "Mama hasn't forgiven Pakde for what he said about my late father at the engagement.",
        "person:vina": "Mbak Vina has been wonderful. She thinks of everything.",
        "person:bram": "I've only met him once, at the engagement. He kept looking at his phone.",
        "object:kris": "It was my late father's kris. It's been on my dressing table since a quarter past nine. I never let it out of my sight.",
        "object:chair": "Pakde sat on a folding chair behind the tent to smoke."
      }
    },
    {
      id: "dimas", name: "Dimas", role: "Groom",
      about: "27. Tomorrow's groom. Pakde Harjo's nephew.",
      brief: "You are Dimas, and tomorrow you marry Sari. Your uncle Pakde Harjo paid for your schooling and half this wedding, and he reminds you of it every chance he gets.",
      secret: "You owe Pakde Harjo fifty million rupiah from your failed coffee shop. At half past nine he took you aside and said that if you didn't pay it back within a year, he'd tell Sari's family.",
      dodge: ["person:harjo"],
      answers: {
        "time:21:00": "In the front tent with Pakde and the men. He told everyone the story of how he paid for my school. Again.",
        "time:21:30": "Pakde pulled me aside by the gate for a minute, then went off round the side of the house with Pak Bram. I went back to the cards.",
        "time:22:00": "Playing cards in the front tent with my cousins and the neighbours, from ten until eleven. I didn't leave the table. At about ten Pak Bram got up and said he was going to sit in the car with his papers.",
        "time:22:30": "Still at cards. The lights went out for a few minutes at about twenty past ten. At about half past, Pak Bram sat down next to me, out of breath. The bottoms of his trousers were wet and muddy.",
        "time:23:00": "Still at the card table when Pak Slamet started shouting. I ran round the back. Pakde was on the ground by his chair, a kretek still in his fingers.",
        "person:harjo": "I owe him fifty million. Tonight he told me to pay it back within a year or he'd tell Sari's family.",
        "person:bram": "Pak Bram handles all of Pakde's land. Pakde has trusted him with everything for fifteen years.",
        "person:slamet": "Pak Slamet's food is the best in Solo. Pakde didn't want to pay for it.",
        "person:endang": "My mother-in-law-to-be. She's been polite to Pakde all night, through her teeth.",
        "person:udin": "Just before nine I saw Pakde at his car, jabbing his finger at Udin.",
        "object:kris": "My kris for tomorrow was on the offering table. Mbak Vina took it to Sari's room."
      }
    },
    {
      id: "endang", name: "Bu Endang", role: "Bride's mother",
      about: "52. Sari's mother, a widow. The house is hers.",
      brief: "You are Bu Endang, Sari's mother. Your husband died three years ago. Tonight you are hosting the groom's family in your house, and Pakde Harjo is the guest you'd most like to see leave.",
      secret: "At the engagement Pakde Harjo insulted your late husband. Tonight you put three spoons of sugar in his coffee on purpose, knowing he is diabetic. Petty, and you're ashamed. He only took one sip.",
      dodge: ["object:coffee"],
      answers: {
        "time:21:00": "Serving coffee in the front tent. Pakde Harjo tasted his and asked if I was trying to kill him. I smiled and took it away.",
        "time:21:30": "In the kitchen of the house, making more coffee and wrapping the gift trays for tomorrow with the neighbour women.",
        "time:22:00": "On the front porch with the neighbour women, folding napkins into swans for tomorrow, from ten until eleven. From there I could see Mbak Vina up her ladder at the gate the whole time.",
        "time:22:30": "Still on the porch. The lights went out at about twenty past ten and we all shrieked. Pak Slamet ran out front to fill the generator, and we laughed at him.",
        "time:23:00": "On the porch. When Pak Slamet shouted from the back, I ran round with everyone else.",
        "person:harjo": "He paid for half of this wedding and reminded us of it every hour.",
        "person:slamet": "Pak Slamet has cooked for this kampung for twenty years. He shouts, but he's never hurt anything that wasn't already a chicken.",
        "person:bram": "Pak Bram wouldn't touch my food. He said he had a weak stomach.",
        "person:dimas": "A good boy. Too soft with that uncle of his.",
        "person:sari": "My daughter hasn't left her room since sunset, as is proper.",
        "object:coffee": "I put three sugars in his coffee. On purpose. He insulted my husband. It was childish. He only took one sip."
      }
    },
    {
      id: "vina", name: "Mbak Vina", role: "Wedding organiser", core: true,
      about: "30. The wedding organiser, clipboard in hand, up and down a ladder all night.",
      brief: "You are Vina, the wedding organiser. Tonight you are finishing the decorations and checking everything for tomorrow. You spent most of the evening up a ladder at the front gate.",
      secret: "",
      dodge: [],
      answers: {
        "time:21:00": "Running about with my clipboard. Bu Endang brought Pakde Harjo his coffee in the front tent and he made a face and said, 'Are you trying to kill me, Bu?' Everyone laughed except her.",
        "time:21:30": "On my way to the side of the house for more wire I passed Pakde and Pak Bram talking in low voices. I heard Pakde say, 'After the wedding, Bram, we go through every rupiah. Every one.' They stopped when they saw me.",
        "time:22:00": "Up a ladder at the front gate tying janur onto the arch, from ten until about half past. Pakde's car was parked right below me. Udin was alone in it, stretched across the back seat with the radio on, snoring. Nobody else came near it.",
        "time:22:30": "The lights went out at about twenty past ten and I nearly fell off the ladder. At about half past, as I climbed down, I saw Pak Bram come out of the narrow alley at the side of the house and wipe his shoes on the grass. Then he went into the front tent.",
        "time:23:00": "In the front tent checking tomorrow's seating plan when Pak Slamet started shouting from the back.",
        "person:harjo": "He changed the decorations three times by phone this week. Gold, not silver. Then silver.",
        "person:sari": "The bride hasn't left her room since sunset. She did ask me to bring her the kris.",
        "person:dimas": "The groom has been playing cards in the front tent all night. Losing.",
        "person:slamet": "Pak Slamet shouted at Pakde over money at about a quarter past nine. Pakde won't pay the rest until he's tasted the rendang.",
        "person:bram": "Pak Bram never lets go of that gift folder.",
        "person:udin": "Udin hasn't left that car all night. Pak Slamet even sent his dinner out to him.",
        "object:kris": "I moved the kris from the offering table to Mbak Sari's room at about a quarter past nine, for safe keeping. She asked me to. It's still there.",
        "object:wire": "My wire was up the ladder with me the whole time.",
        "object:stake": "When the tent men finished at six, all four corner stakes were in."
      }
    },
    {
      id: "slamet", name: "Pak Slamet", role: "Caterer",
      about: "58. The caterer. Loud, red-faced, cooking for three hundred in a kitchen tent at the back of the yard.",
      brief: "You are Pak Slamet, the caterer. You've been frying in the kitchen tent at the back of the yard all evening. Pakde Harjo still owes you the second deposit.",
      secret: "",
      dodge: [],
      answers: {
        "time:21:00": "In the kitchen tent at the back, frying. I sent Udin a plate of chicken.",
        "time:21:30": "At about a quarter past nine I went to the front tent and asked Pakde Harjo for the second deposit. He said not until he'd tasted the rendang. I raised my voice. I'm not proud of it. Then back to my kitchen.",
        "time:22:00": "In the kitchen tent with two gas burners roaring. You can't hear yourself think in there. The kitchen tent is on the far side of the yard from where Pakde was sitting; the big tent is in between.",
        "time:22:30": "At about twenty past ten the generator ran dry and the lights went out. I went out front by the road and filled it. Udin was alone in Pakde's car, snoring across the back seat. Then back to my wok.",
        "time:23:00": "At five past eleven I took the old oil round behind the big tent to tip it in the drain. Pakde was lying beside a folding chair. I shouted until everyone came.",
        "person:harjo": "He'd argue the price of a peanut.",
        "person:bram": "Pak Bram asked me twice for a receipt for the first deposit. He said Pakde 'checks everything now'.",
        "person:udin": "Udin's a good lad. Hungry, too.",
        "person:endang": "Bu Endang gave me coffee at nine. Black, no sugar, the way it should be.",
        "object:wok": "My wok was on the burner all night, full of hot oil. Nobody lifts that thing but me.",
        "object:stake": "When I went round the back at eleven, the back corner of the big tent was sagging. One of the stakes was gone."
      }
    },
    {
      id: "udin", name: "Udin", role: "Uncle's driver", core: true,
      about: "34. Pakde Harjo's driver for eleven years.",
      brief: "You are Udin, Pakde Harjo's driver for eleven years. Tonight you've been waiting in his car, parked by the front gate.",
      secret: "Just before nine Pakde came out to the car and fired you. He'd found out that you take his car out at night for paid rides. After the wedding, he said, you're finished.",
      dodge: ["time:21:00"],
      answers: {
        "time:21:00": "Just before nine Pakde came out to the car and fired me. He'd found out I take his car out at night for paid rides. After the wedding, he said, I'm finished.",
        "time:21:30": "In the car by the front gate, sulking, with the radio on.",
        "time:22:00": "Lying across the back seat of the car with the radio on, from ten until half past. The door was open a crack for air. Nobody got in. Those doors squeak like a goat; I'd have known.",
        "time:22:30": "Still in the car. At about twenty past ten the lights in the yard went out for a few minutes and Pak Slamet came out front to fill the generator. I went back to sleep.",
        "time:23:00": "Someone shouting at the back of the house woke me up. I ran round. Pakde was lying by a chair.",
        "person:harjo": "Eleven years I drove him. He never once said thank you.",
        "person:bram": "Pak Bram has been nervous all week. On the way here he kept phoning someone and stopping whenever Pakde looked at him.",
        "person:sari": "Mbak Sari waved to me from her window this afternoon. Kind girl.",
        "person:dimas": "Mas Dimas once borrowed Pakde's car and dented it. Pakde never let him forget it.",
        "person:slamet": "The caterer brought me a plate of fried chicken at nine. Good man.",
        "object:coffee": "Pakde's coffee at home is black, no sugar. Doctor's orders."
      }
    },
    {
      id: "bram", name: "Pak Bram", role: "Uncle's lawyer", core: true,
      about: "50. Pakde Harjo's lawyer for fifteen years, in a white shirt and office shoes. He handles all the family's land.",
      brief: "You are Pak Bram, Pakde Harjo's lawyer for fifteen years. You handle all his land, and you brought the gift folder with tomorrow's land certificate.",
      secret: "",
      dodge: [],
      answers: {
        "time:21:00": "In the front tent beside Pakde Harjo with the gift folder on my knee. Bu Endang brought him coffee. He said it was full of sugar.",
        "time:21:30": "Pakde took me round the side of the house to talk about his estate.",
        "time:22:30": "At about half past ten I came into the front tent and sat down with Dimas.",
        "time:23:00": "In the front tent when the caterer started shouting. I ran round the back with everyone.",
        "person:harjo": "My client for fifteen years. A hard man with money, and with people.",
        "person:udin": "The driver. Pakde wasn't pleased with him tonight.",
        "person:slamet": "The caterer shouted at Pakde about money in front of everyone.",
        "person:endang": "Bu Endang and Pakde don't like each other. You could see it over the coffee.",
        "person:dimas": "Dimas owes his uncle a lot of money. Fifty million, I believe.",
        "person:vina": "Busy girl. Up and down that ladder all night.",
        "person:sari": "I haven't seen the bride. She stays in her room tonight, as tradition says."
      }
    }
  ],
  clues: [
    { id: "corner", title: "The back corner of the tent", text: "The rope hangs loose and the corner sags. Its iron stake has been pulled out of the ground." },
    { id: "drain", title: "The drain behind the house", text: "An iron tent stake lies in the muddy drain, with rust and blood on its thick end." },
    { id: "shoes", title: "Shoes at the front door", text: "Among the guests' sandals stands one pair of black leather office shoes. They've been wiped, but wet mud and grass are caught in the stitching." },
    { id: "folder", title: "The gift folder", text: "A land certificate in Dimas and Sari's names. Clipped to it, a note in Pakde's handwriting: 'Check this at the land office on Monday. Bram says it's fine.'" },
    { id: "phone", title: "Pakde Harjo's phone", text: "His last message, sent at 21:40 to his accountant: 'After the wedding we go through Bram's books. All of them. Tell no one.'" },
    { id: "car", title: "Pakde's car", text: "A pillow and a blanket across the back seat, the radio tuned to a dangdut station. The front passenger seat is piled high with wrapped gift boxes." },
    { id: "coffee", title: "Pakde's coffee", text: "His glass is still on the front table, almost full and very sweet. He took one sip." },
    { id: "offering", title: "The offering table", text: "The groom's ceremonial kris is missing from the offering table in the front room." },
    { id: "chair", title: "The folding chair", text: "Behind the tent, a folding chair knocked onto its side, with a kretek packet and a lighter beside it. Pakde was smoking alone here." },
    { id: "genset", title: "The generator", text: "Out front by the road. Its diesel tank was refilled tonight; a jerrycan stands beside it." },
    { id: "invoice", title: "Pak Slamet's invoice", text: "'Second deposit: UNPAID', underlined twice. In the margin: 'Rendang first, says Pakde.'" },
    { id: "window", title: "The bride's window", text: "It looks straight onto the back of the big tent and the spot where Pakde sat, lit by a single bulb." }
  ],
  coroner: [
    "Time of death: between ten and eleven o'clock.",
    "Killed by blows to the back of the head. No poison in his blood or his coffee, no cuts, no marks on his neck.",
    "The blows came from something long, heavy and made of iron or steel, swung like a club.",
    "He died early in that hour, between ten past ten and half past ten, with a half-smoked kretek in his fingers.",
    "Rust flakes and wet soil in the wounds."
  ],
  solution: "sealed:eyJraWxsZXIiOiJicmFtIiwid2VhcG9uIjoic3Rha2UiLCJraWxsZXJCcmllZiI6IllvdSBraWxsZWQgUGFrZGUgSGFyam8uIEZvciB5ZWFycyB5b3UndmUgYmVlbiBxdWlldGx5IHNlbGxpbmcgaGlzIGxhbmQgYW5kIGtlZXBpbmcgdGhlIG1vbmV5LCBpbmNsdWRpbmcgdGhlIHBsb3QgaW4gdG9tb3Jyb3cncyBnaWZ0LiBBdCBoYWxmIHBhc3QgbmluZSBoZSB0b2xkIHlvdSB0aGF0IGFmdGVyIHRoZSB3ZWRkaW5nIGhlJ2QgZ28gdGhyb3VnaCBldmVyeSBydXBpYWguIEF0IHRlbiB5b3UgdG9sZCBEaW1hcyB5b3Ugd2VyZSBnb2luZyB0byBzaXQgaW4gdGhlIGNhciB3aXRoIHlvdXIgcGFwZXJzLCBidXQgaW5zdGVhZCB5b3Ugc2xpcHBlZCBkb3duIHRoZSBuYXJyb3cgYWxsZXkgYXQgdGhlIHNpZGUgb2YgdGhlIGhvdXNlLiBQYWtkZSB3YXMgc21va2luZyBhbG9uZSBiZWhpbmQgdGhlIHRlbnQuIFlvdSBwdWxsZWQgdGhlIGlyb24gc3Rha2Ugb3V0IG9mIHRoZSB0ZW50J3MgYmFjayBjb3JuZXIsIGhpdCBoaW0gZnJvbSBiZWhpbmQsIGFuZCB0aHJldyB0aGUgc3Rha2UgaW4gdGhlIGRyYWluLiBZb3UgY2FtZSBiYWNrIG91dCBvZiB0aGUgYWxsZXkgYXQgaGFsZiBwYXN0IHRlbiwgd2lwZWQgeW91ciBzaG9lcyBvbiB0aGUgZ3Jhc3MgYW5kIHNhdCBkb3duIHdpdGggRGltYXMuIFlvdXIgc3Rvcnk6IGZyb20gdGVuIHRvIGhhbGYgcGFzdCB5b3Ugc2F0IGluIHRoZSBmcm9udCBvZiBQYWtkZSdzIGNhciByZWFkaW5nIHRoZSBnaWZ0IHBhcGVycyB3aGlsZSBVZGluIGRvemVkIGluIHRoZSBiYWNrLiIsImhvdyI6IlBhayBCcmFtIGtpbGxlZCBQYWtkZSBIYXJqbyB3aXRoIGFuIGlyb24gdGVudCBzdGFrZS4gUGFrZGUgaGFkIGZvdW5kIG91dCB0aGF0IEJyYW0gd2FzIHNlbGxpbmcgaGlzIGxhbmQgYmVoaW5kIGhpcyBiYWNrIGFuZCBwbGFubmVkIHRvIGdvIHRocm91Z2ggaGlzIGJvb2tzIGFmdGVyIHRoZSB3ZWRkaW5nLiBBdCB0ZW4gQnJhbSBzYWlkIGhlIHdhcyBnb2luZyB0byB0aGUgY2FyLCBidXQgaGUgd2VudCBkb3duIHRoZSBzaWRlIGFsbGV5IGluc3RlYWQsIHB1bGxlZCBhIHN0YWtlIGZyb20gdGhlIGJhY2sgY29ybmVyIG9mIHRoZSB0ZW50IGFuZCBzdHJ1Y2sgUGFrZGUgZnJvbSBiZWhpbmQgd2hpbGUgaGUgc2F0IHNtb2tpbmcgYXQgYWJvdXQgMjI6MTUuIEhlIHRocmV3IHRoZSBzdGFrZSBpbiB0aGUgZHJhaW4gYW5kIGNhbWUgYmFjayBvdXQgb2YgdGhlIGFsbGV5IGF0IDIyOjMwIHdpdGggbXVkZHkgc2hvZXMgYW5kIHRyb3VzZXJzLiIsImdpdmVhd2F5cyI6WyJCcmFtIHNheXMgaGUgc2F0IGluIFBha2RlJ3MgY2FyIGZyb20gMjI6MDAgdG8gMjI6MzAsIGJ1dCBVZGluIGxheSBpbiB0aGF0IGNhciB0aGUgd2hvbGUgdGltZSBhbmQgc2F5cyBub2JvZHkgZ290IGluLiBWaW5hLCBvbiBoZXIgbGFkZGVyIHJpZ2h0IGFib3ZlIGl0LCBzYXcgVWRpbiBhbG9uZSwgYW5kIHNvIGRpZCBTbGFtZXQgYXQgMjI6MjAuIiwiVmluYSBzYXcgQnJhbSBjb21lIG91dCBvZiB0aGUgc2lkZSBhbGxleSBhdCBhYm91dCAyMjozMCBhbmQgd2lwZSBoaXMgc2hvZXM7IERpbWFzIHNhdyBtdWQgb24gaGlzIHRyb3VzZXJzOyBtdWQgYW5kIGdyYXNzIGluIGhpcyBzaG9lcy4iLCJUaGUgd2VhcG9uOiBsb25nLCBoZWF2eSBpcm9uIHdpdGggcnVzdCBhbmQgc29pbCBpbiB0aGUgd291bmRzLiBBIHN0YWtlIHdhcyBtaXNzaW5nIGZyb20gdGhlIHRlbnQncyBiYWNrIGNvcm5lciBhbmQgdHVybmVkIHVwIGluIHRoZSBkcmFpbi4iLCJNb3RpdmU6IFBha2RlIHRvbGQgQnJhbSAnYWZ0ZXIgdGhlIHdlZGRpbmcsIHdlIGdvIHRocm91Z2ggZXZlcnkgcnVwaWFoJyBhbmQgdGV4dGVkIGhpcyBhY2NvdW50YW50IHRvIGNoZWNrIEJyYW0ncyBib29rcy4iXSwiY292ZXIiOnsidGltZToyMjowMCI6IkZyb20ganVzdCBhZnRlciB0ZW4gdW50aWwgaGFsZiBwYXN0IEkgc2F0IGluIHRoZSBmcm9udCBvZiBQYWtkZSdzIGNhciBvdXQgYnkgdGhlIGdhdGUsIHJlYWRpbmcgdGhyb3VnaCB0aGUgZ2lmdCBwYXBlcnMgYnkgdGhlIGxpdHRsZSByb29mIGxpZ2h0LiBVZGluIHdhcyBkb3ppbmcgaW4gdGhlIGJhY2suIn0sImxpZXMiOnsicGVyc29uOnVkaW4iOiJVZGluIHdhcyBpbiB0aGUgY2FyIHdpdGggbWUgZnJvbSB0ZW4gdW50aWwgaGFsZiBwYXN0LCBoYWxmIGFzbGVlcCBpbiB0aGUgYmFjay4iLCJ0aW1lOjIxOjMwIjoiSW4gdGhlIGZyb250IHRlbnQgd2l0aCBldmVyeW9uZS4gSSBuZXZlciBsZWZ0IGl0LiJ9fQ=="
};
