// Case 5. Format notes live in ./README.md. Seal the solution with tools/mystery-seal.mjs before shipping.
export default {
  id: "fog-dieng",
  title: "Fog over Dieng",
  level: 1,
  setting: "Wisma Kabut, a small guesthouse on the Dieng plateau, on a night the fog closed the road",
  intro: "By late afternoon the fog had swallowed the Dieng plateau and the police closed the only road down. Five guests and their hosts settled in at Wisma Kabut, a little guesthouse with a natural hot spring two hundred metres down a path behind the house. Pak Bram Wiranata, the developer who wants to turn that spring into a private resort, went down for his nightly soak after dinner. Just after ten his assistant carried his coffee down and found him floating face down in the steaming pool. Nobody can leave until the fog lifts, and somebody here did it.",
  victim: { id: "bram", name: "Pak Bram Wiranata", about: "52, property developer from Jakarta. Planned to fence off the hot spring for a luxury resort. Used to getting his way." },
  times: ["20:00", "20:30", "21:00", "21:30", "22:00"],
  objects: [
    { id: "rock", name: "Sulfur-crusted rock", about: "The edge of the hot spring is crusted with yellow sulfur. Heavy lumps break off if you lean on them." },
    { id: "stick", name: "Walking stick", about: "A gnarled wooden walking stick that hangs in the gear shed behind the house." },
    { id: "rope", name: "Climbing rope", about: "A coil of climbing rope kept in the gear shed for the crater treks." },
    { id: "machete", name: "Machete", about: "Pak Yanto brought it from the city to clear his father's grave." },
    { id: "thermos", name: "Thermos", about: "Pak Bram's steel coffee thermos, filled in the kitchen every night." },
    { id: "jack", name: "Car jack", about: "A heavy steel car jack, in the boot of Pak Yanto's car in the car park." }
  ],
  cast: [
    {
      id: "ratmi", name: "Bu Ratmi", role: "Guesthouse owner", core: true,
      about: "58. Has run Wisma Kabut for thirty years. Refused to sell it to Pak Bram.",
      brief: "You are Bu Ratmi, owner of Wisma Kabut. Your late husband built the guesthouse by the spring, and Pak Bram wanted to buy it and fence the spring off. You told him no three times. Every evening you take ginger tea round to the guests' rooms. The rooms: 1 Pak Bram, 2 Mas Dimas, 3 Bu Sekar, 4 Pak Yanto.",
      secret: "",
      dodge: [],
      answers: {
        "time:20:00": "Serving dinner: rice, potatoes with chili, and carica for dessert. Pak Bram told the whole table the spring would be fenced off for his resort. Nobody clapped.",
        "time:20:30": "Clearing plates. Pak Yanto and Pak Bram shouted at each other in the front room. Pak Yanto said 'you'll pay for this' and stormed out the front door.",
        "time:21:00": "Washing up in the kitchen with the door shut against the cold. Just after nine Pak Bram put his head in, towel round his neck, and said he was off to the spring for his soak. He does it every night.",
        "time:21:30": "At about twenty past nine I took ginger tea round the rooms. Mas Dimas in room 2 opened his door and took his cup. Room 3, Bu Sekar's, had the lamp on under the door, but nobody answered my knock, so I took her cup back. Room 4, Pak Yanto's, was dark. Then I was back in the kitchen.",
        "time:22:00": "In the kitchen having coffee with Joko. Just after ten Mas Dimas screamed from down at the spring. Joko grabbed the rope and ran.",
        "person:bram": "He wanted my guesthouse and my spring. I told him no three times. He just smiled, like he'd already won.",
        "person:yanto": "Yanto grew up three houses down. He left twenty years ago when his family lost their land. He came back angry.",
        "person:sekar": "Bu Sekar is quiet. Out all day tapping rocks with her little hammer, writing all evening. Pak Bram had a sharp word with her after lunch, I don't know what about.",
        "person:dimas": "Mas Dimas works too hard and eats too little. Pak Bram shouts at him like a servant.",
        "person:joko": "My nephew. He knows every path on this plateau, even in fog.",
        "object:thermos": "I filled Pak Bram's thermos with coffee at nine. He told Mas Dimas to bring it down to the spring at ten.",
        "object:rock": "The edge of the spring is all yellow crust. Big lumps break off if you lean on it, so I tell guests to be careful."
      }
    },
    {
      id: "joko", name: "Mas Joko", role: "Local guide", core: false,
      about: "26. Bu Ratmi's nephew. Leads sunrise treks to the craters.",
      brief: "You are Joko, a local guide and Bu Ratmi's nephew. Tonight you spent the evening in the gear shed behind the house getting ropes and lamps ready for a sunrise trek, in case the fog lifts. The shed looks onto the path down to the spring.",
      secret: "Pak Bram offered you money last week to talk the village into selling their land. You were tempted for a whole night before you said no.",
      dodge: ["person:bram"],
      answers: {
        "time:20:00": "At dinner. When Pak Bram said the spring would be fenced, my aunt went pale.",
        "time:20:30": "I heard Pak Yanto and Pak Bram shouting in the front room. Then I went out to the gear shed at the back to sort the ropes and lamps for tomorrow's trek.",
        "time:21:00": "In the shed. Just after nine Pak Bram walked past with a towel and a lamp, down the path to the spring. A few minutes later, maybe ten past, a second light went down the same path: a headlamp. In this fog I couldn't see who was under it.",
        "time:21:30": "Still in the shed. At about twenty-five to ten the headlamp came back up the path, fast. Then I heard the back tap running for a long time. When I went inside at a quarter to ten, the trough under the tap was full of yellow mud.",
        "time:22:00": "In the kitchen with my aunt. Just after ten Mas Dimas screamed down at the spring. I took the rope and ran. We pulled Pak Bram out, too late. When we got back up, everyone came out of their rooms. Bu Sekar came out last, with her hair wet.",
        "person:bram": "Last week he offered me money to talk the village into selling. I said no. In the end I said no.",
        "person:yanto": "Pak Yanto showed me a machete at lunch. He said he'd brought it from the city to clear the weeds off his father's grave.",
        "person:sekar": "This morning at the craters Bu Sekar told me the gas vents around the spring make it no place to build anything. I wonder if she told Pak Bram that.",
        "person:dimas": "Mas Dimas is scared of Pak Bram. Scared of the fog too.",
        "person:ratmi": "My aunt would never sell this place. Never.",
        "object:stick": "My walking stick hung in the shed all night. I was in there with it the whole time.",
        "object:rope": "I took the climbing rope down when Mas Dimas screamed. Before that it was coiled in the shed beside me."
      }
    },
    {
      id: "sekar", name: "Bu Sekar", role: "Geologist", core: true,
      about: "41. Hired by Pak Bram's company to survey the ground around the spring.",
      brief: "You are Sekar, a geologist hired by Pak Bram's company to survey the hot spring.",
      secret: "",
      dodge: [],
      answers: {
        "time:20:00": "At dinner. Pak Bram talked about his resort the whole meal.",
        "time:20:30": "After dinner I sat in the front room with my notebook for a while, and went back to my room just before nine.",
        "time:22:00": "In my room. I'd just washed my hair when Mas Dimas started screaming down by the spring.",
        "person:bram": "He hired my firm to check the ground at the spring. We disagreed about my findings after lunch.",
        "person:yanto": "Pak Yanto shouted at Pak Bram after dinner. He said 'you'll pay for this'.",
        "person:ratmi": "Bu Ratmi runs a good house. She hates the resort idea.",
        "person:dimas": "Mas Dimas runs around after Pak Bram all day like a puppy.",
        "person:joko": "Joko guided me to the craters this morning. He knows the ground well.",
        "object:rock": "The crust round the spring is sulfur deposit. It breaks off in heavy lumps. I've sampled it myself."
      }
    },
    {
      id: "dimas", name: "Mas Dimas", role: "Developer's assistant", core: false,
      about: "29. Pak Bram's assistant. Carries his papers, his phone and his moods.",
      brief: "You are Dimas, Pak Bram's assistant for three years. He paid well and treated you badly. Tonight he told you to bring his coffee down to the spring at ten, and you found him dead.",
      secret: "On Pak Bram's orders you forged three villagers' signatures on land sale papers. He said if anyone found out, he would say it was your idea.",
      dodge: [],
      answers: {
        "time:20:00": "At dinner, taking notes for Pak Bram, as always.",
        "time:20:30": "Pak Bram and Pak Yanto shouted at each other in the front room. Afterwards, at about twenty to nine, Pak Bram gave me a folded note and told me to slip it under the door of room 3. I didn't read it.",
        "time:21:00": "Just after nine Pak Bram told me he was going down to soak and that I should bring his coffee thermos down at ten. Then I went to my room to finish his papers.",
        "time:21:30": "In my room, working. Bu Ratmi brought me ginger tea at about twenty past nine. My window looks over the car park: Pak Yanto was sitting in his car with the inside light on, at half past nine and still there at ten.",
        "time:22:00": "At ten I took the thermos down the path. Pak Bram was floating face down in the spring. I screamed and screamed. Joko came running with a rope.",
        "person:bram": "He paid well and treated me like a dog.",
        "person:yanto": "Pak Yanto signed papers with Pak Bram last month. Tonight Pak Bram told him the price had changed. That's what the shouting was about.",
        "person:sekar": "After lunch Pak Bram said to me, 'Bu Sekar will change her mind. She has no choice.' I don't know what he meant.",
        "person:ratmi": "Bu Ratmi brought me ginger tea. A kind woman, even to us.",
        "person:joko": "Joko jumped right into the hot water to pull Pak Bram out. I couldn't move.",
        "object:thermos": "I carried it down at ten, still full. I dropped it when I saw him.",
        "object:jack": "Our car is a rental; I don't even know where its jack is. Pak Yanto's car must have one."
      }
    },
    {
      id: "yanto", name: "Pak Yanto", role: "Returning villager", core: false,
      about: "47. Grew up in the village below. Left twenty years ago, came back this week.",
      brief: "You are Yanto. You grew up in the village below the guesthouse and swam in that hot spring as a boy. Twenty years ago your family lost their land and you left for the city. Now you are back, and everyone thinks you came to fight the developer.",
      secret: "Last month you secretly signed a paper to sell your late father's land to Pak Bram. Tonight he told you he would pay only half. The village would call you a traitor if they knew.",
      dodge: ["person:bram"],
      answers: {
        "time:20:00": "At dinner, listening to that man talk about fencing off the spring where I learned to swim.",
        "time:20:30": "I argued with Bram in the front room. I said things I shouldn't have. Then I walked out to my car.",
        "time:21:00": "Sitting in my car in the car park, with the inside light on, looking at an old photo of my father's house. I had a bottle of ciu with me. I'm not proud of it.",
        "time:21:30": "Still in my car. The fog was so thick I couldn't see the gate. The only thing I could see was the window of room 2: that young assistant bent over his desk.",
        "time:22:00": "In my car until I heard screaming from behind the house, just after ten. I ran round the side of the house.",
        "person:bram": "Last month I signed a paper to sell him my father's land. Tonight he said he'd pay half. That's why I shouted.",
        "person:dimas": "The boy sat at his window all evening, working. I watched him for want of anything else to look at.",
        "person:ratmi": "Bu Ratmi fed me when I was a boy. She's the only one here who still says hello.",
        "person:sekar": "The geologist went very quiet whenever Bram looked at her at dinner.",
        "person:joko": "Joko was a baby when I left.",
        "object:machete": "It's mine, for clearing my father's grave tomorrow. It's been in the boot of my car since I arrived.",
        "object:jack": "In my boot, under the machete. I've never touched it."
      }
    }
  ],
  clues: [
    { id: "note", title: "Room 3's waste bin", text: "A torn note in Pak Bram's handwriting: 'Spring, 21:15. Alone. Bring the REAL report, or the old business goes to the ministry.'" },
    { id: "tap", title: "The back tap", text: "The stone trough under the tap by the back door is full of yellow sulfur mud, rinsed off something tonight." },
    { id: "edge", title: "The pool's edge", text: "A fresh pale scar in the yellow crust at the edge of the pool, where a big lump was broken off. The lump is nowhere to be seen. The boiling vent beside the pool would swallow anything." },
    { id: "boots", title: "Boots by the back door", text: "Four pairs of rubber boots. One pair, size 38 (a small foot), is wet inside and smells of rotten eggs." },
    { id: "report", title: "The geologist's briefcase", text: "Two versions of the spring survey. One, signed, says: 'Toxic gas vents. Unsafe to build.' The other, unsigned, says the ground is safe." },
    { id: "boot", title: "Pak Yanto's car boot", text: "A machete with grass and red earth on the blade, dry. Under it, a rusty car jack." },
    { id: "car", title: "Pak Yanto's car", text: "A half-empty bottle of ciu, an old photo of a wooden house, and the inside light switch still set to ON." },
    { id: "papers", title: "Mas Dimas's folder", text: "Three land sale papers. The villagers' signatures all look like the same hand wrote them." },
    { id: "flask", title: "The thermos", text: "Found on the path by the pool: full of coffee, lid still screwed tight." },
    { id: "shed", title: "The gear shed", text: "The walking stick hangs on its nail, dry and clean, a cobweb across the handle. One hook for the climbing rope is empty." },
    { id: "tea", title: "Bu Ratmi's tea tray", text: "On the kitchen counter, still on the tray she carried round the rooms: two cups of ginger tea, full and stone cold." }
  ],
  coroner: [
    "He died between nine and ten in the evening.",
    "One heavy blow to the side of the head. No cut. He went into the water still breathing.",
    "The wound is rough and uneven. There is no paint, rust or metal in it.",
    "Yellow sulfur crystals are pressed deep into the wound. His watch stopped at 21:22, when he went into the hot water.",
    "Yellow mud from the pool's edge is packed under his fingernails: he grabbed at whoever stood over him in that mud."
  ],
  solution: "sealed:eyJraWxsZXIiOiJzZWthciIsIndlYXBvbiI6InJvY2siLCJraWxsZXJCcmllZiI6IllvdSBraWxsZWQgUGFrIEJyYW0uIFlvdXIgc3VydmV5IGZvdW5kIGRlYWRseSBnYXMgdmVudHMgYXQgdGhlIHNwcmluZywgYW5kIGhlIHdhbnRlZCBhIHJlcG9ydCB0aGF0IHNhaWQgJ3NhZmUnLiBXaGVuIHlvdSByZWZ1c2VkLCBoZSB0aHJlYXRlbmVkIHRvIHNlbmQgdGhlIG1pbmlzdHJ5IHByb29mIG9mIGEgcmVwb3J0IHlvdSBmdWRnZWQgeWVhcnMgYWdvLCB3aGljaCB3b3VsZCBlbmQgeW91ciBjYXJlZXIuIEF0IGRpbm5lci10aW1lIGhlIGhhZCBhIG5vdGUgc2xpcHBlZCB1bmRlciB5b3VyIGRvb3I6IG1lZXQgYXQgdGhlIHNwcmluZyBhdCAyMToxNSB3aXRoIHRoZSAncmVhbCcgcmVwb3J0LiBBdCBhYm91dCB0ZW4gcGFzdCBuaW5lIHlvdSB3ZW50IGRvd24gdGhlIGJhY2sgcGF0aCBpbiB5b3VyIGhlYWRsYW1wLiBIZSBsYXVnaGVkIGF0IHlvdTsgeW91IGJyb2tlIGEgbHVtcCBvZiBzdWxmdXIgY3J1c3Qgb2ZmIHRoZSBwb29sJ3MgZWRnZSBhbmQgaGl0IGhpbSBvbmNlLCBhbmQgaGUgZmVsbCBpbnRvIHRoZSB3YXRlci4gWW91IHRocmV3IHRoZSBsdW1wIGludG8gdGhlIGJvaWxpbmcgdmVudCwgY2FtZSBiYWNrIHVwIGF0IGFib3V0IDIxOjM1LCByaW5zZWQgdGhlIHllbGxvdyBtdWQgb2ZmIHlvdXIgYm9vdHMgYXQgdGhlIGJhY2sgdGFwIGFuZCB3YXNoZWQgeW91ciBoYWlyLiBZb3VyIHN0b3J5OiB5b3Ugd2VyZSBpbiB5b3VyIHJvb20gd3JpdGluZyBhbGwgZXZlbmluZywgYW5kIEJ1IFJhdG1pIGJyb3VnaHQgeW91IHRlYS4iLCJob3ciOiJCdSBTZWthciBraWxsZWQgUGFrIEJyYW0gd2l0aCBhIGx1bXAgb2Ygc3VsZnVyIGNydXN0IGZyb20gdGhlIHBvb2wncyBlZGdlLiBIZXIgc3VydmV5IHNhaWQgdGhlIHNwcmluZyB3YXMgdG9vIGRhbmdlcm91cyB0byBidWlsZCBvbjsgaGUgd2FudGVkIGl0IHRvIHNheSAnc2FmZScsIGFuZCB0aHJlYXRlbmVkIHRvIGV4cG9zZSBhbiBvbGQgcmVwb3J0IHNoZSBoYWQgZnVkZ2VkLiBIZSBoYWQgYSBub3RlIHNsaXBwZWQgdW5kZXIgaGVyIGRvb3IgKHJvb20gMykgZm9yIGEgbWVldGluZyBhdCB0aGUgc3ByaW5nIGF0IDIxOjE1LiBTaGUgd2VudCBkb3duIHRoZSBiYWNrIHBhdGggaW4gaGVyIGhlYWRsYW1wIGF0IGFib3V0IDIxOjEwLCBzdHJ1Y2sgaGltIGF0IDIxOjIyIGFuZCBoZSBmZWxsIGludG8gdGhlIHBvb2wuIFNoZSB0aHJldyB0aGUgcm9jayBpbnRvIHRoZSBib2lsaW5nIHZlbnQsIGNhbWUgYmFjayB1cCBhdCBhYm91dCAyMTozNSwgcmluc2VkIGhlciBib290cyBhdCB0aGUgYmFjayB0YXAgYW5kIHdhc2hlZCBoZXIgaGFpci4gU2hlIGNsYWltZWQgc2hlJ2QgYmVlbiBpbiBoZXIgcm9vbSBhbmQgaGFkIEJ1IFJhdG1pJ3MgdGVhLCBidXQgYXQgMjE6MjAgcm9vbSAzIG5ldmVyIGFuc3dlcmVkIEJ1IFJhdG1pJ3Mga25vY2suIiwiZ2l2ZWF3YXlzIjpbIkJ1IFNla2FyIHNheXMgQnUgUmF0bWkgYnJvdWdodCBoZXIgdGVhIHdoaWxlIHNoZSB3b3JrZWQgaW4gaGVyIHJvb20uIEJ1IFJhdG1pIHNheXMgcm9vbSAzIGRpZG4ndCBhbnN3ZXIgYXQgdHdlbnR5IHBhc3QgbmluZSBhbmQgc2hlIHRvb2sgdGhlIGN1cCBiYWNrLiIsIkpva28gc2F3IGEgaGVhZGxhbXAgZ28gZG93biB0byB0aGUgc3ByaW5nIGF0IGFib3V0IDIxOjEwIGFuZCBjb21lIGJhY2sgYXQgMjE6MzU7IHRoZW4gdGhlIGJhY2sgdGFwIHJhbiB5ZWxsb3cgbXVkLiBBIHNtYWxsIHBhaXIgb2YgYm9vdHMgd2FzIHdldCB3aXRoIHN1bGZ1ci4iLCJUaGUgd2VhcG9uIHdhcyBhIGx1bXAgb2Ygc3VsZnVyIGNydXN0OiByb3VnaCwgbm8gbWV0YWwsIHN1bGZ1ciBjcnlzdGFscyBpbiB0aGUgd291bmQsIGEgZnJlc2ggc2NhciBvbiB0aGUgcG9vbCdzIGVkZ2UuIiwiUGFrIEJyYW0gaGFkIGEgbm90ZSBzbGlwcGVkIHVuZGVyIHJvb20gMydzIGRvb3IgYmVmb3JlIG5pbmU7IGhlJ2Qgc2FpZCBCdSBTZWthciAnaGFzIG5vIGNob2ljZScgYnV0IHRvIGNoYW5nZSBoZXIgbWluZC4iLCJQYWsgWWFudG8gYW5kIE1hcyBEaW1hcyBjb3VsZCBzZWUgZWFjaCBvdGhlciB0aHJvdWdoIHRoZSB3aW5kb3cgYWxsIGV2ZW5pbmcuIl0sImNvdmVyIjp7InRpbWU6MjE6MDAiOiJJbiBteSByb29tIGZyb20gYWJvdXQgbmluZSwgd3JpdGluZyB1cCB0aGUgZGF5J3Mgcm9jayBzYW1wbGVzIGJ5IGxhbXBsaWdodC4iLCJ0aW1lOjIxOjMwIjoiU3RpbGwgaW4gbXkgcm9vbSwgd3JpdGluZy4gQnUgUmF0bWkgYnJvdWdodCBnaW5nZXIgdGVhIHJvdW5kIGF0IHNvbWUgcG9pbnQgYW5kIEkgZHJhbmsgaXQgb3ZlciBteSBub3Rlcy4gSSBkaWRuJ3QgaGVhciBhIHRoaW5nIG92ZXIgdGhlIHdpbmQuIn0sImxpZXMiOnsicGVyc29uOmJyYW0iOiJJJ2Qgb25seSBtZXQgaGltIHRoaXMgd2Vlay4gV2UgaGFkIG5vIHByb2JsZW1zIGF0IGFsbC4iLCJ0aW1lOjIyOjAwIjoiSSB3YXMgYWxyZWFkeSBhc2xlZXAgd2hlbiBNYXMgRGltYXMgc3RhcnRlZCBzY3JlYW1pbmcuIEkgY2FtZSBvdXQgaW4gbXkgc2Fyb25nLiJ9fQ=="
};
