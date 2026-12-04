const Books = [
  {
    id: 1,
    title: "The God of Small Things",
    author: "Arundhati Roy",
    publishedDate: "1997-04-04",
    pages: 340,
    category: "Fiction",
    genres: ["Literary Fiction", "Family Drama"],
    price: 567,
    coverimagesrc:
      "https://m.media-amazon.com/images/I/91saO95VziL._AC_UF1000,1000_QL80_.jpg",
    description:
      "A story about the childhood experiences of fraternal twins whose lives are destroyed by the 'Love Laws' prevalent in 1960s Kerala, India.",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    publishedDate: "2018-10-16",
    pages: 320,
    category: "Self-Help",
    genres: ["Personal Development", "Productivity", "Habits"],
    price: 499,
    coverimagesrc:
      "https://m.media-amazon.com/images/I/817HaeblezL._AC_UF1000,1000_QL80_.jpg",
    description:
      "A practical guide on how small, incremental changes in daily routines can compound into remarkable personal and professional results.",
  },
  {
    id: 3,
    title: "The White Tiger",
    author: "Aravind Adiga",
    publishedDate: "2008-04-22",
    pages: 304,
    category: "Fiction",
    genres: ["Literary Fiction", "Social Fiction", "Drama"],

    price: 399,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkiFTjFw6aiDdAXLJYFEHlqF9Fmu0pbYumOTp_uamYRpOA8UVf_EImbOZ_VpFtb91f6hnNUZl007R3wdnt01a2DhCjHIsc1KtUn-91vpcsFw&s=10",
    description:
      "A darkly humorous perspective of India's class struggle in a globalized world as told through a retrospective narration from a village boy turned entrepreneur.",
  },
  {
    id: 4,
    title: "Project Hail Mary",
    author: "Andy Weir",
    publishedDate: "2021-05-04",
    pages: 496,
    category: "Science Fiction",
    genres: ["Science Fiction", "Space Adventure", "Survival"],

    price: 499,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE1QFEgnfU41LU3WtgKrRDpa3tYRjDxg40TUsyN1fSoKo4MxGX6x25npav-VekewqiYC9Z_iuwoBH47Sod23c4xDPFxupMrTV1ArqjpPas4w&s=10",
    description:
      "A lone astronaut wakes up on a spaceship with amnesia and must use science and engineering to save Earth from an extinction-level solar threat.",
  },
  {
    id: 5,
    title: "Malgudi Days",
    author: "R. K. Narayan",
    publishedDate: "1943-01-01",
    pages: 264,
    category: "Fiction",
    genres: ["Short Stories", "Literary Fiction"],

    price: 349,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_8uQ_P3N_seKwiEnlig4fS4m2BreMo7dgU6eu3g9lRwma2jZZySYkQmcHPNq0kFVf55WBrmPIwQw4tO9E0h40PbrknBWLZGVgUVg0cgQI&s=10",
    description:
      "A beloved collection of short stories depicting everyday life, humor, and human nature in the fictional South Indian town of Malgudi.",
  },
  {
    id: 6,
    title: "Dune",
    author: "Frank Herbert",
    publishedDate: "1965-08-01",
    pages: 688,
    price: 599,
    category: "Fantasy",
    genres: ["Science Fiction", "Epic Fantasy", "Adventure"],

    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgV8fNRDQtarJhYQT5vepsIAD1t5eldKQMopmI49xcvmJTLYzxQfu4uGaeShkiXTOFvo00D6h06YoigMo7_xp9ui6BnpCCFDt66gjHfqK2&s=10",
    description:
      "Set in the distant future on the desert planet Arrakis, young Paul Atreides navigates politics, religion, and ecology while fighting for control of the universe's most valuable resource.",
  },
  {
    id: 7,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    publishedDate: "2011-01-01",
    pages: 443,
    category: "History",
    genres: ["History", "Anthropology", "Non-Fiction"],

    price: 499,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5y6xgVcje6TYXcJ3KbXfwLSUCWQySJPq40kRGygvLeVLa0UNx3Zpmv8I1D5js0hT9fxM1yT2YWca3JWfLCYqbDTTHqNXpCW_pwPfr5mwa&s=10",
    description:
      "An exploration of how Homo sapiens evolved from insignificant apes to the dominant species on Earth through cognitive, agricultural, and scientific revolutions.",
  },
  {
    id: 8,
    title: "Midnight's Children",
    category: "Historical Fiction",
    genres: ["Historical Fiction", "Magical Realism", "Drama"],

    author: "Salman Rushdie",
    publishedDate: "1981-04-18",
    pages: 647,
    price: 499,
    coverimagesrc:
      "https://m.media-amazon.com/images/I/91N3Zk2rWjL._UF1000,1000_QL80_.jpg",
    description:
      "Born at the exact moment India gained independence, Saleem Sinai discovers he possesses telepathic powers connecting him to a thousand other children born at midnight.",
  },
  {
    id: 9,
    title: "The Alchemist",
    author: "Paulo Coelho",
    publishedDate: "1988-01-01",
    pages: 208,
    category: "Fiction",
    genres: ["Philosophical Fiction", "Adventure", "Inspirational"],
    price: 399,
    coverimagesrc:
      "https://m.media-amazon.com/images/I/71+2-t7M35L._AC_UF1000,1000_QL80_.jpg",
    description:
      "An Andalusian shepherd boy named Santiago travels from Spain to the Egyptian desert in search of a buried treasure, discovering his personal legend along the way.",
  },
  {
    id: 10,
    title: "1984",
    author: "George Orwell",
    publishedDate: "1949-06-08",
    pages: 328,
    category: "Science Fiction",
    genres: ["Dystopian Fiction", "Political Fiction", "Classic"],

    price: 499,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXjG90PHSXPmH1zn3rIT2o1as4pLVIEyybUc1KTtnod_6iLCInu3BkQbsY_GQrOFgyjX-EjAGcfnl-ApJWGU-OyIaXaQ9m4_OBTssv5TZ9&s=10",
    description:
      "In a totalitarian superstate ruled by Big Brother, Winston Smith secretly rebels against omnipresent surveillance and historical manipulation.",
  },
  {
    id: 11,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    publishedDate: "2020-09-08",
    pages: 256,
    category: "Finance",
    genres: ["Personal Finance", "Psychology", "Non-Fiction"],

    price: 399,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFqOsIGJ73wVja4RWIGz-KpZsvCZsCZwyqftNJIbGYPC6aKQMNCvM04hoW_8KL555aZqWA7LHeWfwVS0N34kANY8p-0coUskpHB31AJaCx&s=10",
    description:
      "Nineteen short stories exploring the strange ways people think about money, demonstrating that financial success relies more on behavior than technical knowledge.",
  },
  {
    id: 12,
    title: "A Suitable Boy",
    author: "Vikram Seth",
    publishedDate: "1993-03-01",
    pages: 1349,
    category: "Romance",
    genres: ["Romance", "Historical Fiction", "Family Saga"],

    price: 499,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvHcW6aClfop70Kk2iO0A-5pVyhDdRY2BONBULy_8IZAGCXN7VV5AaZx33dbijTTb2eXY_jmrWfEd4qFiTU-golgirA47y2dbs152SDl12&s=10",
    description:
      "Set in newly post-independence India, a mother searches for an appropriate husband for her spirited daughter amidst sweeping political and social changes.",
  },
  {
    id: 13,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    publishedDate: "2019-02-05",
    pages: 336,
    category: "Mystery",
    genres: ["Psychological Thriller", "Mystery", "Suspense"],

    price: 399,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCOLkz9A4w8LPzTZ4IoWM7AEFUYTVGDucwsYyfaumQykyQ94C91ddc9o4fdfQo_E0oISbrjacE5ONAYSc-vjIAxPLTta3Bl9LlejTDQ8HQ&s=10",
    description:
      "A famous painter shoots her husband five times and never speaks another word, prompting a criminal psychotherapist to become obsessed with uncovering her motive.",
  },
  {
    id: 14,
    title: "Wings of Fire",
    author: "A. P. J. Abdul Kalam",
    publishedDate: "1999-01-01",
    pages: 180,
    category: "Biography",
    genres: ["Autobiography", "Inspirational", "Memoir"],

    price: 499,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs9XE1W6DJGRhd-Jd0-mvGsdVxJ8nJ-SbquGCpOadZbHPO7dABjnX4dI0-_5TIOrjvZ2UVGtUmMXh1pOcSrnMr7Me1P3Oi0t3_HcN6x9GnRQ&s=10",
    description:
      "The inspiring autobiography of India's Missile Man and former President, tracing his journey from a humble childhood in Rameswaram to leading India's space and defense programs.",
  },
  {
    id: 15,
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    publishedDate: "1937-09-21",
    pages: 310,
    category: "Fantasy",
    genres: ["Fantasy", "Adventure", "Classic"],

    price: 499,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTtz07SMjBXKmz7Yt2miRIpEXdaC5N6SxMaCs75x5R7w6D-oCLpXOaAfyGoOvDqE5QXDdG9XBWQ1Ddf0ySCUwHlrdxzEZ0hCxB-WHXR-YZ&s=10",
    description:
      "Home-loving hobbit Bilbo Baggins is swept into an unexpected quest with a company of dwarves to reclaim their mountain treasure from the dragon Smaug.",
  },
  {
    id: 16,
    title: "Deep Work",
    author: "Cal Newport",
    publishedDate: "2016-01-05",
    category: "Self-Help",
    genres: ["Productivity", "Personal Development", "Psychology"],
    pages: 296,
    price: 399,
    coverimagesrc:
      "https://gyaanstore.com/cdn/shop/files/45_2e2a7539-497a-45e2-9eed-f8d248340b91.png?v=1757578380",
    description:
      "Rules and strategies for cultivating intense focus in an increasingly distracted world to master complicated information and produce high-value results.",
  },
  {
    id: 17,
    title: "Train to Pakistan",
    author: "Khushwant Singh",
    publishedDate: "1956-01-01",
    pages: 181,
    price: 499,
    category: "Historical Fiction",
    genres: ["Historical Fiction", "War", "Drama"],

    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdSRWa88Ek1nlDQ-zQUQFt3W-IFWmtJjsPfLxyG-bxl7yWgQjgW_7cWSvMk7zix4e9kOaMQJPLapviNj04M3w4LTiD6UQ0-wA4BCCaOLFk&s=10",
    description:
      "A poignant historical novel depicting the human impact of the 1947 Partition of India on a peaceful border village.",
  },
  {
    id: 18,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    publishedDate: "2011-10-25",
    pages: 499,
    category: "Psychology",
    genres: ["Psychology", "Cognitive Science", "Non-Fiction"],

    price: 349,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp6c47s6TujENI6ge6txzEYzcwjv_kWOVIOluc7yE7pS1mSmG4Sn2LH4o6YI5KS6DcjyIlVkD-PEJfDFI9IfMlz4bDwPWpPdz7OtlUtg&s=10",
    description:
      "Nobel laureate Daniel Kahneman breaks down the two systems that drive human thought: fast, intuitive thinking and slow, deliberate reasoning.",
  },
  {
    id: 19,
    title: "The Palace of Illusions",
    author: "Chitra Banerjee Divakaruni",
    publishedDate: "2008-02-12",
    pages: 360,
    category: "Fantasy",
    genres: ["Mythological Fiction", "Historical Fiction", "Drama"],

    price: 399,
    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ29A6P0HnnBi1jeoyPFbD3rxsa1MrsTcb5ATcO1yBmoYeZroLJREMQ84M5_jABYOuiyy8jj8dHRhm73QOug8qR9BSMFQcZvGXebKivPt0f&s=10",
    description:
      "A retelling of the Indian epic Mahabharata from the perspective of Panchaali, offering a deeply personal look at destiny, war, and womanhood.",
  },
  {
    id: 20,
    title: "Clean Code",
    author: "Robert C. Martin",
    publishedDate: "2008-08-01",
    pages: 464,
    price: 599,
    category: "Technology",
    genres: ["Programming", "Software Engineering", "Computer Science"],

    coverimagesrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1ABoHCDy_cf6uFUmwQZCQbA3wh3qbVB1yRJl9qaheW3mvRf4ipM00MucdV9xagcaIBbN0Ykh_BlWobpUtIfgn1YNnPwVx3YDs1D0neNt_kg&s=10",
    description:
      "A foundational software engineering handbook filled with principles, patterns, and practices for writing readable, maintainable code.",
  },
  {
    id: 21,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    publishedDate: "10-04-1925",
    pages: 180,
    price: 399,
    category: "Fiction",
    genres: ["Classic Fiction", "Romance", "Tragedy"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/10590366-L.jpg",
    description:
      "A story of wealth, love, and the American Dream set on Long Island during the Roaring Twenties.",
  },
  {
    id: 22,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    publishedDate: "28-01-1813",
    category: "Romance",
    genres: ["Classic Romance", "Classic Fiction", "Social Commentary"],

    pages: 432,
    price: 349,

    coverimagesrc: "https://covers.openlibrary.org/b/id/14348537-L.jpg",
    description:
      "Elizabeth Bennet navigates issues of manners, upbringing, and marriage in early 19th-century England.",
  },
  {
    id: 23,
    title: "The Catcher in the Rye",
    author: "J. D. Salinger",
    publishedDate: "16-07-1951",
    pages: 277,
    price: 299,
    category: "Fiction",
    genres: ["Coming-of-Age", "Literary Fiction", "Drama"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/9273490-L.jpg",
    description:
      "A disillusioned teenager wanders New York City for three days after being expelled from his prep school.",
  },
  {
    id: 24,
    title: "Brave New World",
    author: "Aldous Huxley",
    publishedDate: "01-01-1932",
    pages: 311,
    category: "Science Fiction",
    genres: ["Dystopian Fiction", "Science Fiction", "Classic"],

    price: 399,
    coverimagesrc: "https://covers.openlibrary.org/b/id/8231823-L.jpg",
    description:
      "A futuristic society achieves stability through genetic engineering, conditioning, and recreational drugs.",
  },
  {
    id: 25,
    title: "The Book Thief",
    author: "Markus Zusak",
    publishedDate: "01-09-2005",
    pages: 552,
    category: "Historical Fiction",
    genres: ["Historical Fiction", "War", "Drama"],

    price: 499,
    coverimagesrc: "https://covers.openlibrary.org/b/id/15267110-L.jpg",
    description:
      "Narrated by Death, a young girl in Nazi Germany finds solace by stealing books and sharing them with others.",
  },
  {
    id: 26,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    publishedDate: "25-10-2011",
    pages: 499,
    price: 599,
    category: "Psychology",
    genres: ["Psychology", "Cognitive Science", "Non-Fiction"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/13290711-L.jpg",
    description:
      "A Nobel laureate explains the two systems that drive the way humans think, make choices, and judge risks.",
  },
  {
    id: 27,
    title: "The Kite Runner",
    author: "Khaled Hosseini",
    publishedDate: "29-05-2003",
    pages: 371,
    category: "Historical Fiction",
    genres: ["Historical Fiction", "Drama", "Friendship"],

    price: 499,
    coverimagesrc: "https://covers.openlibrary.org/b/id/14846827-L.jpg",
    description:
      "A story of friendship, betrayal, and redemption set against the backdrop of a changing Afghanistan.",
  },
  {
    id: 28,
    title: "Train to Pakistan",
    author: "Khushwant Singh",
    publishedDate: "01-01-1956",
    pages: 181,
    price: 399,
    category: "Historical Fiction",
    genres: ["Historical Fiction", "Partition", "Drama"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/568646-L.jpg",
    description:
      "A peaceful border village is torn apart by communal violence during the 1947 Partition of India.",
  },
  {
    id: 29,
    title: "Malgudi Days",
    author: "R. K. Narayan",
    publishedDate: "01-01-1943",
    category: "Fiction",
    genres: ["Short Stories", "Literary Fiction", "Classic"],

    pages: 264,
    price: 299,
    coverimagesrc: "https://covers.openlibrary.org/b/id/7981639-L.jpg",
    description:
      "A collection of heartwarming short stories depicting everyday life in a fictional South Indian town.",
  },
  {
    id: 30,
    title: "The Palace of Illusions",
    author: "Chitra Banerjee Divakaruni",
    publishedDate: "12-02-2008",
    pages: 360,
    price: 399,
    category: "Fantasy",
    genres: ["Mythological Fiction", "Historical Fiction", "Drama"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/2412074-L.jpg",
    description:
      "A retelling of the Hindu epic Mahabharata from the perspective of Draupadi, the wife of the five Pandava brothers.",
  },
  {
    id: 31,
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    publishedDate: "19-10-1953",
    pages: 249,
    price: 499,
    category: "Science Fiction",
    genres: ["Dystopian Fiction", "Science Fiction", "Classic"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/12993656-L.jpg",
    description:
      "In a future society where books are outlawed, a fireman whose job is to burn them begins to question his role.",
  },
  {
    id: 32,
    title: "The Hitchhiker's Guide to the Galaxy",
    author: "Douglas Adams",
    publishedDate: "12-10-1979",
    category: "Science Fiction",
    genres: ["Science Fiction", "Comedy", "Adventure"],

    pages: 224,
    price: 399,
    coverimagesrc: "https://covers.openlibrary.org/b/id/12986869-L.jpg",
    description:
      "Seconds before Earth is demolished, an ordinary man is rescued by an alien friend and whisked into space.",
  },
  {
    id: 33,
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    publishedDate: "01-01-1866",
    pages: 671,
    price: 499,
    category: "Mystery",
    genres: ["Psychological Fiction", "Crime", "Classic"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/15183762-L.jpg",
    description:
      "A destitute former student in St. Petersburg commits a murder and struggles with overwhelming guilt and paranoia.",
  },
  {
    id: 34,
    title: "The Shadow of the Wind",
    author: "Carlos Ruiz Zafón",
    publishedDate: "01-04-2001",
    pages: 487,
    category: "Mystery",
    genres: ["Historical Fiction", "Mystery", "Literary Fiction"],

    price: 399,
    coverimagesrc:
      "https://upload.wikimedia.org/wikipedia/en/8/84/TheShadowOfTheWind.jpg",
    description:
      "In post-war Barcelona, a boy discovers a mysterious book and uncovers a dark secret about its author.",
  },
  {
    id: 35,
    title: "Meditations",
    author: "Marcus Aurelius",
    publishedDate: "01-01-180",
    pages: 254,
    price: 299,
    category: "Philosophy",
    genres: ["Stoicism", "Philosophy", "Self-Help"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/211529-L.jpg",
    description:
      "Personal writings of the Roman Emperor offering timeless Stoic philosophy on duty, resilience, and self-control.",
  },
  {
    id: 36,
    title: "Deep Work",
    author: "Cal Newport",
    publishedDate: "05-01-2016",
    pages: 296,
    category: "Self-Help",
    genres: ["Productivity", "Personal Development", "Psychology"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/7988607-L.jpg",
    description:
      "Rules for focused success in a distracted world, showing how to master hard tasks quickly and produce elite results.",
  },
  {
    id: 37,
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    publishedDate: "13-09-2016",
    pages: 224,
    category: "Self-Help",
    genres: ["Personal Development", "Psychology", "Motivation"],

    price: 349,
    coverimagesrc: "https://covers.openlibrary.org/b/id/8231990-L.jpg",
    description:
      "A counterintuitive self-help guide arguing that embracing life's limitations leads to genuine happiness.",
  },
  {
    id: 38,
    title: "A Thousand Splendid Suns",
    author: "Khaled Hosseini",
    publishedDate: "22-05-2007",
    pages: 384,
    category: "Historical Fiction",
    genres: ["Historical Fiction", "Drama", "Women's Fiction"],

    price: 499,
    coverimagesrc: "https://covers.openlibrary.org/b/id/8579790-L.jpg",
    description:
      "Two Afghan women from different generations form an unbreakable bond amid decades of war and oppression.",
  },
  {
    id: 39,
    title: "The Immortals of Meluha",
    author: "Amish Tripathi",
    publishedDate: "01-02-2010",
    pages: 415,
    category: "Fantasy",
    genres: ["Mythological Fiction", "Fantasy", "Adventure"],

    price: 399,
    coverimagesrc: "https://covers.openlibrary.org/b/id/11152324-L.jpg",
    description:
      "A Tibetan tribal leader named Shiva is brought to a near-perfect empire and hailed as their prophesied savior.",
  },
  {
    id: 40,
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    publishedDate: "01-04-1997",
    pages: 336,
    price: 299,
    category: "Finance",
    genres: ["Personal Finance", "Financial Literacy", "Self-Help"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/8315603-L.jpg",
    description:
      "Financial literacy lessons contrasting the money mindsets of the author's biological father and his best friend's father.",
  },
  {
    id: 41,
    title: "The Martian",
    author: "Andy Weir",
    publishedDate: "11-02-2014",
    pages: 369,
    category: "Science Fiction",
    genres: ["Science Fiction", "Survival", "Space Adventure"],

    price: 499,
    coverimagesrc: "https://covers.openlibrary.org/b/id/11447888-L.jpg",
    description:
      "Stranded alone on Mars after a dust storm, an astronaut uses ingenuity and science to survive until rescue.",
  },
  {
    id: 42,
    title: "Life of Pi",
    author: "Yann Martel",
    publishedDate: "11-09-2001",
    pages: 319,
    category: "Adventure",
    genres: ["Adventure", "Philosophical Fiction", "Survival"],

    price: 399,
    coverimagesrc: "https://covers.openlibrary.org/b/id/12840573-L.jpg",
    description:
      "After a shipwreck, an Indian boy survives 227 days adrift in the Pacific Ocean on a lifeboat with a Bengal tiger.",
  },
  {
    id: 43,
    title: "Norwegian Wood",
    author: "Haruki Murakami",
    publishedDate: "04-09-1987",
    pages: 296,
    price: 499,
    category: "Romance",
    genres: ["Literary Fiction", "Romance", "Drama"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/2237620-L.jpg",
    description:
      "A nostalgic story of loss, sexuality, and coming of age set in 1960s Tokyo.",
  },
  {
    id: 44,
    title: "Animal Farm",
    author: "George Orwell",
    category: "Fiction",
    genres: ["Political Satire", "Allegory", "Classic"],

    publishedDate: "17-08-1945",
    pages: 112,
    price: 299,
    coverimagesrc: "https://covers.openlibrary.org/b/id/11261770-L.jpg",
    description:
      "A satirical allegory in which farm animals overthrow their human owner, only to face a new tyranny.",
  },
  {
    id: 45,
    title: "The Da Vinci Code",
    author: "Dan Brown",
    publishedDate: "18-03-2003",
    pages: 489,
    price: 499,
    category: "Mystery",
    genres: ["Mystery", "Thriller", "Historical Fiction"],
    coverimagesrc: "https://covers.openlibrary.org/b/id/9255229-L.jpg",
    description:
      "A symbologist and a cryptologist unravel a trail of clues hidden in Leonardo da Vinci's works after a Louvre murder.",
  },
  {
    id: 46,
    title: "Ikigai",
    author: "Héctor García & Francesc Miralles",
    publishedDate: "29-08-2017",
    pages: 208,
    price: 399,
    category: "Self-Help",
    genres: ["Personal Development", "Philosophy", "Lifestyle"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/11300391-L.jpg",
    description:
      "Insights from Okinawa's centenarians on finding purpose, joy, and longevity in everyday life.",
  },
  {
    id: 47,
    title: "The Namesake",
    author: "Jhumpa Lahiri",
    publishedDate: "01-09-2003",
    pages: 291,
    price: 399,
    category: "Fiction",
    genres: ["Literary Fiction", "Cultural Fiction", "Family Drama"],

    coverimagesrc:
      "https://upload.wikimedia.org/wikipedia/en/4/4b/The_Namesake.gif",
    description:
      "A young man born to Bengali immigrants in America struggles with his unusual name and cultural identity.",
  },
  {
    id: 48,
    title: "Clean Code",
    author: "Robert C. Martin",
    publishedDate: "01-08-2008",
    pages: 464,
    price: 499,
    category: "Technology",
    genres: ["Programming", "Software Engineering", "Computer Science"],

    coverimagesrc: "https://covers.openlibrary.org/b/id/8065615-L.jpg",
    description:
      "A software engineering handbook detailing principles and best practices for writing readable, maintainable code.",
  },
  {
    id: 49,
    title: "Zero to One",
    author: "Peter Thiel",
    publishedDate: "16-09-2014",
    pages: 224,
    price: 399,
    category: "Business",
    genres: ["Entrepreneurship", "Business", "Startups"],
    coverimagesrc: "https://covers.openlibrary.org/b/id/9002334-L.jpg",
    description:
      "Notes on startups and how to build companies that create entirely new things rather than copying existing ones.",
  },
];

export default Books;
