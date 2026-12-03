
const FALLBACK_TITLES = [
  {
    "id": 1,
    "title": "Midnight in Maseru",
    "type": "Film",
    "genre": "Thriller",
    "year": 2025,
    "duration": "112 min",
    "rating": "16",
    "short": "A night-shift journalist uncovers a secret that someone will do anything to bury.",
    "synopsis": "When a late-night phone call leads reporter Lineo Mokoena to a deserted warehouse, she finds evidence of a scheme that reaches the highest offices in the city. With the clock ticking toward sunrise, she must decide who to trust before the story, and she, disappear.",
    "trailer": {
      "kind": "mp4",
      "src": "https://download.blender.org/durian/trailer/sintel_trailer-480p.mp4",
      "page": "https://durian.blender.org/",
      "credit": "Sintel trailer © Blender Foundation | durian.blender.org, CC BY 3.0"
    },
    "rows": [
      "trending",
      "recommended"
    ],
    "featured": true,
    "sample": true,
    "poster": "assets/posters/title-01.svg",
    "backdrop": "assets/backdrops/title-01.svg"
  },
  {
    "id": 2,
    "title": "The Blanket Weavers",
    "type": "Series",
    "genre": "Drama",
    "year": 2024,
    "duration": "1 Season · 8 eps",
    "rating": "PG",
    "short": "Three generations of women keep a mountain-village weaving studio alive.",
    "synopsis": "In a high village in the Maluti, grandmother, mother and daughter argue, laugh and weave. As a big city buyer arrives with an offer that could change everything, the family must decide what tradition is really worth.",
    "trailer": {
      "kind": "mp4",
      "src": "https://download.blender.org/durian/trailer/sintel_trailer-480p.mp4",
      "page": "https://durian.blender.org/",
      "credit": "Sintel trailer © Blender Foundation | durian.blender.org, CC BY 3.0"
    },
    "rows": [
      "trending",
      "popular"
    ],
    "featured": false,
    "sample": true,
    "poster": "assets/posters/title-02.svg",
    "backdrop": "assets/backdrops/title-02.svg"
  },
  {
    "id": 3,
    "title": "Roof of the Sky",
    "type": "Documentary",
    "genre": "Documentary",
    "year": 2023,
    "duration": "94 min",
    "rating": "G",
    "short": "A journey across Lesotho's highlands, the only country entirely above 1,000 metres.",
    "synopsis": "From snow-dusted peaks to winding rivers, this documentary follows herders, scientists and travellers through the Kingdom in the Sky, showing how altitude shapes life, music and weather.",
    "trailer": {
      "kind": "mp4",
      "src": "videos/roof-of-the-sky.mp4",
      "page": "",
      "credit": "Trailer supplied by the project team. All rights remain with the original owner."
    },
    "rows": [
      "trending",
      "popular"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-03.jpg",
    "backdrop": "assets/backdrops/title-03.jpg"
  },
  {
    "id": 4,
    "title": "Orbit Seven",
    "type": "Film",
    "genre": "Sci-Fi",
    "year": 2026,
    "duration": "128 min",
    "rating": "13",
    "short": "Seven strangers on a failing station have eleven hours of air and one plan.",
    "synopsis": "Engineer Thabo Ramone wakes to alarms on Orbit Seven, a research station slipping out of orbit. With a mismatched crew and a damaged lifeboat, he races to rewrite the station's code before gravity does it for him.",
    "trailer": {
      "kind": "youtube",
      "src": "R6MlUcmOul8",
      "page": "https://mango.blender.org/",
      "credit": "Tears of Steel © Blender Foundation | mango.blender.org, CC BY 3.0"
    },
    "rows": [
      "new",
      "trending"
    ],
    "featured": false,
    "sample": true,
    "poster": "assets/posters/title-04.svg",
    "backdrop": "assets/backdrops/title-04.svg"
  },
  {
    "id": 5,
    "title": "Kingdom of Mist",
    "type": "Series",
    "genre": "Fantasy",
    "year": 2025,
    "duration": "2 Seasons · 20 eps",
    "rating": "13",
    "short": "A shepherd girl finds a door in the fog and a kingdom that remembers her name.",
    "synopsis": "When the mist rolls in from the valley, young Palesa follows a silver-horned stag through a door no one else can see. Beyond it waits a realm of rival spirits, forgotten promises, and a crown with her name on it.",
    "trailer": {
      "kind": "mp4",
      "src": "videos/kingdom-of-mist.mp4",
      "page": "",
      "credit": "Video supplied by the project team. All rights remain with the original owner."
    },
    "rows": [
      "popular",
      "recommended"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-05.jpg",
    "backdrop": "assets/backdrops/title-05.jpg"
  },
  {
    "id": 6,
    "title": "Laughing Matters",
    "type": "Series",
    "genre": "Comedy",
    "year": 2025,
    "duration": "3 Seasons · 30 eps",
    "rating": "PG",
    "short": "A tiny radio station, an even tinier budget, and a staff who cannot stop arguing.",
    "synopsis": "At Radio Phiri, the news is read live and rarely goes to plan. Part sitcom, part love letter to community radio, it follows a team that turns every disaster into on-air gold.",
    "trailer": {
      "kind": "mp4",
      "src": "https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",
      "page": "https://peach.blender.org/",
      "credit": "Big Buck Bunny © Blender Foundation | peach.blender.org, CC BY 3.0"
    },
    "rows": [
      "popular",
      "new"
    ],
    "featured": false,
    "sample": true,
    "poster": "assets/posters/title-06.svg",
    "backdrop": "assets/backdrops/title-06.svg"
  },
  {
    "id": 7,
    "title": "Code & Coffee",
    "type": "Educational",
    "genre": "Educational",
    "year": 2025,
    "duration": "6 lessons",
    "rating": "G",
    "short": "Learn HTML, CSS and JavaScript one cup at a time with bite-sized video lessons.",
    "synopsis": "Six short lessons that take you from a blank file to a working web page. Each episode introduces one idea, shows it live, and ends with a challenge you can finish before your coffee gets cold.",
    "trailer": {
      "kind": "mp4",
      "src": "videos/code-and-coffee.mp4",
      "page": "",
      "credit": "Video supplied by the project team. All rights remain with the original owner."
    },
    "rows": [
      "recommended",
      "popular"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-07.jpg",
    "backdrop": "assets/backdrops/title-07.jpg"
  },
  {
    "id": 8,
    "title": "Deep Blue Silence",
    "type": "Documentary",
    "genre": "Documentary",
    "year": 2022,
    "duration": "88 min",
    "rating": "G",
    "short": "What lives in the parts of the ocean that no light has ever touched?",
    "synopsis": "Marine biologists descend into the abyss to film creatures that glow, drift and hunt in total darkness, revealing an ecosystem as strange as any alien world.",
    "trailer": {
      "kind": "mp4",
      "src": "videos/roof-of-the-sky.mp4",
      "page": "",
      "credit": "Related clip supplied by the project team. All rights remain with the original owner."
    },
    "rows": [
      "recommended",
      "trending"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-08.svg",
    "backdrop": "assets/backdrops/title-08.svg"
  },
  {
    "id": 9,
    "title": "Neon Streets",
    "type": "Film",
    "genre": "Action",
    "year": 2024,
    "duration": "104 min",
    "rating": "16",
    "short": "A getaway driver has one last job, one rainy night and one very bad passenger.",
    "synopsis": "Retired driver Kabelo takes a final fare through a neon-lit city and soon realises his passenger is carrying more than a suitcase. Every red light is a decision, and every decision has a price.",
    "trailer": {
      "kind": "youtube",
      "src": "R6MlUcmOul8",
      "page": "https://mango.blender.org/",
      "credit": "Tears of Steel © Blender Foundation | mango.blender.org, CC BY 3.0"
    },
    "rows": [
      "trending",
      "popular"
    ],
    "featured": false,
    "sample": true,
    "poster": "assets/posters/title-09.svg",
    "backdrop": "assets/backdrops/title-09.svg"
  },
  {
    "id": 10,
    "title": "Little Herders",
    "type": "Film",
    "genre": "Animation",
    "year": 2024,
    "duration": "86 min",
    "rating": "G",
    "short": "Two young herders and a very stubborn sheep save the mountain festival.",
    "synopsis": "When the festival drum goes missing, brother and sister Tumelo and Mpho set off across the hills with a sheep named Biscuit. Warm, funny and beautifully hand-painted, it is made for the whole family.",
    "trailer": {
      "kind": "mp4",
      "src": "https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",
      "page": "https://peach.blender.org/",
      "credit": "Big Buck Bunny © Blender Foundation | peach.blender.org, CC BY 3.0"
    },
    "rows": [
      "new",
      "recommended"
    ],
    "featured": false,
    "sample": true,
    "poster": "assets/posters/title-10.svg",
    "backdrop": "assets/backdrops/title-10.svg"
  },
  {
    "id": 11,
    "title": "Lost Signal",
    "type": "Series",
    "genre": "Sci-Fi",
    "year": 2026,
    "duration": "1 Season · 6 eps",
    "rating": "13",
    "short": "A radio operator hears a message that has not been sent yet.",
    "synopsis": "Night operator Naledi intercepts a broadcast describing tomorrow's news in perfect detail. As the predictions come true one by one, she begins to wonder who is sending them and what they want in return.",
    "trailer": {
      "kind": "youtube",
      "src": "R6MlUcmOul8",
      "page": "https://mango.blender.org/",
      "credit": "Tears of Steel © Blender Foundation | mango.blender.org, CC BY 3.0"
    },
    "rows": [
      "new",
      "trending"
    ],
    "featured": false,
    "sample": true,
    "poster": "assets/posters/title-11.svg",
    "backdrop": "assets/backdrops/title-11.svg"
  },
  {
    "id": 12,
    "title": "The Last Harvest",
    "type": "Film",
    "genre": "Drama",
    "year": 2021,
    "duration": "119 min",
    "rating": "PG",
    "short": "One family, one drought and the hardest harvest they will ever bring in.",
    "synopsis": "As the rains fail for the third year, a farming family faces an impossible choice between selling the land they love or leaving the village for good. A quiet, powerful story about home.",
    "trailer": {
      "kind": "mp4",
      "src": "https://download.blender.org/durian/trailer/sintel_trailer-480p.mp4",
      "page": "https://durian.blender.org/",
      "credit": "Sintel trailer © Blender Foundation | durian.blender.org, CC BY 3.0"
    },
    "rows": [
      "recommended",
      "popular"
    ],
    "featured": false,
    "sample": true,
    "poster": "assets/posters/title-12.svg",
    "backdrop": "assets/backdrops/title-12.svg"
  },
  {
    "id": 13,
    "title": "Rhythm of the Maluti",
    "type": "Documentary",
    "genre": "Music",
    "year": 2025,
    "duration": "76 min",
    "rating": "G",
    "short": "Famo, mokorotlo and modern beats: the sound of a nation told by its musicians.",
    "synopsis": "Follow accordion players, young producers and village choirs as they carry Basotho music from the mountain kraals to the world stage. A celebration of rhythm, memory and pride.",
    "trailer": {
      "kind": "mp4",
      "src": "videos/roof-of-the-sky.mp4",
      "page": "",
      "credit": "Related clip supplied by the project team. All rights remain with the original owner."
    },
    "rows": [
      "new",
      "recommended"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-13.svg",
    "backdrop": "assets/backdrops/title-13.svg"
  },
  {
    "id": 14,
    "title": "Teach Me Design",
    "type": "Educational",
    "genre": "Educational",
    "year": 2026,
    "duration": "8 lessons",
    "rating": "G",
    "short": "Colour, type and layout explained for people who think they can't design.",
    "synopsis": "Eight friendly lessons covering colour theory, typography, spacing and layout, with hands-on exercises you can repeat on your own projects.",
    "trailer": {
      "kind": "mp4",
      "src": "videos/code-and-coffee.mp4",
      "page": "",
      "credit": "Related clip supplied by the project team. All rights remain with the original owner."
    },
    "rows": [
      "new",
      "popular"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-14.svg",
    "backdrop": "assets/backdrops/title-14.svg"
  },
  {
    "id": 15,
    "title": "Big Buck Bunny",
    "type": "Film",
    "genre": "Animation",
    "year": 2008,
    "duration": "10 min",
    "rating": "G",
    "short": "A giant rabbit takes gentle revenge on three bullying rodents.",
    "synopsis": "An open-source animated short from the Blender Foundation. Big Buck Bunny is free to watch and share under a Creative Commons licence, which makes it a perfect real sample for this platform.",
    "trailer": {
      "kind": "mp4",
      "src": "https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4",
      "page": "https://peach.blender.org/",
      "credit": "Big Buck Bunny © Blender Foundation | peach.blender.org, CC BY 3.0"
    },
    "rows": [
      "popular",
      "recommended"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-15.svg",
    "backdrop": "assets/backdrops/title-15.svg"
  },
  {
    "id": 16,
    "title": "Sintel",
    "type": "Film",
    "genre": "Fantasy",
    "year": 2010,
    "duration": "15 min",
    "rating": "13",
    "short": "A young woman searches the world for the dragon she once called a friend.",
    "synopsis": "Another Blender Foundation open movie: the story of Sintel's long journey in search of her lost dragon Scales. Trailer shown here under a Creative Commons licence.",
    "trailer": {
      "kind": "mp4",
      "src": "https://download.blender.org/durian/trailer/sintel_trailer-480p.mp4",
      "page": "https://durian.blender.org/",
      "credit": "Sintel trailer © Blender Foundation | durian.blender.org, CC BY 3.0"
    },
    "rows": [
      "trending",
      "recommended"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-16.svg",
    "backdrop": "assets/backdrops/title-16.svg"
  },
  {
    "id": 17,
    "title": "Tears of Steel",
    "type": "Film",
    "genre": "Sci-Fi",
    "year": 2012,
    "duration": "12 min",
    "rating": "13",
    "short": "Warriors and scientists try to save the world with a team of robots and one last experiment.",
    "synopsis": "A live-action and CGI science-fiction short from the Blender Foundation, released under a Creative Commons licence. It shows how far open-source tools can go.",
    "trailer": {
      "kind": "youtube",
      "src": "R6MlUcmOul8",
      "page": "https://mango.blender.org/",
      "credit": "Tears of Steel © Blender Foundation | mango.blender.org, CC BY 3.0"
    },
    "rows": [
      "new",
      "popular"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-17.svg",
    "backdrop": "assets/backdrops/title-17.svg"
  },
  {
    "id": 18,
    "title": "The Kingdom Beyond the Mist",
    "type": "Film",
    "genre": "Fantasy",
    "year": 2026,
    "duration": "5 min",
    "rating": "13",
    "short": "A woman follows a hidden path into a glowing kingdom above the waterfalls.",
    "synopsis": "Behind a veil of mist waits a moonlit city of bridges, waterfalls and golden light. One traveller steps through the fog to find out why the kingdom has been calling her name.",
    "trailer": {
      "kind": "mp4",
      "src": "videos/kingdom-beyond-the-mist.mp4",
      "page": "",
      "credit": "Video supplied by the project team. All rights remain with the original owner."
    },
    "rows": [
      "new",
      "trending"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-18.jpg",
    "backdrop": "assets/backdrops/title-18.jpg"
  },
  {
    "id": 19,
    "title": "She Kissed a Stranger",
    "type": "Film",
    "genre": "Romance",
    "year": 2025,
    "duration": "100 min",
    "rating": "13",
    "short": "One impulsive kiss to save her future turns into a love story she never planned.",
    "synopsis": "To escape a dead-end situation, she kisses a stranger in a crowded hotel lobby, never guessing who he really is. What starts as a cover story becomes a romance with serious consequences.",
    "trailer": {
      "kind": "mp4",
      "src": "videos/she-kissed-a-stranger.mp4",
      "page": "",
      "credit": "Full movie supplied by the project team. All rights remain with the original owner."
    },
    "rows": [
      "popular",
      "recommended"
    ],
    "featured": false,
    "sample": false,
    "poster": "assets/posters/title-19.jpg",
    "backdrop": "assets/backdrops/title-19.jpg"
  }
];
