// Everything in the shop. The server reads the prices from here too, so a
// visitor can't change what they pay. The drawing of each one is in
// components/ProductArt.jsx, under the same id.

export const categories = [
  { id: "phones", name: "Phones" },
  { id: "sound", name: "Sound" },
  { id: "watches", name: "Watches" },
];

export const products = [
  {
    id: "samosa-pro",
    name: "Samosa Pro",
    category: "phones",
    price: 54999,
    colour: "#ffc53d",
    line: "Three cameras, one perfect triangle",
    about:
      "The flagship of the gully. Three cameras sit in a triangle, so your photos are always in good shape, and the battery outlasts any wedding.",
    specs: ["6.7-inch screen", "256 GB", "Three cameras", "5,000 mAh battery"],
  },
  {
    id: "tabla-buds",
    name: "Tabla Buds",
    category: "sound",
    price: 3499,
    colour: "#8fd0ff",
    line: "A pair that always plays together",
    about:
      "Two small earbuds with a lot of rhythm. Tap the left one to pause, tap the right one to skip, and tap both to annoy the person next to you.",
    specs: [
      "Bluetooth 5.4",
      "Noise cancelling",
      "30 hours with the case",
      "Sweat-proof",
    ],
  },
  {
    id: "shaam-watch",
    name: "Shaam",
    category: "watches",
    price: 12999,
    colour: "#ff8fb1",
    line: "Watch the sun go down on your wrist",
    about:
      "The dial follows the sun through the day and turns gold in the evening. It also counts your steps, including the ones to the fridge.",
    specs: [
      "42 mm round dial",
      "10-day battery",
      "Heart rate",
      "Water-resistant to 50 m",
    ],
  },
  {
    id: "dosa-fold",
    name: "Dosa Fold",
    category: "phones",
    price: 89999,
    colour: "#b7a4ff",
    line: "Opens wide, folds up crisp",
    about:
      "A phone that unfolds into a tablet. Read on the big side, reply on the small side, and fold it shut when you're done with people.",
    specs: [
      "7.6-inch folding screen",
      "512 GB",
      "Two cameras",
      "4,800 mAh battery",
    ],
  },
  {
    id: "dhol-headphones",
    name: "Dhol",
    category: "sound",
    price: 8999,
    colour: "#ff7a5c",
    line: "Big headphones for big beats",
    about:
      "Deep bass, soft cushions and enough volume for a full baraat. The neighbours won't hear a thing, which is more than you can say for a real dhol.",
    specs: [
      "40 mm drivers",
      "Noise cancelling",
      "50-hour battery",
      "Folds flat",
    ],
  },
  {
    id: "vada-12",
    name: "Vada 12",
    category: "phones",
    price: 24999,
    colour: "#9fdf8b",
    line: "Round camera, golden body",
    about:
      "Everything you need and nothing you don't. One big round camera, a bright screen and a price that leaves change for lunch.",
    specs: [
      "6.4-inch screen",
      "128 GB",
      "One 50 MP camera",
      "5,000 mAh battery",
    ],
  },
  {
    id: "subah-watch",
    name: "Subah",
    category: "watches",
    price: 7499,
    colour: "#ffd98a",
    line: "A quiet watch for early mornings",
    about:
      "Two hands, a clean dial and an alarm that taps your wrist instead of waking the house. It has no notifications, and that's the point.",
    specs: [
      "38 mm round dial",
      "Two-year battery",
      "Silent alarm",
      "Leather strap",
    ],
  },
  {
    id: "sitar-wired",
    name: "Sitar",
    category: "sound",
    price: 799,
    colour: "#c9ea5b",
    line: "Wired, and proud of the strings",
    about:
      "No charging, no pairing, no lost earbuds. Plug it in and it works. The cable resists tangles, and the rest of them are good practice.",
    specs: [
      "3.5 mm plug",
      "Button and microphone",
      "1.2 m braided cable",
      "Three tip sizes",
    ],
  },
  {
    id: "bhel-mini",
    name: "Bhel Mini",
    category: "phones",
    price: 17999,
    colour: "#ff9a6b",
    line: "A little of everything, in one hand",
    about:
      "A small phone with a bit of everything mixed in. It fits in a shirt pocket and in one hand, with the other one free for the bhel.",
    specs: ["5.4-inch screen", "128 GB", "Two cameras", "4,000 mAh battery"],
  },
  {
    id: "raat-watch",
    name: "Raat",
    category: "watches",
    price: 15999,
    colour: "#8b9cff",
    line: "Dark dial, moon included",
    about:
      "A square watch for night owls. The screen dims as it gets late, shows the moon as it is tonight, and scores your sleep without judging it.",
    specs: [
      "44 mm square screen",
      "Seven-day battery",
      "Sleep tracking",
      "Water-resistant to 50 m",
    ],
  },
  {
    id: "ghungroo-band",
    name: "Ghungroo",
    category: "sound",
    price: 1999,
    colour: "#ffb3d1",
    line: "A neckband that stays on its feet",
    about:
      "Hangs around your neck and never falls out, however hard you dance. The earbuds click together like magnets, because they are magnets.",
    specs: [
      "Bluetooth 5.3",
      "Magnetic earbuds",
      "40-hour battery",
      "Fast charging",
    ],
  },
  {
    id: "dopahar-watch",
    name: "Dopahar",
    category: "watches",
    price: 4999,
    colour: "#7fe0cf",
    line: "Bright enough for noon",
    about:
      "A light sports watch with a screen you can read in full sun. Start a run, see your pace, and get a gentle reminder to find some shade.",
    specs: ["40 mm square screen", "14-day battery", "GPS", "28 grams"],
  },
];

export const getProduct = (id) => products.find((product) => product.id === id);
