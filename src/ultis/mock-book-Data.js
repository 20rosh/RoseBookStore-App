const Books = [
  {
    "id": 1,
    "title": "The God of Small Things",
    "author": "Arundhati Roy",
    "publishedDate": "1997-04-04",
    "pages": 340,
    "coverimagesrc": "https://m.media-amazon.com/images/I/91saO95VziL._AC_UF1000,1000_QL80_.jpg",
    "description": "A story about the childhood experiences of fraternal twins whose lives are destroyed by the 'Love Laws' prevalent in 1960s Kerala, India."
  },
  {
    "id": 2,
    "title": "Atomic Habits",
    "author": "James Clear",
    "publishedDate": "2018-10-16",
    "pages": 320,
    "coverimagesrc": "https://m.media-amazon.com/images/I/817HaeblezL._AC_UF1000,1000_QL80_.jpg",
    "description": "A practical guide on how small, incremental changes in daily routines can compound into remarkable personal and professional results."
  },
  {
    "id": 3,
    "title": "The White Tiger",
    "author": "Aravind Adiga",
    "publishedDate": "2008-04-22",
    "pages": 304,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkiFTjFw6aiDdAXLJYFEHlqF9Fmu0pbYumOTp_uamYRpOA8UVf_EImbOZ_VpFtb91f6hnNUZl007R3wdnt01a2DhCjHIsc1KtUn-91vpcsFw&s=10",
    "description": "A darkly humorous perspective of India's class struggle in a globalized world as told through a retrospective narration from a village boy turned entrepreneur."
  },
  {
    "id": 4,
    "title": "Project Hail Mary",
    "author": "Andy Weir",
    "publishedDate": "2021-05-04",
    "pages": 496,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE1QFEgnfU41LU3WtgKrRDpa3tYRjDxg40TUsyN1fSoKo4MxGX6x25npav-VekewqiYC9Z_iuwoBH47Sod23c4xDPFxupMrTV1ArqjpPas4w&s=10",
    "description": "A lone astronaut wakes up on a spaceship with amnesia and must use science and engineering to save Earth from an extinction-level solar threat."
  },
  {
    "id": 5,
    "title": "Malgudi Days",
    "author": "R. K. Narayan",
    "publishedDate": "1943-01-01",
    "pages": 264,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_8uQ_P3N_seKwiEnlig4fS4m2BreMo7dgU6eu3g9lRwma2jZZySYkQmcHPNq0kFVf55WBrmPIwQw4tO9E0h40PbrknBWLZGVgUVg0cgQI&s=10",
    "description": "A beloved collection of short stories depicting everyday life, humor, and human nature in the fictional South Indian town of Malgudi."
  },
  {
    "id": 6,
    "title": "Dune",
    "author": "Frank Herbert",
    "publishedDate": "1965-08-01",
    "pages": 688,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgV8fNRDQtarJhYQT5vepsIAD1t5eldKQMopmI49xcvmJTLYzxQfu4uGaeShkiXTOFvo00D6h06YoigMo7_xp9ui6BnpCCFDt66gjHfqK2&s=10",
    "description": "Set in the distant future on the desert planet Arrakis, young Paul Atreides navigates politics, religion, and ecology while fighting for control of the universe's most valuable resource."
  },
  {
    "id": 7,
    "title": "Sapiens: A Brief History of Humankind",
    "author": "Yuval Noah Harari",
    "publishedDate": "2011-01-01",
    "pages": 443,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5y6xgVcje6TYXcJ3KbXfwLSUCWQySJPq40kRGygvLeVLa0UNx3Zpmv8I1D5js0hT9fxM1yT2YWca3JWfLCYqbDTTHqNXpCW_pwPfr5mwa&s=10",
    "description": "An exploration of how Homo sapiens evolved from insignificant apes to the dominant species on Earth through cognitive, agricultural, and scientific revolutions."
  },
  {
    "id": 8,
    "title": "Midnight's Children",
    "author": "Salman Rushdie",
    "publishedDate": "1981-04-18",
    "pages": 647,
    "coverimagesrc": "https://m.media-amazon.com/images/I/91N3Zk2rWjL._UF1000,1000_QL80_.jpg",
    "description": "Born at the exact moment India gained independence, Saleem Sinai discovers he possesses telepathic powers connecting him to a thousand other children born at midnight."
  },
  {
    "id": 9,
    "title": "The Alchemist",
    "author": "Paulo Coelho",
    "publishedDate": "1988-01-01",
    "pages": 208,
    "coverimagesrc": "https://m.media-amazon.com/images/I/71+2-t7M35L._AC_UF1000,1000_QL80_.jpg",
    "description": "An Andalusian shepherd boy named Santiago travels from Spain to the Egyptian desert in search of a buried treasure, discovering his personal legend along the way."
  },
  {
    "id": 10,
    "title": "1984",
    "author": "George Orwell",
    "publishedDate": "1949-06-08",
    "pages": 328,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXjG90PHSXPmH1zn3rIT2o1as4pLVIEyybUc1KTtnod_6iLCInu3BkQbsY_GQrOFgyjX-EjAGcfnl-ApJWGU-OyIaXaQ9m4_OBTssv5TZ9&s=10",
    "description": "In a totalitarian superstate ruled by Big Brother, Winston Smith secretly rebels against omnipresent surveillance and historical manipulation."
  },
  {
    "id": 11,
    "title": "The Psychology of Money",
    "author": "Morgan Housel",
    "publishedDate": "2020-09-08",
    "pages": 256,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFqOsIGJ73wVja4RWIGz-KpZsvCZsCZwyqftNJIbGYPC6aKQMNCvM04hoW_8KL555aZqWA7LHeWfwVS0N34kANY8p-0coUskpHB31AJaCx&s=10",
    "description": "Nineteen short stories exploring the strange ways people think about money, demonstrating that financial success relies more on behavior than technical knowledge."
  },
  {
    "id": 12,
    "title": "A Suitable Boy",
    "author": "Vikram Seth",
    "publishedDate": "1993-03-01",
    "pages": 1349,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvHcW6aClfop70Kk2iO0A-5pVyhDdRY2BONBULy_8IZAGCXN7VV5AaZx33dbijTTb2eXY_jmrWfEd4qFiTU-golgirA47y2dbs152SDl12&s=10",
    "description": "Set in newly post-independence India, a mother searches for an appropriate husband for her spirited daughter amidst sweeping political and social changes."
  },
  {
    "id": 13,
    "title": "The Silent Patient",
    "author": "Alex Michaelides",
    "publishedDate": "2019-02-05",
    "pages": 336,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCOLkz9A4w8LPzTZ4IoWM7AEFUYTVGDucwsYyfaumQykyQ94C91ddc9o4fdfQo_E0oISbrjacE5ONAYSc-vjIAxPLTta3Bl9LlejTDQ8HQ&s=10",
    "description": "A famous painter shoots her husband five times and never speaks another word, prompting a criminal psychotherapist to become obsessed with uncovering her motive."
  },
  {
    "id": 14,
    "title": "Wings of Fire",
    "author": "A. P. J. Abdul Kalam",
    "publishedDate": "1999-01-01",
    "pages": 180,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs9XE1W6DJGRhd-Jd0-mvGsdVxJ8nJ-SbquGCpOadZbHPO7dABjnX4dI0-_5TIOrjvZ2UVGtUmMXh1pOcSrnMr7Me1P3Oi0t3_HcN6x9GnRQ&s=10",
    "description": "The inspiring autobiography of India's Missile Man and former President, tracing his journey from a humble childhood in Rameswaram to leading India's space and defense programs."
  },
  {
    "id": 15,
    "title": "The Hobbit",
    "author": "J. R. R. Tolkien",
    "publishedDate": "1937-09-21",
    "pages": 310,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTtz07SMjBXKmz7Yt2miRIpEXdaC5N6SxMaCs75x5R7w6D-oCLpXOaAfyGoOvDqE5QXDdG9XBWQ1Ddf0ySCUwHlrdxzEZ0hCxB-WHXR-YZ&s=10",
    "description": "Home-loving hobbit Bilbo Baggins is swept into an unexpected quest with a company of dwarves to reclaim their mountain treasure from the dragon Smaug."
  },
  {
    "id": 16,
    "title": "Deep Work",
    "author": "Cal Newport",
    "publishedDate": "2016-01-05",
    "pages": 296,
    "coverimagesrc": "https://gyaanstore.com/cdn/shop/files/45_2e2a7539-497a-45e2-9eed-f8d248340b91.png?v=1757578380",
    "description": "Rules and strategies for cultivating intense focus in an increasingly distracted world to master complicated information and produce high-value results."
  },
  {
    "id": 17,
    "title": "Train to Pakistan",
    "author": "Khushwant Singh",
    "publishedDate": "1956-01-01",
    "pages": 181,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdSRWa88Ek1nlDQ-zQUQFt3W-IFWmtJjsPfLxyG-bxl7yWgQjgW_7cWSvMk7zix4e9kOaMQJPLapviNj04M3w4LTiD6UQ0-wA4BCCaOLFk&s=10",
    "description": "A poignant historical novel depicting the human impact of the 1947 Partition of India on a peaceful border village."
  },
  {
    "id": 18,
    "title": "Thinking, Fast and Slow",
    "author": "Daniel Kahneman",
    "publishedDate": "2011-10-25",
    "pages": 499,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp6c47s6TujENI6ge6txzEYzcwjv_kWOVIOluc7yE7pS1mSmG4Sn2LH4o6YI5KS6DcjyIlVkD-PEJfDFI9IfMlz4bDwPWpPdz7OtlUtg&s=10",
    "description": "Nobel laureate Daniel Kahneman breaks down the two systems that drive human thought: fast, intuitive thinking and slow, deliberate reasoning."
  },
  {
    "id": 19,
    "title": "The Palace of Illusions",
    "author": "Chitra Banerjee Divakaruni",
    "publishedDate": "2008-02-12",
    "pages": 360,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ29A6P0HnnBi1jeoyPFbD3rxsa1MrsTcb5ATcO1yBmoYeZroLJREMQ84M5_jABYOuiyy8jj8dHRhm73QOug8qR9BSMFQcZvGXebKivPt0f&s=10",
    "description": "A retelling of the Indian epic Mahabharata from the perspective of Panchaali, offering a deeply personal look at destiny, war, and womanhood."
  },
  {
    "id": 20,
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "publishedDate": "2008-08-01",
    "pages": 464,
    "coverimagesrc": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1ABoHCDy_cf6uFUmwQZCQbA3wh3qbVB1yRJl9qaheW3mvRf4ipM00MucdV9xagcaIBbN0Ykh_BlWobpUtIfgn1YNnPwVx3YDs1D0neNt_kg&s=10",
    "description": "A foundational software engineering handbook filled with principles, patterns, and practices for writing readable, maintainable code."
  }
]


export default Books;