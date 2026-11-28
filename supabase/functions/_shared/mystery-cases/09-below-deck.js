// Case 9. Format notes live in ./README.md. Seal the solution with tools/mystery-seal.mjs before shipping.
export default {
  id: "below-deck",
  title: "Below Deck",
  level: 3,
  setting: "The phinisi Bintang Lautan, anchored for the night in a bay near Komodo",
  intro: "The Bintang Lautan is a two-masted wooden phinisi that takes paying guests around the Komodo islands. Tonight she lay at anchor in a quiet bay, miles from any harbour. After dinner on the upper deck the guests drifted off: some to the bow, some to the sun deck on the wheelhouse roof, some below. At ten past ten the cook went down to the dive locker at the stern for ice and found the boat's owner, Pak Arif, dead at the foot of the locker ladder. No other boat is in sight, the radio says the park police arrive at dawn, and everyone aboard is a suspect.",
  victim: { id: "arif", name: "Pak Arif Setiadi", about: "60, owner of the Bintang Lautan and a would-be resort builder. Swam off the stern every night after dinner, in any weather." },
  times: ["20:00", "20:30", "21:00", "21:30", "22:00"],
  objects: [
    { id: "chain", name: "Anchor chain", about: "Heavy galvanised chain that runs from the windlass on the bow down to the anchor." },
    { id: "belt", name: "Dive weight belt", about: "A nylon belt threaded with lead blocks. Several hang in the dive locker at the stern." },
    { id: "knife", name: "Fish knife", about: "Bu Wati's long filleting knife from the galley." },
    { id: "flare", name: "Flare gun", about: "The emergency flare pistol, kept in a locked box in the wheelhouse." },
    { id: "tank", name: "Scuba tank", about: "Steel air tanks, kept in a rack on the foredeck." },
    { id: "oar", name: "Dinghy oar", about: "One of two long varnished wooden oars that belong in the dinghy tied at the stern." }
  ],
  cast: [
    {
      id: "daeng", name: "Daeng Rahman", role: "Captain", core: true,
      about: "55. Bugis captain. Has sailed the Bintang Lautan for twelve years.",
      brief: "You are Daeng Rahman, captain of the Bintang Lautan. You spend your nights in the wheelhouse, amidships, with the log and the radio. Its windows look forward; its side door looks onto the deck passage that leads aft to the stern stairs, the guest cabins and the galley.",
      secret: "For a year you have been selling a little of the boat's diesel on the side. Pak Arif had started counting every litre.",
      dodge: ["person:arif"],
      answers: {
        "time:20:00": "At dinner on the upper deck with the guests. Pak Arif made a toast to 'the new season' and nobody looked happy about it.",
        "time:20:30": "Dinner ended at about twenty to nine. Pak Arif went aft for his night swim, like every night. At a quarter to nine I switched off the fresh-water pump: the tank was nearly empty and we only refill in Labuan Bajo. I put a note on the switch.",
        "time:21:00": "In the wheelhouse doing the log and the radio check. At about ten to nine Pak Felix walked past my side door, aft toward the stern stairs; the guest cabins are down that way. Nobody on this boat had a drop of fresh water after a quarter to nine.",
        "time:21:30": "Still in the wheelhouse. At about twenty-five to ten I heard the aft hatch bang. I thought it was Pak Arif going down to rinse his gear after his swim. He always does.",
        "time:22:00": "In the wheelhouse until ten past ten, when Bu Wati screamed from the stern. Pak Arif was at the bottom of the dive locker ladder. I radioed the park police.",
        "person:arif": "Twelve years I've sailed his boat. Lately he counted every litre of diesel, and he looked at me while he did it.",
        "person:felix": "Pak Felix and Pak Arif had words on the foredeck this afternoon. I heard Pak Felix say, 'That was my money, Arif.'",
        "person:nadia": "Non Nadia and the dive boy think nobody notices. Everybody notices. Pak Arif noticed.",
        "person:kadek": "Kadek is a good diver. At dinner Pak Arif told him he'd be put ashore at Labuan Bajo.",
        "person:laras": "Bu Laras asked a lot of questions about the old wreck we dived today.",
        "person:wati": "Bu Wati has cooked on this boat longer than I've captained it.",
        "object:chain": "The anchor chain has been down since sunset. Nobody has touched the windlass.",
        "object:flare": "The flare gun is locked in its box in the wheelhouse. I have the only key, and the gun is still there."
      }
    },
    {
      id: "wati", name: "Bu Wati", role: "Cook", core: true,
      about: "50. The boat's cook. Her galley sits at the stern, over the dive locker.",
      brief: "You are Bu Wati, cook on the Bintang Lautan. Your galley is at the stern on the main deck. The dive locker is right underneath it: it opens at the back onto the dive platform at water level, and a ladder climbs from it up to a hatch in the deck just behind your galley wall. The ice freezer is down in the dive locker.",
      secret: "",
      dodge: [],
      answers: {
        "time:20:00": "Serving dinner on the upper deck: grilled snapper and sambal matah.",
        "time:20:30": "Back in the galley, washing up. At about a quarter to nine Pak Arif went past my door in his swim shorts with his mask and fins, heading for the stern. A few minutes later somebody else went past too. I only saw a shadow; my hands were in the sink.",
        "time:21:00": "Washing up. Just before nine the tap coughed and ran dry, so I used a bucket of seawater. Right about then I heard a big splash off the stern and a knock on the hull, like the dinghy bumping. A few minutes after nine something heavy scraped across the dive locker floor under my feet, then someone climbed the locker ladder and the aft hatch creaked.",
        "time:21:30": "Still in the galley, kneading dough for tomorrow's bread. Quiet back there. The hatch banged once or twice in the swell; it does that.",
        "time:22:00": "At about ten past ten I went down to the dive locker for ice. Pak Arif was lying at the foot of the ladder with a weight belt by his head. I screamed for the captain.",
        "person:arif": "He paid on time. That's all I'll say about Pak Arif.",
        "person:felix": "Pak Felix didn't touch his dinner. He watched Pak Arif the whole meal.",
        "person:nadia": "Non Nadia cried in my galley this afternoon. Her uncle told her she'd get nothing if she kept seeing Kadek.",
        "person:laras": "Bu Laras came to my galley this afternoon for a plastic bag. Wanted it to wrap something wet.",
        "person:daeng": "The captain never leaves his wheelhouse at night.",
        "object:knife": "My fish knife was on my board beside me the whole evening.",
        "object:belt": "The weight belts hang on hooks in the dive locker. One was on the floor by his head, with blood on a lead block."
      }
    },
    {
      id: "kadek", name: "Kadek", role: "Dive instructor", core: false,
      about: "28. Balinese dive instructor. Pak Arif fired him at dinner.",
      brief: "You are Kadek, the boat's dive instructor. You and Nadia, Pak Arif's niece, have been together for months. Pak Arif hated it, and tonight at dinner he told you you'd be put ashore at Labuan Bajo. Every evening at sunset you tie both oars into the dinghy at the stern.",
      secret: "From about ten to nine until twenty to ten you were lying on the bow netting with Nadia, under one sarong.",
      dodge: ["time:21:00", "time:21:30"],
      answers: {
        "time:20:00": "At dinner. Pak Arif told me in front of everyone that I'd be put ashore at Labuan Bajo.",
        "time:20:30": "Dinner ended about twenty to nine. I went forward, to the bow.",
        "time:21:00": "On the bow netting with Nadia, from about ten to nine. Just the two of us.",
        "time:21:30": "Still on the bow with Nadia until about twenty to ten. Then I went to fill the tanks for tomorrow on the foredeck.",
        "time:22:00": "Playing cards on the main deck with Nadia, Bu Laras and Pak Felix. At about five to ten I went aft for beer from the cool box by the stern stairs, and from there I saw a dinghy oar lying on the dive platform, wet. I'd tied both oars into the dinghy myself at sunset.",
        "person:arif": "He hated that I was with Nadia. He said a diver isn't good enough for his family.",
        "person:nadia": "Nadia is the reason I stay on this boat.",
        "person:felix": "Pak Felix snorkelled all afternoon. Strong swimmer, stronger than Pak Arif.",
        "person:laras": "Bu Laras came up from the wreck dive today with her jacket pocket bulging. I didn't ask.",
        "person:wati": "Bu Wati feeds me double portions.",
        "object:belt": "Those are my weight belts. Pak Arif never wore one for his night swims, just mask and fins.",
        "object:tank": "All the tanks were in the rack on the foredeck when I filled them at a quarter to ten. None missing.",
        "object:oar": "Both oars live in the dinghy. I tied them in myself at sunset."
      }
    },
    {
      id: "felix", name: "Pak Felix Hartanto", role: "Investor guest", core: true,
      about: "48. Businessman from Surabaya. Put money into Pak Arif's resort plan.",
      brief: "You are Felix Hartanto, a businessman and a guest on this trip. You put your savings into Pak Arif's resort project. You snorkelled all afternoon and you are a strong swimmer.",
      secret: "",
      dodge: [],
      answers: {
        "time:20:00": "At dinner. Arif made a toast to 'the new season'. I didn't drink.",
        "time:20:30": "Dinner ran until about twenty to nine. Arif went aft for his swim, as he does every night. He said we'd finish our talk later.",
        "time:21:30": "On the sun deck with Bu Laras from about twenty past nine. She knows every constellation.",
        "time:22:00": "Playing cards on the main deck with Laras, Nadia and Kadek, until the cook screamed.",
        "person:arif": "He sold the resort project I'd put my savings into and told me the money had gone into this boat. I was furious. I'm not ashamed to say it.",
        "person:laras": "Laras was on the sun deck when I came up. Good company.",
        "person:nadia": "Nadia inherits everything now, I suppose.",
        "person:kadek": "Arif fired Kadek at dinner, in front of everyone.",
        "person:daeng": "The captain lives in his wheelhouse.",
        "object:belt": "Kadek's weight belts hang in the dive locker.",
        "object:tank": "The tanks are in the rack on the foredeck."
      }
    },
    {
      id: "laras", name: "Dr. Laras Pratiwi", role: "Historian guest", core: true,
      about: "45. Maritime historian from Yogyakarta, here to dive the old trading wrecks.",
      brief: "You are Dr. Laras Pratiwi, a maritime historian. You spent the evening on the sun deck on the wheelhouse roof with your star chart. From up there you can see the whole bow, but the mast and the bundled sail block your view of the stern.",
      secret: "On today's wreck dive you took an old porcelain bowl from the wreck. That's a crime in the national park. Pak Arif caught you with it this afternoon and said he'd report you to the rangers in the morning.",
      dodge: ["person:arif"],
      answers: {
        "time:20:00": "At dinner. I asked Pak Arif about the wreck we dived today, and he changed the subject.",
        "time:20:30": "After dinner, at about a quarter to nine, I climbed up to the sun deck on the wheelhouse roof with my star chart.",
        "time:21:00": "On the sun deck, alone. From up there you see the whole bow but not the stern; the mast and the sail bundle are in the way. Two people were lying on the bow netting under one sarong. I minded my own business.",
        "time:21:30": "Still on the sun deck. At about twenty past nine Pak Felix came up the ladder with his hair wet and a towel round his neck. He said he'd had a shower and wanted to see the stars. He stayed until we went down for cards. His hands were shaking; he said he was cold.",
        "time:22:00": "Playing cards on the main deck with Pak Felix, Nadia and Kadek, until Bu Wati screamed at ten past ten.",
        "person:arif": "This afternoon Pak Arif caught me with something I'd brought up from the wreck. He said he'd report me to the rangers in the morning.",
        "person:felix": "Pak Felix told me he'd put all his savings into Pak Arif's resort.",
        "person:nadia": "Nadia is braver than her uncle ever gave her credit for.",
        "person:kadek": "Kadek looked after me on the wreck dive. A kind boy.",
        "person:daeng": "The light in the wheelhouse was on below me all evening.",
        "person:wati": "Bu Wati gave me a plastic bag this afternoon and didn't ask why. I owe her.",
        "object:oar": "There's a little dinghy tied at the stern with two long oars of varnished teak. Lovely and old-fashioned."
      }
    },
    {
      id: "nadia", name: "Nadia", role: "Owner's niece", core: false,
      about: "24. Pak Arif's niece. He raised her after her parents died.",
      brief: "You are Nadia, Pak Arif's niece. He raised you after your parents died and he means to leave you the boat. But you are in love with Kadek, the dive instructor, and your uncle forbade it.",
      secret: "From about ten to nine until twenty to ten you were on the bow netting with Kadek. Your uncle had threatened to cut you out of his will if you saw him again.",
      dodge: ["time:21:00", "time:21:30"],
      answers: {
        "time:20:00": "At dinner. Om Arif was in a foul mood. He fired Kadek and told me I'd 'learn what disobedience costs'.",
        "time:20:30": "Om Arif went aft for his swim at about a quarter to nine. He always swims after dinner, rain or shine. I went forward.",
        "time:21:00": "On the bow netting with Kadek, from ten to nine. I'm not ashamed of it.",
        "time:21:30": "With Kadek on the bow until about twenty to ten. Then I went to change for cards.",
        "time:22:00": "Playing cards on the main deck. Pak Felix kept losing, and he kept looking aft.",
        "person:arif": "My uncle raised me after my parents died. I loved him. This week I also hated him.",
        "person:felix": "At dinner Om Arif said to Pak Felix, 'We'll finish our talk tonight.' Pak Felix said, 'Yes, we will.'",
        "person:kadek": "Kadek would never hurt anyone. He can't even clean a fish.",
        "person:laras": "Bu Laras showed me her star chart before dinner. She said she'd be on the sun deck all evening.",
        "person:daeng": "Captain Daeng has sailed with Om since before I was born.",
        "object:belt": "Om Arif never used weights. He swam with just his mask and fins."
      }
    }
  ],
  clues: [
    { id: "locker", title: "The dive locker", text: "Pak Arif lies on his back at the foot of the ladder from the aft hatch, in swim shorts, still damp. A dive weight belt lies by his head, with blood on one lead block." },
    { id: "hatch", title: "The aft hatch", text: "The hook that should hold the aft hatch shut is hanging loose. Every time the boat rolls, the hatch lifts and bangs on its frame." },
    { id: "pump", title: "The wheelhouse switches", text: "The fresh-water pump switch is off and taped down, with the captain's note: 'OFF 20:45. Tank low. No showers till Labuan Bajo.'" },
    { id: "cabin", title: "Pak Felix's cabin", text: "The shower floor and the soap are bone dry. A towel on the hook is damp and stiff with salt." },
    { id: "dinghy", title: "The dinghy", text: "The dinghy tied at the stern has only one oar in it. The other lies on the dive platform, wet, with a fresh scrape in its varnish." },
    { id: "mask", title: "The dive platform", text: "Pak Arif's mask and fins lie on the dive platform. The mask strap is snapped." },
    { id: "bowl", title: "Bu Laras's cabin", text: "Wrapped in a plastic bag under her bunk: an old blue-and-white porcelain bowl crusted with coral. Taking anything from a wreck in the park is a crime." },
    { id: "letter", title: "Pak Arif's desk", text: "A letter to his lawyer, unsent: 'If Nadia stays with the diver, she gets nothing. Draw up the papers.'" },
    { id: "phone", title: "Pak Arif's phone", text: "A message sent to Felix at 15:10 today: 'The resort is sold. Your money is in the boat now. Sue me.'" },
    { id: "fuel", title: "The fuel log", text: "Diesel bought and diesel burned don't match by about four hundred litres a month. Pak Arif circled it in red." },
    { id: "bow", title: "The bow netting", text: "Two cushions, one sarong and two empty coffee cups." },
    { id: "galley", title: "The galley sink", text: "A bucket of seawater stands by the sink. The tap gives nothing but a cough of air." }
  ],
  coroner: [
    "Time of death: between half past eight and ten o'clock.",
    "A wound on the back of the head, but it bled very little.",
    "The head wound was made after he died. He drowned: there is seawater in his lungs.",
    "A long, straight bruise across both shoulders: something long and rigid pinned him under the water.",
    "Fine splinters of varnished wood in the bruise. His dinner was barely digested: he died within half an hour of leaving the table."
  ],
  solution: "sealed:eyJraWxsZXIiOiJmZWxpeCIsIndlYXBvbiI6Im9hciIsImtpbGxlckJyaWVmIjoiWW91IGtpbGxlZCBBcmlmLiBIZSBzb2xkIHRoZSByZXNvcnQgeW91J2Qgc3VuayB5b3VyIHNhdmluZ3MgaW50byBhbmQgbGF1Z2hlZCBhdCB5b3UgYWJvdXQgaXQuIEF0IGFib3V0IHRlbiB0byBuaW5lIHlvdSBmb2xsb3dlZCBoaW0gYWZ0IGZvciAndGhlIHRhbGsnIGhlIHByb21pc2VkLiBIZSB3YXMgaW4gdGhlIHdhdGVyIGJ5IHRoZSBkaXZlIHBsYXRmb3JtOyB3aGVuIGhlIHRvbGQgeW91IHRvIHN1ZSBoaW0sIHlvdSBncmFiYmVkIGFuIG9hciBvdXQgb2YgdGhlIGRpbmdoeSwgaGl0IGhpbSBhY3Jvc3MgdGhlIHNob3VsZGVycyBhbmQgaGVsZCBoaW0gdW5kZXIgd2l0aCBpdCB1bnRpbCBoZSBzdG9wcGVkIG1vdmluZy4gWW91IGRyb3BwZWQgdGhlIG9hciBvbiB0aGUgcGxhdGZvcm0sIHNsaWQgaW50byB0aGUgd2F0ZXIgdG8gaGF1bCBoaW0gb3V0LCBkcmFnZ2VkIGhpbSBpbnRvIHRoZSBkaXZlIGxvY2tlciwgbGFpZCBoaW0gYXQgdGhlIGZvb3Qgb2YgdGhlIGxhZGRlciBhbmQgaGl0IGhpcyBoZWFkIHdpdGggYSB3ZWlnaHQgYmVsdCBzbyBpdCB3b3VsZCBsb29rIGxpa2UgaGUgZmVsbCBvciB3YXMgYXR0YWNrZWQgZG93biB0aGVyZS4gWW91IGNsaW1iZWQgb3V0IGJ5IHRoZSBhZnQgaGF0Y2gsIHdoaWNoIHlvdSBsZWZ0IHVuaG9va2VkLCB3ZW50IHRvIHlvdXIgY2FiaW4sIGZvdW5kIHRoZSBzaG93ZXIgZGVhZCwgdG93ZWxsZWQgdGhlIHNhbHQgb2ZmIGFuZCB3ZW50IHVwIHRvIHRoZSBzdW4gZGVjayBhdCBhYm91dCB0d2VudHkgcGFzdCBuaW5lIHdpdGggd2V0IGhhaXIuIFlvdXIgc3Rvcnk6IHlvdSBoYWQgYSBsb25nIHNob3dlciBpbiB5b3VyIGNhYmluIGFuZCB0aGVuIHdlbnQgc3RhcmdhemluZy4iLCJob3ciOiJQYWsgRmVsaXggZHJvd25lZCBBcmlmIHdpdGggYSBkaW5naHkgb2FyLiBBcmlmIGhhZCBzb2xkIHRoZSByZXNvcnQgRmVsaXggaGFkIGludmVzdGVkIGluLiBBdCBhYm91dCAyMDo1MCBGZWxpeCBmb2xsb3dlZCBoaW0gYWZ0LCBzdHJ1Y2sgaGltIGFjcm9zcyB0aGUgc2hvdWxkZXJzIHdpdGggYW4gb2FyIGZyb20gdGhlIGRpbmdoeSBhbmQgaGVsZCBoaW0gdW5kZXIgdGhlIHdhdGVyIG9mZiB0aGUgZGl2ZSBwbGF0Zm9ybSB1bnRpbCBoZSBkcm93bmVkLCBhdCBhcm91bmQgbmluZS4gSGUgZHJhZ2dlZCB0aGUgYm9keSBpbnRvIHRoZSBkaXZlIGxvY2tlciwgbGFpZCBpdCB1bmRlciB0aGUgbGFkZGVyIGFuZCBzdHJ1Y2sgdGhlIGhlYWQgd2l0aCBhIHdlaWdodCBiZWx0IHRvIGZha2UgYSBmYWxsIG9yIGFuIGF0dGFjaywgdGhlbiBjbGltYmVkIG91dCB0aHJvdWdoIHRoZSBhZnQgaGF0Y2ggYW5kIGxlZnQgaXQgdW5ob29rZWQuIEl0IGJhbmdlZCBpbiB0aGUgc3dlbGwgYXQgMjE6MzUsIHdoaWNoIG1hZGUgcGVvcGxlIHRoaW5rIEFyaWYgd2VudCBiZWxvdyB0aGVuLCB3aGlsZSBGZWxpeCBzYXQgb24gdGhlIHN1biBkZWNrIHdpdGggQnUgTGFyYXMuIEhlIGNsYWltZWQgaGlzIHdldCBoYWlyIGNhbWUgZnJvbSBhIHNob3dlciwgYnV0IHRoZSBmcmVzaC13YXRlciBwdW1wIGhhZCBiZWVuIG9mZiBzaW5jZSAyMDo0NS4iLCJnaXZlYXdheXMiOlsiRmVsaXggc2F5cyBoZSB0b29rIGEgbG9uZyBzaG93ZXIgYXQgYWJvdXQgbmluZS4gVGhlIGNhcHRhaW4gc3dpdGNoZWQgb2ZmIHRoZSBmcmVzaC13YXRlciBwdW1wIGF0IDIwOjQ1OyBCdSBXYXRpJ3MgdGFwIHJhbiBkcnkganVzdCBiZWZvcmUgbmluZS4iLCJUaGUgY2FwdGFpbiBzYXcgRmVsaXggZ28gYWZ0IGF0IGFib3V0IHRlbiB0byBuaW5lOyBCdSBXYXRpIHNhdyBhIHNlY29uZCBwZXJzb24gcGFzcyBoZXIgZ2FsbGV5IGFmdGVyIEFyaWYsIHRoZW4gaGVhcmQgYSBzcGxhc2gsIHRoZSBkaW5naHkga25vY2ssIGFuZCBzb21ldGhpbmcgZHJhZ2dlZCB0aHJvdWdoIHRoZSBkaXZlIGxvY2tlci4iLCJUaGUgY29yb25lcjogQXJpZiBkcm93bmVkIHdpdGhpbiBoYWxmIGFuIGhvdXIgb2YgbGVhdmluZyBkaW5uZXIsIHBpbm5lZCB1bmRlciBieSBzb21ldGhpbmcgbG9uZywgcmlnaWQgYW5kIHZhcm5pc2hlZCB3b29kLiBUaGUgaGVhZCB3b3VuZCBhbmQgd2VpZ2h0IGJlbHQgY2FtZSBhZnRlciBkZWF0aC4iLCJLYWRlayB0aWVkIGJvdGggb2FycyBpbiB0aGUgZGluZ2h5IGF0IHN1bnNldDsgb25lIHdhcyBseWluZyB3ZXQgb24gdGhlIGRpdmUgcGxhdGZvcm0uIiwiVGhlIDIxOjM1IGJhbmcgd2FzIHRoZSB1bmhvb2tlZCBoYXRjaCBpbiB0aGUgc3dlbGwsIG5vdCBBcmlmIGdvaW5nIGJlbG93LiJdLCJjb3ZlciI6eyJ0aW1lOjIxOjAwIjoiQXQgYWJvdXQgdGVuIHRvIG5pbmUgSSB3ZW50IGRvd24gdG8gbXkgY2FiaW4gYW5kIHRvb2sgYSBsb25nIHNob3dlciB0byBnZXQgdGhlIHNhbHQgb2ZmOyBJJ2Qgc25vcmtlbGxlZCBhbGwgYWZ0ZXJub29uLiBUaGVuIEkgd2VudCB1cCB0byB0aGUgc3VuIGRlY2sgdG8gc2VlIHRoZSBzdGFycy4ifSwibGllcyI6eyJwZXJzb246YXJpZiI6IkFyaWYgYW5kIEkgd2VyZSBwYXJ0bmVycy4gV2UgZGlzYWdyZWVkIGFib3V0IGRhdGVzLCBub3RoaW5nIG1vcmUuIiwib2JqZWN0Om9hciI6IkkndmUgbmV2ZXIgdG91Y2hlZCB0aGUgZGluZ2h5LiBUaGUgY3JldyBoYW5kbGUgaXQuIn19"
};
