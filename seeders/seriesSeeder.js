const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Series = require("../models/Series");
const connectDB = require("../config/db");

dotenv.config();
connectDB();

const seriesData = [
  {
    title: "My Demon",
    description: "A ruthless demon loses his powers after meeting a strong woman.",
    image: "https://wallpapercave.com/wp/wp13184561.jpg",
    trailer: "https://www.youtube.com/embed/D-bAfFqk9jI",
    category: "Fantasy",
  },
  {
    title: "King the Land",
    description: "A rich hotel heir falls in love with a cheerful employee.",
    image: "https://wallpapercave.com/wp/wp12336591.jpg",
    trailer: "https://www.youtube.com/embed/AGF16szMOmo",
    category: "Romance",
  },
  {
    title: "Hometown Cha-Cha-Cha",
    description: "A dentist moves to a seaside village and meets a charming man.",
    image: "https://wallpapercave.com/wp/wp9232075.jpg",
    trailer: "https://www.youtube.com/embed/j5C7x7k4h4A",
    category: "Romance",
  },
  {
    title: "Extraordinary Attorney Woo",
    description: "A brilliant lawyer with autism faces challenges in court.",
    image: "https://wallpapercave.com/wp/wp11023277.jpg",
    trailer: "https://www.youtube.com/embed/9SdYFYflVbw",
    category: "Drama",
  },
  {
    title: "Alchemy of Souls",
    description: "A powerful sorceress trapped in a weak body seeks destiny.",
    image: "https://wallpapercave.com/wp/wp11368751.jpg",
    trailer: "https://www.youtube.com/embed/50kLmhGpt1s",
    category: "Fantasy",
  },
  {
    title: "Sweet Home",
    description: "Humans turn into monsters in a terrifying apocalypse.",
    image: "https://wallpapercave.com/wp/wp8248272.jpg",
    trailer: "https://www.youtube.com/embed/7rI56NmD33Y",
    category: "Horror",
  },
  {
    title: "Hellbound",
    description: "Supernatural beings condemn people to hell.",
    image: "https://wallpapercave.com/wp/wp10225058.jpg",
    trailer: "https://www.youtube.com/embed/6hxG_apfh7E",
    category: "Thriller",
  },
  {
    title: "Train to Busan",
    description: "Passengers fight for survival during a zombie outbreak.",
    image: "https://wallpapercave.com/wp/wp1813470.jpg",
    trailer: "https://www.youtube.com/embed/pyWuHv2-Abk",
    category: "Action",
  },
  {
    title: "Parasite",
    description: "A poor family infiltrates a wealthy household.",
    image: "https://wallpapercave.com/wp/wp4606787.jpg",
    trailer: "https://www.youtube.com/embed/5xH0HfJHsaY",
    category: "Drama",
  },
  {
    title: "The Penthouse",
    description: "Rich families fight for power and status.",
    image: "https://wallpapercave.com/wp/wp7846065.jpg",
    trailer: "https://www.youtube.com/embed/Lv1E9zP6dGk",
    category: "Drama",
  },
  {
    title: "Doctor Stranger",
    description: "A doctor escapes North Korea and faces new challenges.",
    image: "https://wallpapercave.com/wp/wp2325536.jpg",
    trailer: "https://www.youtube.com/embed/rGLkVgD3g3U",
    category: "Medical",
  },
  {
    title: "Healer",
    description: "A mysterious night courier gets involved in a journalist's life.",
    image: "https://wallpapercave.com/wp/wp2347290.jpg",
    trailer: "https://www.youtube.com/embed/UmxIMz5V3Q4",
    category: "Action",
  },
  {
    title: "While You Were Sleeping",
    description: "A woman can see future events in her dreams.",
    image: "https://wallpapercave.com/wp/wp2681453.jpg",
    trailer: "https://www.youtube.com/embed/y7g5y3S6eCk",
    category: "Romance",
  },
  {
    title: "Moon Lovers",
    description: "A woman travels back in time and falls in love with princes.",
    image: "https://wallpapercave.com/wp/wp2522454.jpg",
    trailer: "https://www.youtube.com/embed/G6b2pW4dYxk",
    category: "Historical",
  },
  {
    title: "Strong Woman Do Bong Soon",
    description: "A girl with super strength fights crime and finds love.",
    image: "https://wallpapercave.com/wp/wp2681465.jpg",
    trailer: "https://www.youtube.com/embed/2z8Yz0pK9b8",
    category: "Comedy",
  }
];

// ✅ FUNCTION CREATED
const seedSeries = async () => {
  try {
    await Series.insertMany(seriesData);

    console.log("Series Added 🎬");
    process.exit();

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

// ✅ FUNCTION CALLED
seedSeries();