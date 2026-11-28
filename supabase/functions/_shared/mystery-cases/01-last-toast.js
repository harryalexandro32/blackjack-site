// Case 1. Format notes live in ./README.md. The solution block is sealed (base64) by tools/mystery-seal.mjs so
// reading this file doesn't spoil the case; the engine opens it with openSolution().
export default {
  id: "last-toast",
  title: "The Last Toast",
  level: 2,
  setting: "A family villa in Puncak, on Pak Hartono's 70th birthday",
  intro: "The whole family drove up to the villa in Puncak for Pak Hartono's 70th birthday dinner. Dinner went late, the cake was late, and the toast at ten never happened. At a quarter past ten the cook found Pak Hartono dead at the bottom of his wine cellar. The road down the mountain is closed by a landslide until morning. Nobody leaves, and somebody at this table did it.",
  victim: { id: "hartono", name: "Pak Hartono", about: "70, founder of Hartono & Darmawan Trading. Proud, stubborn, diabetic, and very fond of his wine cellar." },
  times: ["20:00", "20:30", "21:00", "21:30", "22:00"],
  objects: [
    { id: "bottle", name: "Wine bottle", about: "The cellar holds about four hundred bottles, some of them magnums." },
    { id: "bar", name: "Iron shelf bar", about: "Heavy square iron bars hold up the cellar shelves." },
    { id: "snuffer", name: "Brass candle snuffer", about: "There is one on every table in the villa." },
    { id: "shears", name: "Garden shears", about: "They hang on the terrace wall by the potted plants." },
    { id: "bag", name: "Doctor's bag", about: "Dr. Wibowo's black leather bag. It sat in the hall all evening." },
    { id: "corkscrew", name: "Corkscrew", about: "A heavy waiter's corkscrew with a folding blade." }
  ],
  cast: [
    {
      id: "rudi", name: "Rudi", role: "Eldest son", core: true,
      about: "45. Runs a car dealership that is quietly going under.",
      brief: "You are Rudi, Pak Hartono's eldest son and Kirana's father. Papa thought you were a failure, and lately he had reason to: you owe a lot of money to a loan shark, and you have been dodging his calls for weeks. You are left-handed.",
      secret: "From about 21:20 to 21:50 you were at the far end of the garden on the phone to the loan shark, begging for more time. Nobody in the family knows about the debt.",
      dodge: ["time:21:30"],
      answers: {
        "time:20:00": "At dinner. Papa gave a long speech about family. I didn't eat much.",
        "time:20:30": "Still at dinner. I stepped out once to check my phone.",
        "time:21:00": "In the hall for a bit, then I went out into the garden at about a quarter past nine.",
        "time:21:30": "At the far end of the garden on a phone call, from about twenty past nine until ten to ten. From there you can see the whole terrace. Kirana was sketching out there at first. Around twenty to ten somebody came out of the little side door at the end of the terrace. Too dark to see who. A few minutes later Om Darmawan was standing on the terrace, smoking.",
        "time:22:00": "I came in just before ten and waited for the toast in the living room with Om Darmawan and my stepmother.",
        "person:hartono": "We hadn't been close for years. He thought I was a failure. Maybe he was right.",
        "person:darmawan": "Om Darmawan and Papa were fighting about money this month. Last week I heard Papa on the phone say 'the numbers don't add up, Dar'.",
        "person:lestari": "My stepmother. Everyone says she married Papa for his money.",
        "person:wibowo": "The doctor guards that bag like his life depends on it. I think he takes things from it himself.",
        "person:kirana": "My daughter. The only thing in my life I got right.",
        "person:ningsih": "Bu Ningsih raised me more than my parents did.",
        "object:bottle": "Papa promised a special toast at ten. He loved his wine more than his children.",
        "object:bar": "One of the cellar shelves was wobbly last month. Papa had all the bars tightened."
      }
    },
    {
      id: "lestari", name: "Lestari", role: "Second wife",
      about: "48. Married Pak Hartono twelve years ago. The family never warmed to her.",
      brief: "You are Lestari, Pak Hartono's second wife. You did love him, in your way, but the marriage had gone cold. For a year now you have been seeing Dr. Wibowo in secret.",
      secret: "From about 21:15 to 21:45 you were alone with Dr. Wibowo in the library.",
      dodge: ["time:21:30"],
      answers: {
        "time:20:00": "At dinner, at my husband's right hand.",
        "time:20:30": "Still at dinner. Hartono and Darmawan had a tense little whisper over the soup. Hartono smiled it away for the toast.",
        "time:21:00": "In the living room with Hartono and Darmawan. At about ten past nine Hartono said he'd fetch the 1998 magnum for a toast at ten, 'the year we started the company'. He went off toward the kitchen corridor.",
        "time:21:30": "In the library with Dr. Wibowo, from a quarter past nine until a quarter to ten. Just the two of us. Hartono didn't know.",
        "time:22:00": "Back in the living room before ten. Darmawan came in from the terrace a few minutes before ten, smelling of smoke. Rudi came in from the garden.",
        "person:hartono": "My husband. Twenty-two years older than me. I know what people say.",
        "person:darmawan": "When Darmawan came in from the terrace he kept dabbing at his right sleeve with a napkin. He said he'd spilled something.",
        "person:rudi": "Rudi hates me. He thinks I'm stealing his inheritance.",
        "person:wibowo": "Dr. Wibowo is very dear to me.",
        "person:kirana": "Kirana was Hartono's favourite. Everybody knew it.",
        "person:ningsih": "Ningsih has never liked me.",
        "object:bottle": "Hartono said he'd fetch the 1998 magnum. Darmawan heard it too: he was standing right next to me.",
        "object:bag": "The doctor's bag was in the hall by the stairs all evening."
      }
    },
    {
      id: "wibowo", name: "Dr. Wibowo", role: "Family doctor",
      about: "55. Has looked after the Hartono family for twenty years.",
      brief: "You are Dr. Wibowo, the family doctor and an old friend of the house. You have two things to hide: you are having an affair with Lestari, and for months you have been taking strong painkillers from your own bag.",
      secret: "From about 21:15 to 21:45 you were in the library with Lestari. The painkillers missing from your bag are the ones you took yourself.",
      dodge: ["time:21:30", "object:bag"],
      answers: {
        "time:20:00": "At dinner. Hartono asked me to check his blood pressure before dessert.",
        "time:20:30": "I checked Hartono's blood pressure in the hall at about half past eight. High, but he was fine. He said a business matter was 'upsetting his heart'.",
        "time:21:00": "In the hall, packing my things, and then in the library.",
        "time:21:30": "In the library with Lestari, from a quarter past nine until a quarter to ten.",
        "time:22:00": "In the living room at ten for the toast. When Ningsih screamed I ran down. He had been dead perhaps half an hour or more.",
        "person:hartono": "A difficult patient. Diabetic, but well managed.",
        "person:darmawan": "Earlier this week Darmawan asked me whether Hartono's heart could take 'a big shock'. An odd question, I thought.",
        "person:lestari": "Lestari is... more than a friend to me.",
        "person:rudi": "Rudi's hands were shaking at dinner. Stress, I'd say.",
        "object:bag": "Hartono took one insulin vial from my bag himself before dinner. I watched him do it. The missing painkillers... I took those. I take them myself.",
        "object:bottle": "There was no broken glass near the body."
      }
    },
    {
      id: "ningsih", name: "Bu Ningsih", role: "Cook",
      about: "60. Has cooked for the Hartono family for thirty years. She found the body.",
      brief: "You are Bu Ningsih, the family cook for thirty years. You know everyone's habits, from how they take their coffee to which side they want their cutlery on. You found Pak Hartono at the bottom of the cellar.",
      secret: "",
      dodge: [],
      answers: {
        "time:20:00": "Serving dinner.",
        "time:20:30": "Serving. Pak Hartono and Pak Darmawan stopped talking every time I came near. Pak Darmawan's face was red.",
        "time:21:00": "In the kitchen with the cake. At about a quarter past nine Pak Hartono walked past the kitchen toward the cellar corridor, humming, swinging the cellar key.",
        "time:21:30": "From twenty past nine to half past nine I was in the pantry at the back, looking for birthday candles. From the pantry I heard the cellar door in the corridor creak. I thought Pak Hartono was going down again.",
        "time:22:00": "At a quarter past ten the cake was ready and Pak Hartono still hadn't come up, so I went down. He was lying face down by the racks. I screamed.",
        "person:hartono": "A hard man, but fair to me. Thirty years.",
        "person:darmawan": "Pak Darmawan always has his cutlery set on the left. Thirty years, I never forget.",
        "person:rudi": "Mas Rudi eats left-handed too. I've set his spoon on the left since he was a little boy.",
        "person:lestari": "Bu Lestari and the doctor are always disappearing together. It's not my place to say more.",
        "person:kirana": "Non Kirana went upstairs after dessert and came down with her sketchbook.",
        "person:wibowo": "The doctor looks tired lately.",
        "object:corkscrew": "The kitchen corkscrew was in its drawer all night. Pak Hartono kept his own in his jacket pocket.",
        "object:bar": "When I found him, all the iron shelf bars were in place. Nothing was knocked over.",
        "object:bottle": "No broken glass. Just a few drops of red wine on the floor by the back stairs.",
        "object:snuffer": "I put out the snuffers myself. When I cleared up afterwards, every one was where I'd left it."
      }
    },
    {
      id: "kirana", name: "Kirana", role: "Granddaughter", core: true,
      about: "22. Rudi's daughter, an art student in Bandung.",
      brief: "You are Kirana, Pak Hartono's granddaughter. Grandpa was the only one in the family who believed in your art. After dessert you fetched your sketchbook and went out to draw the moon from the terrace.",
      secret: "Last week Grandpa told you he had changed his will and left you the villa. You haven't told anyone, not even your father.",
      dodge: ["person:hartono"],
      answers: {
        "time:20:00": "At dinner, next to Grandpa. He was in a great mood, joking with everyone except Om Darmawan.",
        "time:20:30": "Still at dinner. Grandpa and Om Darmawan were whispering, and Grandpa's face went hard. Then he laughed it off.",
        "time:21:00": "After dessert I went up to my room for my sketchbook and came down at about a quarter past nine.",
        "time:21:30": "On the terrace from a quarter past nine until about twenty-five to ten, sketching the moon. Completely alone: nobody came out the whole time. Then I went upstairs.",
        "time:22:00": "In my room with headphones on. I came down when I heard Bu Ningsih scream.",
        "person:hartono": "Grandpa believed in me when nobody else did. Last week he told me he'd changed his will: the villa goes to me.",
        "person:darmawan": "Om Darmawan taught me chess when I was little. Tonight Grandpa looked at him like he was a stranger.",
        "person:rudi": "Papa's been nervous for weeks. He keeps going outside to take phone calls.",
        "person:lestari": "She's barely twenty years older than me. She and Dr. Wibowo are always together.",
        "person:wibowo": "His hands shake sometimes.",
        "person:ningsih": "Bu Ningsih is basically my second grandmother.",
        "object:shears": "The garden shears hung on the terrace wall by the plants the whole time I was out there.",
        "object:snuffer": "There was a brass snuffer on the terrace table. I moved it so I could draw the candle.",
        "object:bottle": "Grandpa's cellar has a back staircase that comes up to the little side door at the end of the terrace. I used to hide on those stairs when I was small."
      }
    },
    {
      id: "darmawan", name: "Pak Darmawan", role: "Business partner", core: true,
      about: "66. Pak Hartono's partner for 28 years, and his oldest friend.",
      brief: "You are Darmawan, Pak Hartono's business partner for 28 years and his oldest friend. Business has been hard lately, and Hartono had been asking a lot of questions about the accounts.",
      secret: "",
      dodge: [],
      answers: {
        "time:20:00": "At the table with everyone. Hartono gave a speech about family and loyalty. He looked at me when he said 'loyalty'.",
        "time:20:30": "Still at dinner. Hartono and I had a few quiet words about the company. Nothing unusual between partners.",
        "time:21:00": "In the living room with Hartono and Lestari. At about ten past nine he said he'd fetch something special for the toast at ten.",
        "time:22:00": "Back inside by ten, waiting for the toast. Hartono never came up. Ningsih screamed at about a quarter past ten.",
        "person:hartono": "Twenty-eight years we built that company together. He was stubborn, but he was my oldest friend.",
        "person:rudi": "A good boy with bad habits. He owes money to the wrong people. Everybody knows.",
        "person:lestari": "Lestari was in the living room with us at nine. After Hartono went downstairs she slipped off somewhere. She didn't say where.",
        "person:wibowo": "The doctor disappeared at about the same time Lestari did. Draw your own conclusions.",
        "person:kirana": "The artist of the family. She went off with her sketchbook after dessert.",
        "person:ningsih": "Ningsih has cooked here for thirty years. She knows every footstep in this house.",
        "object:bottle": "Hartono said he was fetching the 1998 magnum, from the year we started the company.",
        "object:bag": "The doctor's bag sat in the hall all evening. Anyone could have opened it."
      }
    }
  ],
  clues: [
    { id: "rack", title: "The 1998 rack", text: "Every bottle in the cellar is dusty except one: a 1998 magnum that sits slightly forward on its rack. The glass is spotless and the label is damp." },
    { id: "stairs", title: "The cellar's back stairs", text: "A narrow stone staircase climbs from the cellar to a small side door at the end of the terrace. The bolt was found open, and there are a few fresh drops of red wine on the steps." },
    { id: "letter", title: "Hartono's desk", text: "A draft letter to the company's auditors, dated tomorrow: 'I have found serious irregularities in the partnership accounts. I will hand over every record on Monday.'" },
    { id: "will", title: "The new will", text: "Signed last month: the villa goes to Kirana. Lestari's share is cut to a monthly allowance. Rudi gets the company shares." },
    { id: "bag", title: "The doctor's bag", text: "One insulin vial is missing. So are several strips of strong painkillers, and there is no prescription on record for them." },
    { id: "phone", title: "Rudi's phone", text: "The call log shows one call from 21:18 to 21:51: thirty-three minutes, to a number saved as 'Pak Bos - Pinjaman'." },
    { id: "library", title: "The library sofa", text: "Two coffee cups on the side table. One has lipstick in Lestari's shade. A man's reading glasses are folded beside them." },
    { id: "ashtray", title: "The terrace ashtray", text: "Two kretek butts of Darmawan's brand. One is smoked down to the filter; the other is still long, stubbed out after a few puffs." },
    { id: "sketch", title: "Kirana's sketchbook", text: "A charcoal sketch of the terrace by moonlight: the railing, the plants, one empty chair. Signed 'K. 21.30'." },
    { id: "pocket", title: "Hartono's jacket", text: "In his pocket: the cellar key, his own corkscrew, and a note in his handwriting: 'Toast at 22:00. The '98 magnum, the year D. and I began.'" },
    { id: "kitchen", title: "The kitchen board", text: "Bu Ningsih's chalk list for the night: '21:20 pantry, candles. 22:00 cake.'" },
    { id: "seating", title: "The place cards", text: "Dinner place cards in Bu Ningsih's hand. Two have a small note in the corner, 'cutlery left': Rudi's and Pak Darmawan's." }
  ],
  coroner: [
    "Time of death: between a quarter past nine and a quarter to ten.",
    "One blow to the back of the head. No sign of a struggle: he never turned around.",
    "The object was heavy, smooth and rounded. No edge, no corner.",
    "Traces of red wine and paper fibre in the wound. His blood sugar was normal; no drugs in his blood.",
    "The blow landed on the right side of the back of the head, swung from behind: most likely a left-handed attacker."
  ],
  solution: "sealed:eyJraWxsZXIiOiJkYXJtYXdhbiIsIndlYXBvbiI6ImJvdHRsZSIsImtpbGxlckJyaWVmIjoiWW91IGtpbGxlZCBIYXJ0b25vLiBIZSBmb3VuZCB0aGUgbW9uZXkgeW91IHRvb2sgZnJvbSB0aGUgcGFydG5lcnNoaXAgYW5kIHdhcyBnb2luZyB0byB0aGUgYXVkaXRvcnMgb24gTW9uZGF5LiBXaGVuIGhlIHNhaWQgaGUnZCBmZXRjaCB0aGUgJzk4IG1hZ251bSwgeW91IHNhdyB5b3VyIGNoYW5jZS4gV2hpbGUgTmluZ3NpaCB3YXMgaW4gdGhlIHBhbnRyeSB5b3Ugc2xpcHBlZCBkb3duIHRoZSBraXRjaGVuIGNvcnJpZG9yIGludG8gdGhlIGNlbGxhciBhbmQgaGl0IGhpbSBmcm9tIGJlaGluZCB3aXRoIHRoZSBtYWdudW0gKHlvdSdyZSBsZWZ0LWhhbmRlZCksIHdpcGVkIHRoZSBib3R0bGUgYW5kIHB1dCBpdCBiYWNrIG9uIHRoZSByYWNrLiBZb3UgbGVmdCBieSB0aGUgYmFjayBzdGFpcnMgb250byB0aGUgdGVycmFjZSBhdCBhYm91dCAyMTo0MCwganVzdCBhZnRlciBLaXJhbmEgd2VudCBpbnNpZGUsIGxpdCBhIGtyZXRlayBzbyBwZW9wbGUgd291bGQgc2VlIHlvdSB0aGVyZSwgYW5kIGNhbWUgaW4ganVzdCBiZWZvcmUgdGVuLiBZb3UgZ290IGEgbGl0dGxlIHdpbmUgb24geW91ciBzbGVldmUuIFlvdXIgc3Rvcnk6IHlvdSB3ZXJlIG9uIHRoZSB0ZXJyYWNlIGZyb20gMjE6MTUuIiwiaG93IjoiUGFrIERhcm1hd2FuIGtpbGxlZCBIYXJ0b25vIHdpdGggdGhlIDE5OTggbWFnbnVtLiBIYXJ0b25vIGhhZCBmb3VuZCB0aGUgaG9sZXMgaW4gdGhlIHBhcnRuZXJzaGlwIGFjY291bnRzIGFuZCBtZWFudCB0byBnbyB0byB0aGUgYXVkaXRvcnMgb24gTW9uZGF5LiBBdCAyMToxMCBoZSBzYWlkIGhlJ2QgZmV0Y2ggdGhlICc5OCBtYWdudW0uIFdoaWxlIEJ1IE5pbmdzaWggd2FzIGluIHRoZSBwYW50cnkgKDIxOjIwIHRvIDIxOjMwKSwgRGFybWF3YW4gd2VudCBkb3duIHRoZSBraXRjaGVuIGNvcnJpZG9yLCBzdHJ1Y2sgSGFydG9ubyBmcm9tIGJlaGluZCwgbGVmdC1oYW5kZWQsIHdpdGggdGhlIGJvdHRsZSwgd2lwZWQgaXQgYW5kIHB1dCBpdCBiYWNrIG9uIHRoZSByYWNrLiBIZSBsZWZ0IGJ5IHRoZSBiYWNrIHN0YWlycyBvbnRvIHRoZSB0ZXJyYWNlIGF0IGFib3V0IDIxOjQwLCBqdXN0IGFmdGVyIEtpcmFuYSB3ZW50IGluc2lkZSwgYW5kIGxpdCBhIGtyZXRlayBzbyBoZSdkIGJlIHNlZW4gdGhlcmUuIiwiZ2l2ZWF3YXlzIjpbIkRhcm1hd2FuIHNheXMgaGUgd2FzIG9uIHRoZSB0ZXJyYWNlIGZyb20gMjE6MTUsIGJ1dCBLaXJhbmEgc2F0IHRoZXJlIGFsb25lIGZyb20gMjE6MTUgdG8gMjE6MzUgYW5kIHNhdyBub2JvZHkgKGhlciBza2V0Y2ggc2hvd3MgYW4gZW1wdHkgY2hhaXIpLiIsIlJ1ZGkgc2F3IHNvbWVvbmUgY29tZSBvdXQgb2YgdGhlIGNlbGxhcidzIHNpZGUgZG9vciBhdCBhYm91dCAyMTo0MCwgYSBmZXcgbWludXRlcyBiZWZvcmUgRGFybWF3YW4gYXBwZWFyZWQgb24gdGhlIHRlcnJhY2UuIiwiVGhlIHdlYXBvbiB3YXMgYSB3aW5lIGJvdHRsZTogc21vb3RoLCByb3VuZGVkLCByZWQgd2luZSBhbmQgbGFiZWwgcGFwZXIgaW4gdGhlIHdvdW5kLCB0aGUgb25lIGNsZWFuIG1hZ251bSBvbiB0aGUgJzk4IHJhY2suIiwiTGVmdC1oYW5kZWQ6IERhcm1hd2FuIGFuZCBSdWRpLiBSdWRpIHdhcyBvbiB0aGUgcGhvbmUgZnJvbSAyMToxOCB0byAyMTo1MS4iLCJEYXJtYXdhbiBkYWJiaW5nIHdpbmUgb2ZmIGhpcyBzbGVldmU7IG9uZSBrcmV0ZWsgc3R1YmJlZCBvdXQgYWZ0ZXIgYSBmZXcgcHVmZnM6IGhlIGhhZG4ndCBiZWVuIG91dCB0aGVyZSBsb25nLiJdLCJjb3ZlciI6eyJ0aW1lOjIxOjMwIjoiSSB3ZW50IG91dCB0byB0aGUgdGVycmFjZSBhdCBhYm91dCBhIHF1YXJ0ZXIgcGFzdCBuaW5lIGZvciBhIHNtb2tlIGFuZCBzdGF5ZWQgb3V0IHRoZXJlIGluIHRoZSBjb29sIGFpciB1bnRpbCBuZWFybHkgdGVuLiJ9LCJsaWVzIjp7Im9iamVjdDpib3R0bGUiOiJIZSBzYWlkIGhlIHdhcyBmZXRjaGluZyAnc29tZXRoaW5nIHNwZWNpYWwnLiBJIGRvbid0IGtub3cgd2hpY2ggYm90dGxlLiIsInBlcnNvbjpsZXN0YXJpIjoiTGVzdGFyaT8gU2hlIHdhcyB3aXRoIG1lIG1vc3Qgb2YgdGhlIGV2ZW5pbmcuIn19"
};
