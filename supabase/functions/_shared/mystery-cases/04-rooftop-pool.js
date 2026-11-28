// Case 4. Format notes live in ./README.md.
export default {
  id: "rooftop-pool",
  title: "The Rooftop Pool",
  level: 2,
  setting: "The launch party of Hotel Awan Jingga, a boutique hotel in Kemang, Jakarta, on its twelfth-floor rooftop",
  intro: "Hotel Awan Jingga opened its rooftop to two hundred guests tonight: a bar, a DJ, fireworks over the city at midnight, and a glass-walled infinity pool on the far side of a frosted partition. The star guest was Nadia Kusuma, three million followers, paid to post the night. At one o'clock the hotel's security guard went out to close the pool deck and found her floating face down in the water. The lifts are locked, the police are on their way up, and nobody on this rooftop is going home yet.",
  victim: { id: "nadia", name: "Nadia Kusuma", about: "27. Lifestyle influencer, the face of the launch. Charming on camera, sharp-tongued off it." },
  times: ["23:00", "23:30", "00:00", "00:30", "01:00"],
  objects: [
    { id: "bucket", name: "Champagne bucket", about: "Heavy silver buckets stood on every table, full of ice and launch champagne." },
    { id: "cable", name: "Headphone cable", about: "A long coiled cable of the kind DJs plug into their headphones." },
    { id: "skimmer", name: "Pool skimmer pole", about: "A long aluminium pole with a mesh net at the end, for fishing leaves out of the pool." },
    { id: "cocktail", name: "Pink cocktail", about: "The 'Pink Launch': gin, lychee and rose syrup, the drink of the night." },
    { id: "ringlight", name: "Ring-light stand", about: "A tall telescopic metal stand with a round light on top, set up on the pool deck for photos." },
    { id: "cushion", name: "Lounge cushion", about: "Thick waterproof cushions from the sun loungers around the pool." }
  ],
  cast: [
    {
      id: "hendra", name: "Pak Hendra", role: "Hotel manager",
      about: "50. Manages Hotel Awan Jingga. Tonight was his big night.",
      brief: "You are Hendra, the hotel's manager. You hired Nadia for the launch through her agent, Rina, and you needed tonight to go perfectly: the owners are watching.",
      secret: "The hotel's 200-million-rupiah fee for Nadia's posts was paid, at Rina's request, into Rina's own bank account, and Rina handed you 20 million in cash afterwards. If the owners find out, you're finished.",
      dodge: ["person:rina"],
      answers: {
        "time:23:00": "Giving the welcome speech by the bar and cutting the ribbon with Nadia. Dimas took about a hundred photos of it.",
        "time:23:30": "On the lounge sofas talking business with Bu Rina. Around half past eleven Nadia had a screaming match with the DJ at his booth. Rina didn't even look round.",
        "time:00:00": "At the north railing with the press for the fireworks. At about ten past twelve I saw Bu Rina walk to the lift alone, phone in hand. From about a quarter past I gave an interview to a news site on the lounge sofas.",
        "time:00:30": "The interview ran until about twenty-five to one. Then I took the lift down to see off a VIP. In the lobby lounge Bu Rina was sitting barefoot, her gold heels on the floor beside her, phone in her hand. The hem of her dress was dark, as if it was wet. She didn't look up.",
        "time:01:00": "I came back up a few minutes before one. I was by the bar when Pak Joko shouted from the pool deck.",
        "person:nadia": "Talented, and she knew it. She'd already posted three complaints about the lifts tonight.",
        "person:rina": "Bu Rina handles all of Nadia's deals. She's very... efficient with money.",
        "person:reza": "The DJ was Nadia's idea before they broke up. We couldn't cancel him in time.",
        "person:sasha": "Sasha came as a guest of the owners. Putting her and Nadia on the same rooftop was not my idea.",
        "person:joko": "Pak Joko is our most reliable guard. Tonight he was on the door, then the lobby desk, then his rounds.",
        "person:yoga": "Yoga runs the best bar in South Jakarta. He never leaves it during service.",
        "object:skimmer": "The pool boy finishes at six and hangs the skimmer on its hooks by the pump room, right next to the service stairs door.",
        "object:cushion": "The lounger cushions out there are heavy outdoor ones. The wind still blows them about."
      }
    },
    {
      id: "yoga", name: "Yoga", role: "Bartender", core: true,
      about: "29. Head bartender. His bar faces the glass door to the pool deck.",
      brief: "You are Yoga, the rooftop's head bartender. You worked the bar all night without a break. From behind it you look straight at the glass door that leads out to the pool deck.",
      secret: "Early in the evening you hid a silver champagne bucket with two bottles of launch champagne in the staff cupboard to take home after the party.",
      dodge: ["object:bucket"],
      answers: {
        "time:23:00": "Behind the bar, flat out. Pak Hendra gave his speech right in front of me.",
        "time:23:30": "At the bar. At half past eleven Nadia threw a vodka soda in the DJ's face and he shouted 'you'll regret this'. At about twenty to twelve Sasha bought a Pink Launch and carried it over to Nadia. At ten to twelve Nadia went out through the glass door to the pool deck with her phone on a tripod and that drink, and told everyone not to bother her.",
        "time:00:00": "At the bar the whole time. The glass door to the pool deck is right in front of me, and nobody went through it after Nadia, not once, until Pak Joko at one. Everyone else crowded the north railing for the fireworks. At about ten past twelve Bu Rina went into the lift on her own.",
        "time:00:30": "Pak Hendra was doing an interview on the sofas behind me from about a quarter past twelve. Dimas sat at the bar showing me his fireworks photos. At about half past, DJ Reza came back to his booth from the north side looking pleased with himself, and Sasha came back from the same side a minute later.",
        "time:01:00": "At about ten to one Pak Joko came up and went out through the glass door to close the deck. Bu Rina stepped out of the lift a few minutes later and ordered a double. Then Pak Joko shouted, and I ran out.",
        "person:nadia": "She sent back two drinks tonight before the one Sasha bought her.",
        "person:rina": "At about ten to twelve Bu Rina was at the bar drinking fast, watching Nadia walk out to the pool deck.",
        "person:reza": "He left his booth at midnight and his music kept going. DJs do that with a long mix.",
        "person:sasha": "Sasha paid for the Pink Launch herself and walked it over. Nadia took it without a word.",
        "person:joko": "Pak Joko came up at ten to one. He pulled her out of the water himself.",
        "person:dimas": "Dimas was at my bar from about a quarter past twelve until the guard shouted.",
        "object:cocktail": "I made the Pink Launch myself: gin, lychee, rose syrup, ice. Nothing else went in it.",
        "object:skimmer": "The skimmer hangs on hooks at the far end of the deck, by the pump room and the service stairs door. You can't see that corner from the bar.",
        "object:bucket": "I hid one bucket with two bottles in the staff cupboard to take home after. It's still there. Nothing to do with Nadia."
      }
    },
    {
      id: "sasha", name: "Sasha", role: "Rival influencer",
      about: "25. Two million followers and a public feud with Nadia.",
      brief: "You are Sasha, an influencer and Nadia's biggest rival online. The feud is good for both your numbers, but it's real too: for two months you have been secretly seeing Reza, Nadia's ex.",
      secret: "From just after midnight to about half past you were in the north fire stairs with Reza. Nadia found out about you two last week.",
      dodge: ["time:00:00", "person:reza"],
      answers: {
        "time:23:00": "Arriving. I did my entrance photos by the lifts. Nadia pretended not to see me.",
        "time:23:30": "I watched Nadia throw a drink at Reza. At about twenty to twelve I bought her a Pink Launch as a peace offering. She took it without a word, and at ten to twelve she went out to the pool deck with it.",
        "time:00:00": "At midnight I watched the fireworks from the north railing. Then Reza and I slipped out of the north fire door by the lifts and sat on the stairs until about half past. We weren't anywhere near the pool.",
        "time:00:30": "Back at the party by about half past. I sat on the sofas near Pak Hendra's interview, pretending to scroll my phone.",
        "time:01:00": "At the bar when the guard shouted. I didn't go out. I didn't want to see.",
        "person:nadia": "Last week Nadia messaged me, of all people, to ask how much brands pay me per post. When I told her, she went quiet. I think she'd just worked out she was being paid far less than she should be.",
        "person:rina": "Rina wore gold heels she clearly couldn't walk in. She kept slipping them off under the table.",
        "person:reza": "Fine. Reza and I have been together for two months. Nadia found out last week. That's what the drink was about.",
        "person:dimas": "Dimas sells photos to gossip accounts. Everybody knows, except apparently Nadia, until recently.",
        "person:hendra": "Pak Hendra was sweating through his interview.",
        "object:cocktail": "Yes, I bought it. It was a peace offering. The bartender made it right in front of me."
      }
    },
    {
      id: "rina", name: "Bu Rina", role: "Nadia's agent", core: true,
      about: "38. Nadia's manager and agent for six years.",
      brief: "You are Rina, Nadia's agent. You found her when she had two thousand followers and you built her career.",
      secret: "",
      dodge: [],
      answers: {
        "time:23:00": "Beside Nadia while she cut the ribbon, holding her bag and her second phone. That's my job.",
        "time:23:30": "On the lounge sofas with Pak Hendra, going over the hotel's invoice. I saw Nadia throw a drink at Reza. A bit later she went out to the pool deck to shoot alone and told everyone to leave her be.",
        "time:01:00": "I came back up in the lift just before one and ordered a drink at the bar. Then the guard started shouting on the pool deck.",
        "person:nadia": "Six years I managed her, since she had two thousand followers. Lately she wanted to read every contract herself. Other people were filling her head.",
        "person:reza": "Reza never got over her. Tonight she threw a drink in his face and he told her she'd regret it.",
        "person:sasha": "Sasha wants everything Nadia has. She even bought her a drink tonight, smiling like a snake.",
        "person:hendra": "Pak Hendra got a very good deal out of us.",
        "person:joko": "The guard checked my name twice at the door, as if I hadn't written the guest list myself.",
        "person:dimas": "Dimas takes the photos. Nadia had stopped trusting him lately.",
        "person:yoga": "The bartender pours strong.",
        "object:cocktail": "Sasha handed her that pink cocktail. I'd look at that, if I were you."
      }
    },
    {
      id: "dimas", name: "Dimas", role: "Photographer",
      about: "31. Nadia's regular photographer, shooting the launch tonight.",
      brief: "You are Dimas, a photographer who has shot Nadia for three years. You set up your ring light on the pool deck for her midnight shoot.",
      secret: "For a year you have been selling unflattering candid photos of Nadia to a gossip account. She found out yesterday and swore no brand would ever hire you again.",
      dodge: ["person:nadia"],
      answers: {
        "time:23:00": "Shooting the ribbon-cutting. Nadia made me redo it four times.",
        "time:23:30": "I photographed the drink-throwing, I'm afraid. At about twenty to twelve I set my ring light up on the pool deck for Nadia's midnight shoot and came back in through the glass door a few minutes later.",
        "time:00:00": "Shooting the fireworks from the north railing until about a quarter past. Then I sat at the bar to change lenses. At about twenty-five past, through the frosted partition, I saw two blurry shapes at the far end of the pool: one at the edge, and one standing over the water holding something long, like a pole. I thought it was staff fishing something out.",
        "time:00:30": "At the bar showing Yoga my fireworks shots until nearly one. Pak Hendra was doing an interview on the sofas behind us.",
        "time:01:00": "Still at the bar. Pak Joko went out through the glass door and shouted. I ran out with my camera. I'm not proud of that.",
        "person:nadia": "She found out yesterday that I sell candid shots of her to a gossip account. She said she'd make sure no brand ever hired me again.",
        "person:rina": "Rina wore a long green silk dress and gold heels tonight. Yesterday Nadia asked me whether I knew which bank Rina uses. Strange question.",
        "person:reza": "Reza and Nadia were together two years. He still had her name on his laptop sticker.",
        "person:sasha": "Sasha poses like she's being paid by the minute.",
        "person:joko": "The guard was on the rooftop door at the start, very strict with the list.",
        "object:ringlight": "I set it up by the pool for Nadia at twenty to twelve. When I got it back after, the base was cracked. The wind up there knocks everything over.",
        "object:skimmer": "There's a skimmer pole on hooks at the far end of the deck. I nearly walked into it setting up."
      }
    },
    {
      id: "reza", name: "DJ Reza", role: "DJ, Nadia's ex-boyfriend",
      about: "30. Played the launch party. Dated Nadia for two years until March.",
      brief: "You are Reza, the DJ. You and Nadia broke up in March and it was ugly. Tonight she found out, publicly, that you are now with Sasha.",
      secret: "From just after midnight to about half past you were in the north fire stairs with Sasha, while a pre-mixed set played from your booth.",
      dodge: ["time:00:00"],
      answers: {
        "time:23:00": "Playing the opening set at the DJ booth.",
        "time:23:30": "Nadia came to the booth at half past eleven and screamed at me about Sasha, then threw her drink in my face. I said she'd regret making a scene. I meant online. Nothing else.",
        "time:00:00": "At midnight I started a forty-minute mix and slipped out the north fire door by the lifts with Sasha. We sat on the stairs until about half past. That side doesn't go anywhere near the pool.",
        "time:00:30": "Back at the booth at about half past twelve; the mix was nearly done. I played until the guard shouted.",
        "time:01:00": "Still playing. When Pak Joko shouted I cut the music.",
        "person:nadia": "We broke up in March. Tonight she threw a drink at me in front of two hundred people.",
        "person:sasha": "Sasha's not who people think she is. She's kind.",
        "person:rina": "Rina ran Nadia's whole life, money and all. Nadia never even saw her own bank statements when we were together.",
        "person:dimas": "Dimas photographs everything. Ask for his memory card.",
        "person:hendra": "The manager kept asking me to turn it down for the neighbours.",
        "object:cable": "I always carry a spare headphone cable. It was gone when I got back to the booth at half past twelve. I don't know where I dropped it."
      }
    },
    {
      id: "joko", name: "Pak Joko", role: "Security guard", core: true,
      about: "45. Night security at Hotel Awan Jingga. He found the body.",
      brief: "You are Joko, the hotel's night guard. You checked names at the rooftop door, then took over the lobby desk, then did your rounds, then went up to close the pool deck at one.",
      secret: "Now and then you take cash to let couples into the empty rooms on the eleventh floor, which is closed for renovation. That's why you checked eleven so carefully tonight.",
      dodge: [],
      answers: {
        "time:23:00": "On the rooftop door by the lifts, checking names against the guest list.",
        "time:23:30": "Still on the door until about a quarter to twelve. I saw Nadia shouting at the DJ. Then I went down to the lobby desk.",
        "time:00:00": "At the lobby desk from a quarter to twelve. Just after midnight I watched the lift display: the car came down from the roof at about ten past twelve and stopped at eleven, the closed floor. Nobody came into the lobby before I started my rounds at twenty past.",
        "time:00:30": "I took the lift to ten and walked up the service stairs to check eleven. At about twenty-five past twelve, by the stair door on the eleventh-floor landing, there was a pair of gold high heels standing neatly side by side. I thought a couple had sneaked into an empty room, so I searched the corridor. At about half past I heard the lift ding on eleven, but the doors had shut before I got there. When I went back to the landing at about twenty to one, the heels were gone. Then I went down to the lobby.",
        "time:01:00": "At about ten to one I went up to close the pool deck as usual. I went out through the glass door by the bar and found her floating face down at the far end. I pulled her out. Too late.",
        "person:nadia": "She complained to me twice about the lift being slow.",
        "person:rina": "The agent lady was in the lobby lounge on her phone when I came back down, at about a quarter to one.",
        "person:hendra": "The manager told me to keep the pool deck open late so Nadia could shoot there.",
        "person:reza": "When I shouted from the pool deck the music cut out at once, so the DJ was at his booth by then.",
        "person:yoga": "Yoga was behind the bar when I went through. He always is.",
        "object:skimmer": "When I pulled her out I grabbed the skimmer off its hooks by the service stairs door. It was already wet, and the pool boy goes home at six.",
        "object:cushion": "There was a cushion floating at the other end of the pool, far from her."
      }
    }
  ],
  clues: [
    { id: "skimmer", title: "The skimmer pole", text: "Back on its hooks by the pump room, beside the service stairs door. The net is still dripping although the pool boy hung it up dry at six. Two long dark hairs are caught in the mesh." },
    { id: "video", title: "Nadia's phone", text: "Still on its tripod at the pool edge. The last clip runs from 00:14 to 00:19: fireworks reflected in the water. At the very end Nadia turns toward the pump-room corner and says: 'Oh. It's you. Since when do you take the back stairs?' Then the storage-full warning." },
    { id: "landing", title: "The eleventh-floor landing", text: "The renovation floor is thick with plaster dust. By the service stairs door: two small dents side by side, where a pair of heels stood, and small bare footprints going up the stairs toward the roof and coming back down." },
    { id: "phone", title: "Rina's call log", text: "Outgoing calls to a Singapore number: 00:12 (not connected, 0 seconds) and 00:41 (17 minutes)." },
    { id: "laptop", title: "Nadia's laptop", text: "A draft email to a lawyer, written yesterday: 'I've gone through every brand contract. About 900 million rupiah never reached me. I'm ending R.'s contract on Monday and I'll tell my followers why.'" },
    { id: "invoice", title: "The hotel's payment slip", text: "The hotel's fee for Nadia's posts, 200 million rupiah, was transferred on 20 November to an account in the name of Rina Wulandari, not to Nadia." },
    { id: "bar", title: "The bar tab", text: "23:40: one Pink Launch, paid by Sasha. The night's stock count is also short one silver champagne bucket and two bottles of launch champagne." },
    { id: "northstairs", title: "The north fire stairs", text: "Two plastic cups on the top step, one with lipstick in Sasha's shade, and a coiled headphone cable. This stairwell opens only onto the party side of the rooftop." },
    { id: "booth", title: "The DJ booth", text: "The playback screen shows a 40-minute pre-mixed set started at 23:58. Nobody needed to touch the decks while it played." },
    { id: "door", title: "The glass door log", text: "The glass door between the bar and the pool deck logs every opening: 23:41, 23:48, 23:51, then nothing until 00:56." },
    { id: "ringlight", title: "The ring light", text: "Lying on its side in the photo corner, base cracked. It is completely dry: no water, no hair, nothing on the pole." },
    { id: "cushion", title: "The floating cushion", text: "A lounger cushion floating at the shallow end, a long way from where Nadia was found. The lounger it came from stands by the windy open edge of the deck." }
  ],
  coroner: [
    "Time of death: between midnight and a quarter to one.",
    "She drowned: there is water in her lungs. No marks on her neck; she was not strangled first.",
    "Alcohol in her blood but no drugs. A small graze on her temple, too light to knock her out: she probably struck the pool edge as she went in.",
    "Bruises across the backs of both shoulders: she was held under from the poolside with something long and rigid.",
    "A faint pattern of tiny squares is pressed into the skin between her shoulder blades, like the print of a mesh."
  ],
  solution: "sealed:eyJraWxsZXIiOiJyaW5hIiwid2VhcG9uIjoic2tpbW1lciIsImtpbGxlckJyaWVmIjoiWW91IGtpbGxlZCBOYWRpYS4gRm9yIHllYXJzIHlvdSBza2ltbWVkIGhlciBicmFuZCBmZWVzLCBhYm91dCA5MDAgbWlsbGlvbiBydXBpYWgsIGFuZCBzaGUgaGFkIHdvcmtlZCBpdCBvdXQ6IG9uIE1vbmRheSBzaGUgd291bGQgZmlyZSB5b3UgYW5kIHRlbGwgdGhyZWUgbWlsbGlvbiBwZW9wbGUgd2h5LiBBdCB0ZW4gcGFzdCB0d2VsdmUgeW91IHRvb2sgdGhlIGxpZnQgZG93biBhbmQgZGlhbGxlZCBTaW5nYXBvcmUgc28geW91ciBwaG9uZSB3b3VsZCBzaG93IGEgY2FsbCwgYnV0IHlvdSBnb3Qgb2ZmIGF0IHRoZSBjbG9zZWQgZWxldmVudGggZmxvb3IsIGxlZnQgeW91ciBnb2xkIGhlZWxzIGJ5IHRoZSBzZXJ2aWNlIHN0YWlycyBkb29yIGFuZCBjbGltYmVkIGJhcmVmb290IHRvIHRoZSBwb29sIGRlY2ssIHRoZSBiYWNrIHdheSwgdW5zZWVuIGZyb20gdGhlIGJhci4gTmFkaWEgd2FzIGZpbG1pbmcgYXQgdGhlIGVkZ2UuIFlvdSBhcmd1ZWQsIHlvdSBzaG92ZWQgaGVyLCBzaGUgZ3JhemVkIGhlciBoZWFkIG9uIHRoZSBlZGdlIGFuZCB3ZW50IGluLCBhbmQgeW91IGhlbGQgaGVyIHVuZGVyIHdpdGggdGhlIHNraW1tZXIgcG9sZSB1bnRpbCBzaGUgd2FzIHN0aWxsLiBZb3UgaHVuZyB0aGUgcG9sZSBiYWNrIG9uIGl0cyBob29rcywgd2VudCBkb3duIHRvIGVsZXZlbiwgdG9vayB5b3VyIGhlZWxzIGFuZCB0aGUgbGlmdCB0byB0aGUgbG9iYnksIGFuZCBzYXQgaW4gdGhlIGxvdW5nZSBvbiB0aGUgcGhvbmUuIFRoZSBoZW0gb2YgeW91ciBkcmVzcyBnb3Qgd2V0LiBZb3VyIHN0b3J5OiB5b3Ugd2VudCBkb3duIHRvIHRoZSBsb2JieSBhdCB0ZW4gcGFzdCB0d2VsdmUgdG8gY2FsbCBTaW5nYXBvcmUgYW5kIHN0YXllZCB0aGVyZSB1bnRpbCBuZWFybHkgb25lLiIsImhvdyI6IkJ1IFJpbmEgZHJvd25lZCBOYWRpYSB3aXRoIHRoZSBwb29sIHNraW1tZXIgcG9sZS4gTmFkaWEgaGFkIGZvdW5kIG91dCBSaW5hIHdhcyBzdGVhbGluZyBoZXIgZmVlcyBhbmQgcGxhbm5lZCB0byBmaXJlIGFuZCBleHBvc2UgaGVyIG9uIE1vbmRheS4gQXQgMDA6MTAgUmluYSB0b29rIHRoZSBsaWZ0IGFsb25lLCBkaWFsbGVkIFNpbmdhcG9yZSAoMCBzZWNvbmRzKSBhbmQgZ290IG9mZiBhdCB0aGUgY2xvc2VkIGVsZXZlbnRoIGZsb29yLiBTaGUgbGVmdCBoZXIgZ29sZCBoZWVscyBieSB0aGUgc2VydmljZSBzdGFpcnMgZG9vciwgY2xpbWJlZCBiYXJlZm9vdCB0byB0aGUgcG9vbCBkZWNrICh0aGUgb25seSBvdGhlciB3YXkgb250byBpdCBiZXNpZGVzIHRoZSBnbGFzcyBkb29yIFlvZ2Egd2F0Y2hlZCBhbGwgbmlnaHQpLCBwdXNoZWQgTmFkaWEgaW4gYXQgYWJvdXQgMDA6MjIgYW5kIGhlbGQgaGVyIHVuZGVyIHdpdGggdGhlIHNraW1tZXIuIFNoZSB3ZW50IGJhY2sgZG93biB0byBlbGV2ZW4gYXQgYWJvdXQgMDA6MzAsIHBpY2tlZCB1cCBoZXIgaGVlbHMgd2hpbGUgSm9rbyBzZWFyY2hlZCB0aGUgY29ycmlkb3IsIHJvZGUgdGhlIGxpZnQgdG8gdGhlIGxvYmJ5IGFuZCBzYXQgYmFyZWZvb3QgaW4gdGhlIGxvdW5nZSwgd2V0IGhlbSBhbmQgYWxsLCB1bnRpbCBzaGUgY2FsbGVkIFNpbmdhcG9yZSBmb3IgcmVhbCBhdCAwMDo0MS4iLCJnaXZlYXdheXMiOlsiUmluYSBzYXlzIHNoZSByb2RlIHRoZSBsaWZ0IHRvIHRoZSBsb2JieSBhdCAwMDoxMCwgYnV0IEpva28gd2F0Y2hlZCB0aGUgbGlmdCBzdG9wIGF0IHRoZSBjbG9zZWQgZWxldmVudGggZmxvb3IgYW5kIG5vYm9keSByZWFjaGVkIHRoZSBsb2JieSBiZWZvcmUgMDA6MjAuIiwiSm9rbyBmb3VuZCBhIHBhaXIgb2YgZ29sZCBoZWVscyBieSB0aGUgZWxldmVudGgtZmxvb3Igc2VydmljZSBzdGFpcnMgZG9vciBhdCAwMDoyNSwgZ29uZSBieSAwMDo0MC4gUmluYSB3b3JlIGdvbGQgaGVlbHMgKFNhc2hhLCBEaW1hcyksIGFuZCBIZW5kcmEgc2F3IGhlciBiYXJlZm9vdCBpbiB0aGUgbG9iYnkgYXQgYWJvdXQgMDA6Mzcgd2l0aCBhIHdldCBoZW0uIiwiTm9ib2R5IHdlbnQgdGhyb3VnaCB0aGUgZ2xhc3MgZG9vciBhZnRlciBOYWRpYSAoWW9nYSwgZG9vciBsb2cpLCBzbyB0aGUga2lsbGVyIGNhbWUgdXAgdGhlIHNlcnZpY2Ugc3RhaXJzLCB3aGljaCBvcGVuIGJlc2lkZSB0aGUgc2tpbW1lciBob29rcy4iLCJXZWFwb246IGRyb3duZWQsIGhlbGQgdW5kZXIgZnJvbSB0aGUgcG9vbHNpZGUgd2l0aCBzb21ldGhpbmcgbG9uZyBhbmQgcmlnaWQgdGhhdCBsZWZ0IGEgbWVzaCBwcmludDogdGhlIHNraW1tZXIgcG9sZSwgc3RpbGwgd2V0IGhvdXJzIGFmdGVyIHRoZSBwb29sIGJveSBodW5nIGl0IHVwIGRyeS4iLCJSZXphIGFuZCBTYXNoYSB3ZXJlIHRvZ2V0aGVyIG9uIHRoZSBub3J0aCBmaXJlIHN0YWlycywgd2hpY2ggb3BlbiBvbmx5IG9udG8gdGhlIHBhcnR5IHNpZGUuIl0sImNvdmVyIjp7InRpbWU6MDA6MDAiOiJBdCBtaWRuaWdodCBJIHdhdGNoZWQgdGhlIGZpcmV3b3JrcyB3aXRoIGV2ZXJ5b25lIGF0IHRoZSBub3J0aCByYWlsaW5nLiBBdCBhYm91dCB0ZW4gcGFzdCB0d2VsdmUgSSB0b29rIHRoZSBsaWZ0IGRvd24gdG8gdGhlIGxvYmJ5IHRvIGNhbGwgYSBicmFuZCBpbiBTaW5nYXBvcmUuIFlvdSBjYW4ndCBoZWFyIHlvdXJzZWxmIHRoaW5rIHVwIGhlcmUuIiwidGltZTowMDozMCI6IkluIHRoZSBsb2JieSBsb3VuZ2Ugb24gdGhlIHBob25lIHRvIFNpbmdhcG9yZS4gVGhleSBrZXB0IG1lIHdhaXRpbmcgZm9yZXZlciwgdGhlbiB3ZSB0YWxrZWQgdW50aWwgbmVhcmx5IG9uZS4gTXkgZmVldCB3ZXJlIGtpbGxpbmcgbWUsIHNvIEkgdG9vayBteSBoZWVscyBvZmYuIn0sImxpZXMiOnsicGVyc29uOm5hZGlhIjoiV2Ugd2VyZSBsaWtlIHNpc3RlcnMuIFNpeCB5ZWFycywgYW5kIG5ldmVyIGEgY3Jvc3Mgd29yZCBhYm91dCBtb25leS4iLCJvYmplY3Q6c2tpbW1lciI6IkkgbmV2ZXIgc2V0IGZvb3Qgb24gdGhlIHBvb2wgZGVjayB0b25pZ2h0LiBJIHdvdWxkbid0IGtub3cgd2hlcmUgdGhleSBrZWVwIGFueXRoaW5nIG91dCB0aGVyZS4ifX0="
};
