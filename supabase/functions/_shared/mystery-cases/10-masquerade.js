// Case 10. Format notes live in ./README.md.
export default {
  id: "masquerade",
  title: "The Masquerade",
  level: 3,
  setting: "Huize Vos, a white mansion in Weltevreden, Batavia, on the night of a masked ball in August 1926",
  intro: "Meneer Hendrik Vos, the sugar baron, threw the masked ball of the season. Every guest wore a mask: a peacock, a black domino, a red dragon, a gold sun, a silver tiger, a silver moon. The hired singer, Juffrouw Anneke Brouwer, sang in a white swan mask. Only the servants went bare-faced. At midnight the orchestra stopped and everyone unmasked, but the host never came. The housekeeper found him in the conservatory, dead in his wicker chair, with Kapitein de Groot's fencing foil through his chest. The singer and the band are being questioned in the kitchen; the police want the family and the guests.",
  victim: { id: "vos", name: "Meneer Hendrik Vos", about: "58. Sugar baron, owner of Huize Vos. Rich, proud, and in debt to more people than anyone knew." },
  times: ["22:00", "22:30", "23:00", "23:30", "00:00"],
  objects: [
    { id: "foil", name: "Fencing foil", about: "Kapitein de Groot's practice foil, used in the fencing display before the dancing." },
    { id: "bust", name: "Marble bust", about: "A marble bust of old Vos senior on a pedestal in the conservatory." },
    { id: "punch", name: "Arrack punch", about: "Served all night from a crystal bowl in the ballroom." },
    { id: "cord", name: "Blind cord", about: "The conservatory's rattan blinds are drawn with thick twisted silk cords." },
    { id: "lamp", name: "Oil lamp", about: "Brass oil lamps light the garden path and the conservatory." },
    { id: "ribbon", name: "Mask ribbon", about: "Every mask tonight was tied on with long flat silk ribbons." }
  ],
  cast: [
    {
      id: "clara", name: "Mevrouw Clara Vos", role: "The host's wife", core: true,
      about: "45. Hendrik's second wife. Tonight: a peacock mask and a feathered cape down to the floor.",
      brief: "You are Clara Vos, Hendrik's second wife. Twenty years of marriage to a hard man. You came as a peacock, with a long feathered cape over your green gown.",
      secret: "",
      dodge: [],
      answers: {
        "time:22:00": "In the ballroom for Hendrik's toast after the fencing. He went on and on about the new sugar mill.",
        "time:22:30": "Listening to the singer. Hendrik went off for his cigar at a quarter to eleven, as he does every night. At about ten to eleven I went to the ladies' dressing room to fix my mask.",
        "time:23:30": "Back in the ballroom. I spoke to Mijnheer Tan by the punch bowl and asked whether he'd seen my husband.",
        "time:00:00": "At midnight we all unmasked. Hendrik didn't come. I sent Sarinah to the conservatory, and then she screamed.",
        "person:vos": "Twenty years married. He was a hard man with money, and harder with me.",
        "person:johan": "Johan fenced with Hendrik before the dancing. He loses to Hendrik at cards every Thursday.",
        "person:tan": "Mijnheer Tan came uninvited, I think. Hendrik went pale when he saw the dragon mask.",
        "person:pieter": "Pieter lives on Hendrik's allowance and hates every guilder of it.",
        "person:marijke": "My stepdaughter hates me, and she hated her father more after tonight's announcement.",
        "person:soedarmo": "The Raden Mas has a long memory about land.",
        "person:sarinah": "Sarinah has run this house for twenty years. She sees everything.",
        "person:karto": "The gardener. Hendrik barely knew his name.",
        "object:foil": "Johan's foil. He left it lying on the hall table after the fencing, like a schoolboy."
      }
    },
    {
      id: "johan", name: "Kapitein Johan de Groot", role: "Army officer and fencer", core: true,
      about: "40. Officer of the colonial army. Tonight: a black domino mask.",
      brief: "You are Kapitein Johan de Groot. You fenced a display bout with Vos before the dancing and beat him. Your foil is the one in his chest, and you know how that looks.",
      secret: "You owe Vos four thousand guilders from cards. He threatened to write to your colonel on Monday.",
      dodge: ["person:vos"],
      answers: {
        "time:22:00": "Finishing the fencing display with Vos. I won; he didn't like it. I left my foil on the hall table.",
        "time:22:30": "In the ballroom listening to the singer and drinking too much punch. She finished at about a quarter to eleven.",
        "time:23:00": "From about ten to eleven the peacock, Mevrouw Vos I assumed, waltzed with me for three dances without a word. She waltzed like a professional. Clara hasn't danced a step since her riding fall; I thought the punch had cured her knee. At a quarter past eleven she hurried off toward the ladies' rooms.",
        "time:23:30": "At about half past eleven I went to fetch my foil to take home. It was gone from the hall table. I asked Sarinah about it.",
        "time:00:00": "Unmasking. Vos didn't come. When Sarinah screamed I ran to the conservatory and saw my own foil in his chest. I did not put it there.",
        "person:vos": "I owe him four thousand guilders from cards. He was going to write to my colonel on Monday.",
        "person:clara": "A sharp woman. She and Vos barely spoke this year.",
        "person:tan": "Tan wore the red dragon. He and Vos didn't shake hands all night.",
        "person:pieter": "Young Pieter lost a bet on our bout and paid it with a face like thunder.",
        "person:marijke": "Nona Marijke looked like she'd been sentenced at her father's toast.",
        "person:soedarmo": "The Raden Mas sat along the ballroom wall most of the night, watching everyone.",
        "object:foil": "My practice foil. Someone pulled the safety button off the tip. I would never fence with a bare point."
      }
    },
    {
      id: "marijke", name: "Marijke Vos", role: "The host's daughter",
      about: "22. Hendrik's daughter by his first wife. Tonight: a silver moon mask and a dark blue gown.",
      brief: "You are Marijke, Hendrik's daughter. Tonight, at his toast, your father announced your engagement to a planter's son you've met twice. You love someone else.",
      secret: "From about eleven until twenty past you were at the gazebo at the far end of the garden with Wiryo, the Javanese student your father forbade you to see.",
      dodge: ["time:23:00"],
      answers: {
        "time:22:00": "In the ballroom for Father's toast. He announced my engagement to a planter's son I've met twice.",
        "time:22:30": "Dancing with Pieter, badly. At about a quarter to eleven I saw Father leave for his cigar, and Mijnheer Tan go after him a few minutes later.",
        "time:23:00": "From about eleven until twenty past I was at the gazebo at the far end of the garden with Wiryo, the student Father forbade me to see. From there I could see the conservatory lamps, nothing more.",
        "time:23:30": "Back in the ballroom by twenty past eleven. My stepmother, in her peacock, was by the punch bowl talking to Mijnheer Tan. Her cape was crooked, and under the hem I could see her green satin shoes.",
        "time:00:00": "At midnight everyone took off their masks. Father didn't come. Then Sarinah screamed.",
        "person:vos": "Father decided everything for everyone. Tonight he decided my husband.",
        "person:clara": "My stepmother hasn't danced a waltz since she fell from her horse in Buitenzorg. She sits and watches like a queen.",
        "person:pieter": "Pieter owes money all over Batavia. He's been very sweet to Father lately, which means he wants something.",
        "person:johan": "The Kapitein owes Father money too. Everyone does.",
        "person:tan": "Mijnheer Tan has been to the house twice this month. Father always shouted afterwards.",
        "object:ribbon": "One of the silver ribbons came off my moon mask somewhere in the garden."
      }
    },
    {
      id: "pieter", name: "Pieter Vos", role: "The host's nephew",
      about: "28. Hendrik's nephew and, until Monday, one of his heirs. Tonight: a gold sun mask.",
      brief: "You are Pieter Vos, Hendrik's nephew. You live on his allowance, you owe money everywhere, and last month you did something stupid.",
      secret: "Last month you forged your uncle's signature on a cheque. From about eleven until twenty past you were in his study, searching his desk for the cheque-book stub before he noticed.",
      dodge: ["time:23:00"],
      answers: {
        "time:22:00": "Watching the fencing. I bet on Uncle and lost. He crowed anyway.",
        "time:22:30": "Dancing with Marijke. I saw Uncle go off for his cigar, and Tan in the red dragon slip out after him.",
        "time:23:00": "From about eleven until twenty past I was in Uncle's study, searching his desk for a cheque-book stub. I forged his name on a cheque last month. I heard nothing from the conservatory.",
        "time:23:30": "Back in the ballroom by about twenty past eleven. My aunt the peacock came in a few minutes after me, cape crooked, a little out of breath.",
        "time:00:00": "Unmasking. Uncle didn't come. Then the screaming.",
        "person:vos": "Uncle paid my allowance and reminded me of it daily.",
        "person:clara": "Last week my aunt told me Uncle was 'making arrangements' with a notary. She was very calm about it.",
        "person:tan": "Tan lends money. Half of Batavia owes him, and apparently so did Uncle.",
        "person:johan": "The Kapitein and Uncle played cards every Thursday. The Kapitein never won.",
        "person:marijke": "My cousin slipped out to the garden after eleven. She has her reasons.",
        "person:soedarmo": "The Raden Mas never forgave Uncle for the land in Sidoarjo.",
        "object:bust": "That bust of my grandfather weighs as much as a man. It's still on its pedestal."
      }
    },
    {
      id: "tan", name: "Tan Liang Hoei", role: "Moneylender",
      about: "55. Merchant and moneylender of Glodok. Tonight: a red dragon mask.",
      brief: "You are Tan Liang Hoei, a merchant and moneylender. You came to the ball to remind Vos of a debt.",
      secret: "Vos is secretly bankrupt. You hold the mortgage on this house, 80,000 guilders due on Monday, and tonight you told him you would take the house if he didn't pay.",
      dodge: ["person:vos"],
      answers: {
        "time:22:00": "Watching the fencing. Vos lost to the Kapitein and laughed too loudly.",
        "time:22:30": "At about twenty to eleven I followed Vos to the conservatory to speak to him privately. We had words. I left by the garden door at ten to eleven, and he shouted after me, 'Monday, Tan, not a day sooner!'",
        "time:23:00": "Back in the ballroom with a glass of punch, cooling down. The peacock was waltzing with the black domino, round and round, very prettily.",
        "time:23:30": "By the punch bowl. The peacock came up and asked whether I'd seen her husband. Her cape was crooked and she was out of breath.",
        "time:00:00": "Unmasking. The host did not come.",
        "person:vos": "Vos is bankrupt. I hold the mortgage on this house, eighty thousand guilders, due Monday. I told him tonight I would take it.",
        "person:clara": "Mevrouw Vos is a clever woman married to a foolish man.",
        "person:soedarmo": "The Raden Mas went off toward the front gate at about half past eleven.",
        "person:pieter": "Young Vos has borrowed from my cousin against an inheritance he may not get.",
        "person:johan": "The Kapitein drinks when he wins and when he loses.",
        "person:marijke": "The daughter left the ballroom just before eleven, toward the garden.",
        "object:punch": "Arrack punch. Vos had a glass of it in his hand when I left him."
      }
    },
    {
      id: "soedarmo", name: "Raden Mas Soedarmo", role: "Javanese aristocrat",
      about: "50. Of an old Surabaya family; Vos's neighbour in the sugar trade. Tonight: a silver tiger mask.",
      brief: "You are Raden Mas Soedarmo. Vos took your family's land in Sidoarjo with a crooked survey. You came tonight because refusing would have been an insult, and because you had other business at the gate.",
      secret: "You quietly fund a nationalist newspaper. At half past eleven you walked to the front gate to collect a parcel of copies from a cyclist.",
      dodge: ["time:23:30"],
      answers: {
        "time:22:00": "Watching the fencing. Vos lost to the Kapitein and pretended to laugh.",
        "time:22:30": "Listening to the Dutch girl sing, the white swan. She finished at about a quarter to eleven. Vos went out for his cigar; Tan, the red dragon, followed him a few minutes later.",
        "time:23:00": "I sat by the ballroom wall from about ten to eleven. The peacock waltzed with the black domino, three dances. When she twirled I saw her shoes: silver. I remember because they caught the chandelier light. At a quarter past she hurried off toward the ladies' dressing room.",
        "time:23:30": "At half past eleven I walked down to the front gate to collect a parcel from a boy on a bicycle: copies of a newspaper the Dutch would rather not read. On the way I passed the white swan on the veranda, alone.",
        "time:00:00": "Back in the ballroom for the unmasking at midnight.",
        "person:vos": "He took my family's land in Sidoarjo with a crooked survey. I won't pretend to mourn him.",
        "person:clara": "Mevrouw Vos wore a peacock mask and a feathered cape down to the floor. You couldn't see a thing of her gown.",
        "person:johan": "The Kapitein danced better than he fences.",
        "person:tan": "Tan came back into the ballroom at ten to eleven looking as if he'd swallowed a wasp.",
        "person:marijke": "Nona Marijke slipped out to the garden at about eleven. I've seen her with a Javanese student before. Good for her.",
        "person:pieter": "The gold sun went off down the corridor toward the study at about eleven.",
        "object:bust": "The marble bust of old Vos in the conservatory. Heavy enough to kill an ox."
      }
    },
    {
      id: "sarinah", name: "Bu Sarinah", role: "Housekeeper", core: true,
      about: "50. Housekeeper of Huize Vos for twenty years. No mask: servants go bare-faced.",
      brief: "You are Sarinah, the housekeeper. You know every habit in this house, every shoe you polished, every door that creaks. You found Tuan Vos.",
      secret: "",
      dodge: [],
      answers: {
        "time:22:00": "Serving punch for Tuan's toast. After the fencing the Kapitein laid his foil on the hall table.",
        "time:22:30": "At half past ten the foil was still on the hall table. At a quarter to eleven Tuan went to the conservatory for his cigar, as every night. At about ten to eleven Mevrouw and the singer went into the ladies' dressing room together. The singer was all in white: white gown, silver shoes, her swan mask and a white feather wrap.",
        "time:23:00": "A few minutes later the white swan came out first and went down the garden passage; then the peacock came out and went to the ballroom. When I passed the hall at about eleven, the Kapitein's foil was gone.",
        "time:23:30": "In the kitchen with the cook. At half past eleven the Kapitein came asking for his foil.",
        "time:00:00": "After the unmasking Mevrouw sent me to fetch Tuan. I found him in his chair in the conservatory with the sword in his chest. I screamed.",
        "person:vos": "Tuan smoked one cigar every night in the conservatory at a quarter to eleven. Nobody was to disturb him.",
        "person:clara": "Mevrouw wore her green satin gown tonight, under the peacock cape, and the green satin shoes to match; I polished them this morning. Her knee has been bad for years. She never dances.",
        "person:pieter": "Tuan Pieter was in the study after eleven. I saw the lamp under the door.",
        "person:marijke": "Nona Marijke came in from the garden at twenty past eleven with wet grass on her hem.",
        "person:karto": "Karto was out on the garden path all night with the lamps.",
        "person:tan": "Mijnheer Tan came in from the garden side at ten to eleven, very red.",
        "object:cord": "The rattan blinds behind Tuan's chair have silk cords as thick as your finger. When I found him, one was gone.",
        "object:foil": "The Kapitein's foil lay on the hall table from ten o'clock. By eleven it was gone."
      }
    },
    {
      id: "karto", name: "Pak Karto", role: "Gardener", core: true,
      about: "60. Gardener of Huize Vos. No mask. He tended the lamps on the garden path all night.",
      brief: "You are Karto, the gardener. Tonight your job was to keep the oil lamps burning along the garden path that runs past the conservatory's garden door.",
      secret: "You sell cuttings of Tuan's orchids at Pasar Baru on Sundays.",
      dodge: [],
      answers: {
        "time:22:00": "Lighting the oil lamps along the garden path.",
        "time:22:30": "On the path by the conservatory. At twenty to eleven a man in a red dragon mask went in by the garden door. At ten to eleven he came out fast, and Tuan shouted after him, 'Monday, Tan!' Then I saw Tuan strike a match for his cigar. At about five to eleven a lady in a white swan mask came down the garden passage and went in. I thought: Tuan and a lady, not my business.",
        "time:23:00": "At about eleven a lady in a silver moon mask ran down the lawn to the gazebo at the far end. At about ten past eleven the swan came out of the conservatory, holding up her skirts, and hurried back to the house past the lily pond. A white feather wrap on her shoulders, but by lamplight her gown looked dark, green or blue, I couldn't swear.",
        "time:23:30": "Trimming the lamps. At half past eleven the gentleman in the tiger mask walked down to the front gate and took a parcel from a boy on a bicycle.",
        "time:00:00": "I heard Sarinah scream and ran to the conservatory.",
        "person:vos": "Tuan never let me forget I was paid to be invisible.",
        "person:sarinah": "Sarinah keeps this house standing.",
        "person:marijke": "The moon lady came back up from the gazebo at about twenty past eleven.",
        "person:tan": "The dragon man slammed the conservatory door so hard the glass rattled.",
        "object:lamp": "I lit every lamp on the path myself. None was moved all night.",
        "object:cord": "Those blind cords are thick silk, twisted like rope. I rehung them myself last month."
      }
    }
  ],
  clues: [
    { id: "foil", title: "The foil", text: "Kapitein de Groot's practice foil, driven in under the left ribs. The rubber safety button lies on the tiles. There is hardly a spot of blood on his shirt." },
    { id: "blinds", title: "The rattan blinds", text: "Behind Vos's chair one blind hangs crooked: its silk cord has been pulled clean out." },
    { id: "pond", title: "The lily pond", text: "A twisted silk blind cord, knotted round a stone, fished out of the lily pond by the garden path. Caught in the knot: one small white feather." },
    { id: "envelope", title: "The singer's purse", text: "Left in the ladies' dressing room: fifty guilders in a fresh envelope stamped with the Vos family crest." },
    { id: "notary", title: "Vos's breast pocket", text: "A letter from a Batavia notary: 'Confirming Monday at ten: the petition for divorce and your new will, as instructed.'" },
    { id: "cigar", title: "The ashtray", text: "A Havana burned only two fingers down, the rest untouched, and one spent match from the house matchbook." },
    { id: "hallcard", title: "The hall table", text: "A card in Sarinah's hand: 'Foil, Kapitein de Groot, to stay here until he leaves.' The foil's velvet case lies open and empty." },
    { id: "mortgage", title: "Tan's document case", text: "A mortgage deed: Huize Vos pledged to Tan Liang Hoei for 80,000 guilders, due Monday." },
    { id: "study", title: "The study", text: "A desk drawer forced open; three stubs torn out of the cheque book. A few gold sequins on the carpet." },
    { id: "gazebo", title: "The gazebo", text: "Two sets of footprints in the wet grass: a lady's small heels and a man's sandals. A silver mask ribbon caught on the trellis." },
    { id: "gate", title: "The gatekeeper's note", text: "'23:35: a gentleman in a tiger mask took a paper parcel from a boy on a bicycle.'" },
    { id: "punch", title: "Vos's glass", text: "Half a glass of arrack punch on the conservatory table, from the same bowl everyone drank from all night." }
  ],
  coroner: [
    "Time of death: between half past ten and half past eleven.",
    "The foil wound bled very little: the blade went in after his heart had stopped. The foil did not kill him.",
    "No poison: the punch in his glass and his stomach is harmless. His cigar burned out by itself after a few puffs: he died within about a quarter of an hour of lighting it.",
    "He was seized from behind as he sat and never rose from the chair. No blow to the head; his face is congested and his eyes bloodshot. He was strangled.",
    "The groove round his throat is as thick as a finger and carries the print of twisted strands. A flat ribbon could not have made it."
  ],
  solution: "sealed:eyJraWxsZXIiOiJjbGFyYSIsIndlYXBvbiI6ImNvcmQiLCJraWxsZXJCcmllZiI6IllvdSBraWxsZWQgSGVuZHJpay4gT24gTW9uZGF5IGhlIHdhcyBnb2luZyB0byBwZXRpdGlvbiBmb3IgZGl2b3JjZSBhbmQgY2hhbmdlIGhpcyB3aWxsLCBhbmQgc2VuZCB5b3UgYmFjayB0byBIb2xsYW5kIHdpdGggbm90aGluZy4gWW91IHBhaWQgdGhlIHNpbmdlciBmaWZ0eSBndWlsZGVycyB0byBzd2FwIG1hc2tzIGFuZCB3cmFwcyB3aXRoIHlvdSBmb3IgaGFsZiBhbiBob3VyLCAnYSBqb2tlIG9uIG15IGh1c2JhbmQnLiBBdCB0ZW4gdG8gZWxldmVuLCBpbiB0aGUgZHJlc3Npbmcgcm9vbSwgc2hlIHRvb2sgeW91ciBwZWFjb2NrIG1hc2sgYW5kIGZsb29yLWxlbmd0aCBjYXBlIGFuZCB3ZW50IHRvIGRhbmNlOyB5b3UgcHV0IG9uIGhlciB3aGl0ZSBzd2FuIG1hc2sgYW5kIGZlYXRoZXIgd3JhcCBvdmVyIHlvdXIgZ3JlZW4gZ293bi4gT24gdGhlIHdheSB5b3UgdG9vayBKb2hhbidzIGZvaWwgZnJvbSB0aGUgaGFsbCB0YWJsZS4gWW91IHdlbnQgZG93biB0aGUgZ2FyZGVuIHBhc3NhZ2UgaW50byB0aGUgY29uc2VydmF0b3J5IGF0IGZpdmUgdG8gZWxldmVuLCBwdWxsZWQgYSBjb3JkIGZyb20gdGhlIGJsaW5kcyBhbmQgc3RyYW5nbGVkIGhpbSBmcm9tIGJlaGluZCBpbiBoaXMgY2hhaXIsIHRoZW4gcHVzaGVkIHRoZSBmb2lsIGludG8gaGlzIGNoZXN0IHNvIGl0IHdvdWxkIGxvb2sgbGlrZSBhIG1hbidzIHF1YXJyZWwuIFlvdSB0aHJldyB0aGUgY29yZCBpbnRvIHRoZSBsaWx5IHBvbmQgb24gdGhlIHdheSBiYWNrLCBhbmQgYXQgYWJvdXQgdHdlbnR5IHBhc3QgZWxldmVuIHN3YXBwZWQgYmFjayBpbiB0aGUgZHJlc3Npbmcgcm9vbS4gTWVhbndoaWxlICd0aGUgcGVhY29jaycgaGFkIHdhbHR6ZWQgd2l0aCBKb2hhbiBmb3IgdGhyZWUgZGFuY2VzIGluIGZyb250IG9mIGV2ZXJ5b25lLiBZb3VyIHN0b3J5OiB5b3UgZGFuY2VkIHdpdGggS2FwaXRlaW4gZGUgR3Jvb3QgZnJvbSB0ZW4gdG8gZWxldmVuIHVudGlsIGEgcXVhcnRlciBwYXN0LiIsImhvdyI6Ik1ldnJvdXcgQ2xhcmEgVm9zIHN0cmFuZ2xlZCBoZXIgaHVzYmFuZCB3aXRoIGEgYmxpbmQgY29yZCBhbmQgc3RhZ2VkIHRoZSBmb2lsLiBGYWNpbmcgZGl2b3JjZSBhbmQgZGlzaW5oZXJpdGFuY2Ugb24gTW9uZGF5LCBzaGUgcGFpZCB0aGUgc2luZ2VyIHRvIHN3YXAgbWFza3M6IGZyb20gYWJvdXQgMjI6NTAgdG8gMjM6MjAgdGhlIHNpbmdlciB3b3JlIENsYXJhJ3MgcGVhY29jayBtYXNrIGFuZCBmbG9vci1sZW5ndGggY2FwZSAoYW5kIGhlciBvd24gc2lsdmVyIHNob2VzKSBhbmQgd2FsdHplZCB3aXRoIGRlIEdyb290LCB3aGlsZSBDbGFyYSwgaW4gdGhlIHdoaXRlIHN3YW4gbWFzayBhbmQgZmVhdGhlciB3cmFwIG92ZXIgaGVyIGdyZWVuIGdvd24sIHRvb2sgdGhlIGZvaWwgZnJvbSB0aGUgaGFsbCwgZW50ZXJlZCB0aGUgY29uc2VydmF0b3J5IGF0IDIyOjU1IGp1c3QgYWZ0ZXIgVm9zIGxpdCBoaXMgY2lnYXIsIHN0cmFuZ2xlZCBoaW0gZnJvbSBiZWhpbmQgd2l0aCBhIHNpbGsgYmxpbmQgY29yZCBhbmQgcHVzaGVkIHRoZSBmb2lsIGluIGFmdGVyIGRlYXRoLiBTaGUgbGVmdCBhdCAyMzoxMCwgZHJvcHBlZCB0aGUgY29yZCBpbiB0aGUgbGlseSBwb25kIChhIGZlYXRoZXIgZnJvbSB0aGUgd3JhcCBjYXVnaHQgaW4gdGhlIGtub3QpLCBzd2FwcGVkIGJhY2ssIGFuZCB3YXMgYmFjayBpbiB0aGUgYmFsbHJvb20gYXMgdGhlIHBlYWNvY2ssIG91dCBvZiBicmVhdGggYW5kIGluIGhlciBncmVlbiBzaG9lcywgYnkgMjM6MjUuIiwiZ2l2ZWF3YXlzIjpbIlZvcyBsaXQgaGlzIGNpZ2FyIGF0IDIyOjUwIGFmdGVyIFRhbiBsZWZ0LCBhbmQgZGllZCB3aXRoaW4gYWJvdXQgZmlmdGVlbiBtaW51dGVzIChLYXJ0bywgY29yb25lcikuIFRoZSBvbmx5IHBlcnNvbiBzZWVuIGdvaW5nIGluIHdhcyAndGhlIHN3YW4nLCAyMjo1NSB0byAyMzoxMC4iLCJUaGUgc2luZ2VyIHdvcmUgd2hpdGUsIGJ1dCB0aGUgc3dhbiBLYXJ0byBzYXcgd29yZSBhIGRhcmsgZ293biwgZ3JlZW4gb3IgYmx1ZS4gQ2xhcmEncyBnb3duIHdhcyBncmVlbiAoU2FyaW5haCkuIE1hcmlqa2UncyBkYXJrIGJsdWUgZ293biBpcyBydWxlZCBvdXQ6IEthcnRvIHNhdyBoZXIgbW9vbiBtYXNrIHJ1biBkb3duIHRvIHRoZSBnYXplYm8gd2hpbGUgdGhlIHN3YW4gd2FzIHN0aWxsIGluc2lkZS4iLCJUaGUgcGVhY29jayB3aG8gd2FsdHplZCB3aXRoIGRlIEdyb290IHdvcmUgc2lsdmVyIHNob2VzIChTb2VkYXJtbykgYW5kIHdhbHR6ZWQgbGlrZSBhIHByb2Zlc3Npb25hbCAoSm9oYW4pLCBidXQgQ2xhcmEgY2FuJ3Qgd2FsdHogKE1hcmlqa2UsIFNhcmluYWgpIGFuZCB3b3JlIGdyZWVuIHNhdGluIHNob2VzIChTYXJpbmFoLCBNYXJpamtlIGF0IDIzOjMwKS4gVGhlIHNpbmdlciB3b3JlIHNpbHZlciBzaG9lcyAoU2FyaW5haCkuIiwiQ2xhcmEgYW5kIHRoZSBzaW5nZXIgd2VudCBpbnRvIHRoZSBkcmVzc2luZyByb29tIHRvZ2V0aGVyIGp1c3QgYmVmb3JlIHRoZSBzd2FuIGNhbWUgb3V0IGFuZCB3ZW50IGRvd24gdGhlIGdhcmRlbiBwYXNzYWdlIChTYXJpbmFoKS4iLCJXZWFwb246IG5vdCB0aGUgZm9pbCAoYmxlZCBsaXR0bGUpOyBzdHJhbmdsZWQgd2l0aCBhIHRoaWNrIHR3aXN0ZWQgY29yZDogdGhlIGJsaW5kIGNvcmQsIG1pc3NpbmcgZnJvbSBiZWhpbmQgaGlzIGNoYWlyIGFuZCBmb3VuZCBpbiB0aGUgcG9uZCB3aXRoIGEgd2hpdGUgZmVhdGhlci4iXSwiY292ZXIiOnsidGltZToyMzowMCI6IkRhbmNpbmcuIEthcGl0ZWluIGRlIEdyb290IGFza2VkIG1lIHRvIGRhbmNlIGF0IGFib3V0IHRlbiB0byBlbGV2ZW4gYW5kIHdvdWxkbid0IGxldCBtZSBnbyB1bnRpbCBhIHF1YXJ0ZXIgcGFzdDsgc2xvd2x5LCB3aXRoIG15IGtuZWUuIFRoZW4gSSB3ZW50IHRvIHRoZSBkcmVzc2luZyByb29tIHRvIGNvb2wgZG93bi4ifSwibGllcyI6eyJ0aW1lOjIyOjMwIjoiTGlzdGVuaW5nIHRvIHRoZSBzaW5nZXIsIGFuZCB0aGVuIHRoZSBLYXBpdGVpbiBhc2tlZCBtZSB0byBkYW5jZS4gSSBuZXZlciBsZWZ0IHRoZSBiYWxscm9vbS4iLCJvYmplY3Q6Y29yZCI6IlRoZSBibGluZHM/IEFzayB0aGUgc2VydmFudHMuIEkndmUgbmV2ZXIgdG91Y2hlZCBvbmUgaW4gbXkgbGlmZS4iLCJvYmplY3Q6Zm9pbCI6IkkgbmV2ZXIgbm90aWNlZCB3aGVyZSB0aGUgS2FwaXRlaW4gcHV0IGhpcyBmb2lsLiJ9fQ=="
};
