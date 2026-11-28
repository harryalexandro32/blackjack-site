// Case 8. Format notes live in ./README.md.
export default {
  id: "dead-air",
  title: "Dead Air",
  level: 4,
  setting: "Gema Malam 97.4 FM, a small night-radio station in Semarang, in the small hours of a Friday",
  intro: "Every night from midnight to three, Bung Bayu hosts 'Teman Begadang' on Gema Malam FM: songs, phone-ins and his famous line at two minutes to two. Tonight half of Semarang heard that line as usual. At half past two the music stopped and the station went silent. Dead air. The intern ran upstairs and found Bayu slumped across the desk in Studio A, his headphones still on. The front gate was locked behind the last arrival, and everyone who was in or around the building is still here.",
  victim: { id: "bayu", name: "Bung Bayu", about: "41. Bayu Pratama, the station's star host for fifteen years. Loved on air, feared off it." },
  times: ["01:00", "01:30", "02:00", "02:30", "03:00"],
  objects: [
    { id: "mic", name: "Mic stand", about: "A heavy cast-iron studio mic stand with a round black base." },
    { id: "record", name: "Framed gold record", about: "Bayu's gilded 2015 gold record in a heavy frame with brass corners, hanging by the desk." },
    { id: "mug", name: "Coffee mug", about: "A thick ceramic 'Teman Begadang' mug. Bayu drank his coffee black." },
    { id: "cord", name: "Headphone cord", about: "The long coiled cord of Bayu's studio headphones." },
    { id: "trophy", name: "Award trophy", about: "Bayu's 'Best Night Show' award: a gold-painted metal star on a marble base." },
    { id: "door", name: "Studio door", about: "The heavy soundproof door of Studio A, with a red ON AIR light above it." }
  ],
  cast: [
    {
      id: "lina", name: "Lina", role: "Producer",
      about: "34. Produces 'Teman Begadang'. Bayu called her 'the help'.",
      brief: "You are Lina, Bayu's producer for six years. He was brilliant on air and cruel off it, and you have had enough. After one o'clock Bayu runs the desk himself, so you usually go downstairs to cut the morning news.",
      secret: "From about ten past one to ten to two you sat in your car in the yard on a video call: a job interview with a Jakarta network. Nobody at the station knows you're leaving.",
      dodge: ["time:01:30"],
      answers: {
        "time:01:00": "In the control room next to Studio A until about ten past one. Bayu drives the desk himself after one, so I left him to it and went downstairs.",
        "time:01:30": "From ten past one to ten to two I sat in my car in the yard on a video call. A job interview with a Jakarta network; my eyes were on the screen the whole time. At about a quarter to two the fire door banged and I looked up: a tall man in a dark jacket was walking away from it, out of the yard gate into the alley. I thought it was Teddy.",
        "time:02:00": "From about ten to two I was in the news booth on the ground floor, cutting the five o'clock bulletin with headphones on. I didn't hear a thing until the dead air alarm.",
        "time:02:30": "The alarm went off at half past two and I ran up behind Fajar. Bayu was across the desk, coffee everywhere. I looked at the playout screen: the playlist had simply run out.",
        "time:03:00": "With the police in the lobby. Pak Gunawan kept saying, 'But we heard him at two.'",
        "person:bayu": "He was brilliant on air and a pig off it. Six years he called me 'the help'.",
        "person:gunawan": "The owner has been meeting men in suits from Jakarta for a month. He's selling the station; everybody knows except the listeners. He still drives that old silver sedan he won't part with.",
        "person:teddy": "At about a quarter to two I heard the fire door bang and saw Teddy, I thought, walking away from it and off down the alley. Tall, dark jacket.",
        "person:fajar": "Fajar's a good kid. He answers the phones and makes Bayu's coffee.",
        "person:darto": "The taxi driver who called in last week. Bayu played a laughing sound effect over him. I told Bayu it was cruel.",
        "person:slamet": "Pak Slamet has been on that gate longer than I've been alive.",
        "object:mug": "Fajar makes Bayu's coffee at a quarter past one every night and takes it up at twenty-five past.",
        "object:trophy": "His Best Night Show award. He made us dust it."
      }
    },
    {
      id: "fajar", name: "Fajar", role: "Intern", core: true,
      about: "20. The station intern. Phones, coffee, and the station's social media.",
      brief: "You are Fajar, the intern. You answer the phone-in lines, make Bayu's coffee and cut clips of the show for the station's social media. You know Bayu's show better than anyone.",
      secret: "You have been posting the station's clips on your own account too, and the ad money goes to you.",
      dodge: [],
      answers: {
        "time:01:00": "In the control room answering the phone lines. Lina left at about ten past one.",
        "time:01:30": "At a quarter past one I made Bayu's coffee in the kitchen downstairs, fresh and very hot, and took it up at about twenty-five past. He was live on the mic, gave me a shout-out on air, and waved me out. I went down and sat in the lobby with my laptop from about half past.",
        "time:02:00": "In the lobby cutting clips with my earphones in. Pak Gunawan arrived at about ten to two; first time I've ever seen the owner here at night. He sat right under the lobby speaker and turned it up. Just before two he said 'Listen, he's still got it', and I took my earphones out in time to catch the end of Bayu's two-minutes-to-two line.",
        "time:02:30": "At half past two the music stopped. Ten seconds, twenty, then the silence alarm. I ran upstairs. Bayu was face down across the desk, the coffee spilled everywhere.",
        "time:03:00": "Sitting in the lobby, shaking, while the police went up.",
        "person:bayu": "Every night at two minutes to two he says the same thing: 'Two minutes to two, still awake, still friends,' and then a word about the weather. I clip it for our socials. Last Thursday's, in the big storm, got half a million views. Every show is saved on the archive server.",
        "person:gunawan": "He's never cared about the show. Tonight he wanted everyone in the lobby to listen to it.",
        "person:darto": "When I sat down in the lobby at half past one, Pak Darto's chair was empty. He came back down the front stairs a few minutes later, pale, and sat without a word.",
        "person:lina": "Lina went out at ten past one with her phone and laptop. She's been taking a lot of calls lately.",
        "person:slamet": "Pak Slamet gave me half his fried rice.",
        "person:teddy": "Teddy lives in the transmitter shed out the back. He props the fire door open with a brick.",
        "object:mug": "My mug. I make his coffee at a quarter past one every night, black and very hot, and bring it up at twenty-five past. He always drank it straight away.",
        "object:cord": "His headphones were still on his head when I found him."
      }
    },
    {
      id: "gunawan", name: "Pak Gunawan", role: "Station owner", core: true,
      about: "62. Owns Gema Malam FM. A night DJ himself in the nineties.",
      brief: "You are Gunawan, owner of Gema Malam FM. You built the station from nothing, and you gave Bayu his first show fifteen years ago.",
      secret: "",
      dodge: [],
      answers: {
        "time:01:00": "Driving down from Ungaran with Bayu's show on the car radio. He was on good form tonight.",
        "time:02:00": "In the lobby with Pak Slamet and the intern. At two minutes to two Bayu came on the speaker with his famous line. I said, 'Listen. He's still got it.'",
        "time:02:30": "Still in the lobby. At half past two the music just stopped. Silence, then the alarm, and the intern ran upstairs and screamed.",
        "time:03:00": "At the studio door with the others, waiting for the police. I couldn't go in.",
        "person:bayu": "I gave him his first show fifteen years ago. Lately a Jakarta network had been whispering in his ear. Stars always think they can do it alone.",
        "person:lina": "Lina is a good producer. She leaves Bayu alone after one; he insisted on it.",
        "person:fajar": "The intern makes the coffee and cuts the clips. Clever boy.",
        "person:slamet": "Slamet has guarded this building for twenty years.",
        "person:teddy": "Teddy props the back door open so he can smoke. I've told him a hundred times.",
        "person:darto": "The taxi driver? He was sitting in the lobby looking like murder when I came in.",
        "object:trophy": "Bayu's Best Night Show award. I handed it to him on stage myself. He kept it on the shelf behind the desk.",
        "object:record": "That gold record is from 2015, our best year."
      }
    },
    {
      id: "slamet", name: "Pak Slamet", role: "Night guard", core: true,
      about: "58. Night guard at the front gate and lobby desk for twenty years.",
      brief: "You are Slamet, the night guard. You sit at the lobby desk by the front gate, you log everyone in, and you know every face at this station.",
      secret: "",
      dodge: [],
      answers: {
        "time:01:00": "At the lobby desk. Pak Darto, the taxi driver, had been waiting since a quarter to one; I wouldn't let him upstairs. At ten past one Bu Lina went out the back toward the yard.",
        "time:01:30": "At about twenty-five past one I went to the toilet for five minutes. When I came back Pak Darto's chair was empty. He came down the front stairs a few minutes later and said he'd been looking for the toilet. Fajar was on the sofa with his laptop by then. Neither of them left the lobby again.",
        "time:02:00": "At ten to two Pak Gunawan rang at the front gate. On foot, in a dark jacket, coming from the left, the side where the back alley comes out. I logged him in. At two minutes to two Bayu came on the lobby speaker: 'Two minutes to two, still awake, still friends. Hear that rain hammering on the window?'",
        "time:02:30": "Dead air at half past two, then the alarm. Fajar ran up and screamed. I called the police.",
        "time:03:00": "The police came at about twenty to three, just as the first rain of the night started. It had been dry as a bone until then.",
        "person:bayu": "He'd walk past my desk every night without a word for fifteen years.",
        "person:gunawan": "The boss never comes at night. He said he'd left his car on the main road because our gate is too narrow. I've opened that gate for his silver sedan a hundred times.",
        "person:darto": "He called in to the show last week and Bayu mocked him on air. Tonight he sat in my lobby clutching an envelope.",
        "person:lina": "Bu Lina went out the back at ten past one and I didn't see her again until the alarm.",
        "person:teddy": "Teddy never uses the front door. He comes and goes by the yard.",
        "person:fajar": "The boy sat on that sofa from half past one until the alarm."
      }
    },
    {
      id: "darto", name: "Pak Darto", role: "Caller who came in person",
      about: "63. Night taxi driver and a regular caller to the show.",
      brief: "You are Darto, a taxi driver and a regular caller to 'Teman Begadang'. Last Thursday you rang in about your late wife, and Bayu played a laughing sound effect over you. Tonight you came to the station to make him apologise to your face.",
      secret: "When the guard went to the toilet at about 01:25, you sneaked up the front stairs to the studio door, lost your nerve, pushed a letter under it and came back down.",
      dodge: ["time:01:30"],
      answers: {
        "time:01:00": "Waiting in the lobby since a quarter to one. The guard wouldn't let me up.",
        "time:01:30": "When the guard went to the toilet I went up the front stairs to the studio. Through the door I heard Bayu shouting at a man. I lost my nerve, pushed my letter under the door and came back down.",
        "time:02:00": "In the lobby. At two minutes to two Bayu came on the speaker with his famous line, and I thought, so he's fine, he just won't see me. I'd walked over from the taxi rank: a clear night, stars out.",
        "time:02:30": "In the lobby when the music stopped. The boy ran up and screamed.",
        "time:03:00": "In the lobby with a policeman watching me. I know how it looks.",
        "person:bayu": "Last Thursday I called his show about my late wife. He played a laughing sound effect over me, and half of Semarang heard it. It was pouring that night; I sat in my taxi in the rain listening to him laugh.",
        "person:gunawan": "Never met him before tonight. He sat down right under the speaker just before two.",
        "person:fajar": "The boy was kind to me. He brought me tea.",
        "person:slamet": "The guard did his job. I'm sorry I went behind his back.",
        "object:door": "The studio door was shut and the red light was off. Through it I heard Bayu shouting: 'Do what you like with the place. I'm not signing, and I'm taking the show with me.' The other voice was a man's, low; I couldn't make out words. Then a heavy thump, and just the music. I thought he'd thrown something.",
        "object:record": "Records? I have a cassette player in my taxi. Computers, no. My grandson sends my messages for me."
      }
    },
    {
      id: "teddy", name: "Teddy", role: "Transmitter engineer", core: true,
      about: "39. Keeps the station on air. Lives half his life in the transmitter shed in the back yard.",
      brief: "You are Teddy, the station's engineer. You look after the transmitter, the mixing desk and the playout computer that plays everything that goes on air. You work from the shed in the back yard and prop the fire door open with a brick so you don't need the code.",
      secret: "From about ten to two until twenty past two you walked down the alley to a warung for a bottle of arak and drank it in the shed. Drinking on shift would get you sacked.",
      dodge: ["time:02:00"],
      answers: {
        "time:01:00": "In the transmitter shed in the back yard. I propped the fire door open with a brick as usual. At about a quarter past one a silver sedan pulled into the back alley with its lights off. I was up the mast ladder; when I came down, it was dark and empty.",
        "time:01:30": "In the shed fixing the stereo encoder. At about a quarter to two I heard the fire door bang shut. I looked out: nobody there, and the brick was kicked aside. I propped it open again.",
        "time:02:00": "From about ten to two I walked down the alley, the far end, away from the street, to a warung for a bottle of arak, and drank it in the shed. The silver car was still sitting in the alley.",
        "time:02:30": "Back in the shed by twenty past two. At half past the silence alarm went off on my panel too, and I ran in.",
        "time:03:00": "Upstairs with the police, showing them the desk.",
        "person:bayu": "Bayu had an offer from Jakarta. He told me he'd take 'Teman Begadang' with him, name and all.",
        "person:gunawan": "The boss was a night DJ in the nineties; he can still run that desk blindfold. Studio B upstairs is his old room. He keeps his own login there for the playout and the archive.",
        "person:lina": "Lina's on the phone to Jakarta a lot lately. I'm not the only one who's noticed.",
        "person:fajar": "Fajar is always asking me how the archive works. He's quick.",
        "person:darto": "Never saw him. I don't go in the lobby.",
        "person:slamet": "Slamet hates that I use the back door.",
        "object:record": "The turntable's just for show. Everything goes out through the playout computer: songs, adverts, even old shows off the archive server. You can load it from the studio desk or from Studio B down the corridor.",
        "object:door": "The studio door is soundproof, unless somebody's shouting.",
        "object:mic": "That mic stand weighs a ton. It hasn't moved from its spot in ten years."
      }
    }
  ],
  clues: [
    { id: "desklog", title: "The mixing desk log", text: "The desk records every time a microphone is switched on. Mic 1, Bayu's, was switched on nine times tonight. The last time: on at 01:24, off at 01:28." },
    { id: "archive", title: "The archive server", text: "Access log: at 01:41 one file was read from last Thursday's folder. Workstation: STUDIO-B." },
    { id: "playlist", title: "The playout screen", text: "Tonight's printed running order has Bayu talking between songs every ten minutes or so. On the screen, everything after 01:28 is one long run of songs, with one short item at 01:58 labelled only 'TB-0158'. The list ends at 02:30 with nothing after it." },
    { id: "sms", title: "The listener text screen", text: "Forty-one listener texts arrived between 01:30 and 02:30. None was read on air. 01:52: 'Bung, why so quiet tonight? You always read our messages!'" },
    { id: "letter", title: "The letter under the door", text: "An envelope just inside the studio door: 'You laughed at my wife in front of the whole city. I came to hear you say sorry. I am waiting downstairs. Darto, the night taxi.'" },
    { id: "studiob", title: "Studio B", text: "The owner's old production room. On the desk: a sale agreement handing Gema Malam FM to a Jakarta network, signed by Gunawan, 'subject to Teman Begadang continuing with its host under the attached five-year contract'. Under the ink of Bayu's signature on that contract, a faint pencil line, as if it had been traced." },
    { id: "trophy", title: "The award trophy", text: "Back on the shelf behind the desk, wiped so clean it shines. One point of the gold star is chipped." },
    { id: "firedoor", title: "The fire door", text: "The back fire door opens from the inside without a code. A brick lies beside it, with a fresh scrape across the floor where it was kicked." },
    { id: "alley", title: "The back alley", text: "A silver sedan is parked in the alley behind the yard, lights off, a Gema Malam parking pass on the dashboard. At three o'clock its bonnet is stone cold." },
    { id: "linaphone", title: "Lina's phone", text: "A video call from 01:11 to 01:49 with 'HR, Suara Ibukota Network, Jakarta'." },
    { id: "raingauge", title: "The rain gauge", text: "The gauge on the transmitter shed roof logged the first rain of the night at 02:38. Nothing before that." },
    { id: "micstand", title: "The mic stand", text: "Standing where it always stands, its heavy black base dusty and untouched." }
  ],
  coroner: [
    "Time of death: between one o'clock and half past two.",
    "One heavy blow to the left temple, struck from in front while he sat at the desk. He was not strangled.",
    "As he fell he knocked over his coffee, and it was still hot enough to scald the back of his hand. In that air-conditioned studio a fresh mug goes cold within about fifteen minutes.",
    "The playout keyboard was lying on top of the spilled coffee, not under it, and there is coffee on its Enter key: somebody used it after he fell.",
    "Flecks of gold paint in the wound.",
    "One edge of the wound comes to a sharp point, like the tip of a star."
  ],
  solution: "sealed:eyJraWxsZXIiOiJndW5hd2FuIiwid2VhcG9uIjoidHJvcGh5Iiwia2lsbGVyQnJpZWYiOiJZb3Uga2lsbGVkIEJheXUuIFlvdSBoYXZlIHNvbGQgdGhlIHN0YXRpb24gdG8gYSBKYWthcnRhIG5ldHdvcmsgb24gY29uZGl0aW9uIHRoYXQgQmF5dSBzdGF5cywgYW5kIHlvdSB0cmFjZWQgaGlzIHNpZ25hdHVyZSBvbiBhIGZpdmUteWVhciBjb250cmFjdC4gVG9uaWdodCB5b3UgY2FtZSB0byBtYWtlIGhpbSBzaWduIGZvciByZWFsLiBZb3UgcGFya2VkIGluIHRoZSBiYWNrIGFsbGV5IGF0IDAxOjE1LCBjYW1lIGluIHRocm91Z2ggdGhlIGZpcmUgZG9vciBUZWRkeSBwcm9wcyBvcGVuLCBhbmQgd2FpdGVkIGluIHlvdXIgb2xkIHJvb20sIFN0dWRpbyBCLiBBdCBhYm91dCAwMTozMCwgZHVyaW5nIGEgc29uZywgeW91IHdlbnQgaW50byBTdHVkaW8gQS4gSGUgcmVmdXNlZCAoJ0RvIHdoYXQgeW91IGxpa2Ugd2l0aCB0aGUgcGxhY2UsIEknbSBub3Qgc2lnbmluZycpLCBhbmQgeW91IGhpdCBoaW0gd2l0aCBoaXMgb3duIHN0YXIgdHJvcGh5LiBIaXMgY29mZmVlLCBicm91Z2h0IHVwIGF0IDAxOjI1LCBzcGlsbGVkIHN0aWxsIGhvdC4gWW91IHdpcGVkIHRoZSB0cm9waHksIHVzZWQgdGhlIHBsYXlvdXQga2V5Ym9hcmQgdG8gZmlsbCB0aGUgbGlzdCB3aXRoIHNvbmdzLCBhbmQgZnJvbSBTdHVkaW8gQiBwdWxsZWQgbGFzdCBUaHVyc2RheSdzIHR3by1taW51dGVzLXRvLXR3byBsaW5rIGZyb20gdGhlIGFyY2hpdmUgKHRoZSBzdG9ybXkgbmlnaHQpIGFuZCBzbG90dGVkIGl0IGluIGF0IDAxOjU4LCB3aXRoIHRoZSBsaXN0IHJ1bm5pbmcgb3V0IGF0IDAyOjMwLiBBdCAwMTo0NSB5b3UgbGVmdCBieSB0aGUgZmlyZSBkb29yLCB3YWxrZWQgcm91bmQgdGhlIGJsb2NrIGFuZCByYW5nIHRoZSBmcm9udCBnYXRlIGF0IDAxOjUwLCB0aGVuIHNhdCB1bmRlciB0aGUgbG9iYnkgc3BlYWtlciBzbyBldmVyeW9uZSB3b3VsZCBoZWFyIEJheXUgJ2FsaXZlJyBhdCAwMTo1OCB3aXRoIHlvdSBzaXR0aW5nIHJpZ2h0IHRoZXJlLiBZb3VyIHN0b3J5OiB5b3UgZHJvdmUgZG93biBmcm9tIFVuZ2FyYW4sIHBhcmtlZCBvbiB0aGUgbWFpbiByb2FkIGFuZCB3YWxrZWQgaW4gYXQgdGVuIHRvIHR3by4iLCJob3ciOiJQYWsgR3VuYXdhbiBraWxsZWQgQmF5dSB3aXRoIHRoZSBhd2FyZCB0cm9waHkgYXQgYWJvdXQgMDE6MzAgYW5kIGZha2VkIHRoZSAwMTo1OCBsaW5rLiBIZSBoYWQgc29sZCB0aGUgc3RhdGlvbiBvbiBjb25kaXRpb24gQmF5dSBzdGF5ZWQsIGFuZCBoYWQgdHJhY2VkIEJheXUncyBzaWduYXR1cmUuIEhlIHBhcmtlZCBpbiB0aGUgYmFjayBhbGxleSBhdCAwMToxNSwgY2FtZSBpbiBieSB0aGUgcHJvcHBlZCBmaXJlIGRvb3IsIGFuZCBjb25mcm9udGVkIEJheXUgZHVyaW5nIGEgc29uZyAoRGFydG8gaGVhcmQgJ0knbSBub3Qgc2lnbmluZycgYW5kIGEgdGh1bXApLiBCYXl1J3MgY29mZmVlLCBicm91Z2h0IGZyZXNoIGF0IDAxOjI1LCB3YXMgc3RpbGwgaG90IHdoZW4gaXQgc3BpbGxlZCwgc28gaGUgZGllZCBiZWZvcmUgYWJvdXQgMDE6NDAuIEd1bmF3YW4gdGhlbiBwcm9ncmFtbWVkIHRoZSBwbGF5b3V0IChrZXlib2FyZCBvbiB0b3Agb2YgdGhlIGNvZmZlZSkgYW5kLCBmcm9tIFN0dWRpbyBCLCBzbG90dGVkIGluIGxhc3QgVGh1cnNkYXkncyBhcmNoaXZlZCB0d28tbWludXRlcy10by10d28gbGluaywgcmVjb3JkZWQgaW4gYSBzdG9ybTogdGhhdCdzIHdoeSAnQmF5dScgdGFsa2VkIGFib3V0IHJhaW4gaGFtbWVyaW5nIG9uIHRoZSB3aW5kb3cgb24gYSBkcnkgbmlnaHQuIEhlIGxlZnQgYnkgdGhlIGZpcmUgZG9vciBhdCAwMTo0NSAoTGluYSBzYXcgYSB0YWxsIG1hbiBpbiBhIGRhcmsgamFja2V0OyBUZWRkeSBoZWFyZCB0aGUgYmFuZyksIHdhbGtlZCByb3VuZCBmcm9tIHRoZSBhbGxleSB0byB0aGUgZnJvbnQgZ2F0ZSBhdCAwMTo1MCwgYW5kIG1hZGUgc3VyZSBldmVyeW9uZSBsaXN0ZW5lZCBhdCAwMTo1OC4iLCJnaXZlYXdheXMiOlsiVGhlIGNvZmZlZTogRmFqYXIgYnJvdWdodCBpdCBmcmVzaCBhdCAwMToyNSwgYSBtdWcgZ29lcyBjb2xkIGluIGFib3V0IGZpZnRlZW4gbWludXRlcywgYW5kIGl0IHdhcyBzdGlsbCBzY2FsZGluZyB3aGVuIGl0IHNwaWxsZWQuIFNvIEJheXUgZGllZCBhcm91bmQgMDE6MzAsIGFuZCB0aGUgMDE6NTggdm9pY2Ugd2FzIGEgcmVjb3JkaW5nLiIsIlRoZSAwMTo1OCBsaW5rIHNwb2tlIG9mIHJhaW4gaGFtbWVyaW5nIG9uIHRoZSB3aW5kb3csIGJ1dCB0aGUgbmlnaHQgd2FzIGRyeSB1bnRpbCAwMjozOCAoU2xhbWV0LCBEYXJ0bykuIEJheXUgc2F5cyB0aGUgc2FtZSBsaW5lIGV2ZXJ5IG5pZ2h0LCBsYXN0IFRodXJzZGF5J3Mgd2FzIHJlY29yZGVkIGluIGEgc3Rvcm0sIGFuZCBvbGQgc2hvd3MgY2FuIGJlIHBsYXllZCBmcm9tIHRoZSBhcmNoaXZlIHRocm91Z2ggdGhlIHBsYXlvdXQsIHdoaWNoIGNhbiBiZSBsb2FkZWQgZnJvbSBTdHVkaW8gQiwgR3VuYXdhbidzIG9sZCByb29tIHdpdGggaGlzIG93biBsb2dpbiAoRmFqYXIsIFRlZGR5KS4iLCJTb21lb25lIHVzZWQgdGhlIHBsYXlvdXQga2V5Ym9hcmQgYWZ0ZXIgQmF5dSBmZWxsIChjb3JvbmVyKSwgYW5kIERhcnRvIGhlYXJkIGEgbWFuIGFyZ3Vpbmcgd2l0aCBCYXl1IGF0IGFib3V0IDAxOjMwOiAnRG8gd2hhdCB5b3UgbGlrZSB3aXRoIHRoZSBwbGFjZS4gSSdtIG5vdCBzaWduaW5nLiciLCJHdW5hd2FuIHNheXMgaGUgZHJvdmUgaW4gYW5kIHBhcmtlZCBvbiB0aGUgbWFpbiByb2FkLCBidXQgYSBzaWx2ZXIgc2VkYW4gKGhpcyBjYXIsIHBlciBMaW5hIGFuZCBTbGFtZXQpIHNhdCBpbiB0aGUgYmFjayBhbGxleSBmcm9tIDAxOjE1LCBhIHRhbGwgbWFuIGluIGEgZGFyayBqYWNrZXQgbGVmdCBieSB0aGUgZmlyZSBkb29yIGF0IDAxOjQ1IChMaW5hLCBUZWRkeSksIGFuZCBHdW5hd2FuIHdhbGtlZCB1cCB0byB0aGUgZ2F0ZSBhdCAwMTo1MCBmcm9tIHRoZSBhbGxleSBzaWRlIGluIGEgZGFyayBqYWNrZXQgKFNsYW1ldCkuIiwiR3VuYXdhbiBpcyBzZWxsaW5nIHRoZSBzdGF0aW9uIGFuZCBCYXl1IHdhcyBsZWF2aW5nIHdpdGggdGhlIHNob3cgKExpbmEsIFRlZGR5KS4gV2VhcG9uOiBnb2xkIHBhaW50IGFuZCBhIHN0YXItcG9pbnQgd291bmQ6IHRoZSB0cm9waHkuIl0sImNvdmVyIjp7InRpbWU6MDE6MzAiOiJTdGlsbCBpbiB0aGUgY2FyLCBkcml2aW5nIGluIHdpdGggQmF5dSBvbiB0aGUgcmFkaW8uIEkgcGFya2VkIG91dCBvbiB0aGUgbWFpbiByb2FkLCBieSB0aGUgYmFrZXJ5LCBiZWNhdXNlIHRoZSBnYXRlIGlzIG5hcnJvdywgYW5kIHdhbGtlZCB0byB0aGUgZnJvbnQgZ2F0ZS4gSSBnb3QgdGhlcmUgYXQgdGVuIHRvIHR3by4ifSwibGllcyI6eyJwZXJzb246YmF5dSI6IkJheXUgd2FzIGhhcHB5IGhlcmUuIEhlJ2QgbmV2ZXIgaGF2ZSBsZWZ0IHRoaXMgc3RhdGlvbiwgYW5kIEknZCBuZXZlciBoYXZlIHNvbGQgaXQgd2l0aG91dCBoaW0uIiwib2JqZWN0OnRyb3BoeSI6IlRoYXQgdHJvcGh5PyBJIGhhdmVuJ3Qgc2V0IGZvb3QgaW4gdGhhdCBzdHVkaW8gaW4geWVhcnMuIEkgd291bGRuJ3Qga25vdyB3aGVyZSBoZSBrZWVwcyBpdC4iLCJvYmplY3Q6ZG9vciI6IkkgbmV2ZXIgd2VudCB1cHN0YWlycyB0b25pZ2h0IHVudGlsIHRoZSBhbGFybSB3ZW50IG9mZi4ifX0="
};
