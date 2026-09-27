import fs from "node:fs";
import { MongoClient } from "mongodb";

const BLOG_SLUG =
  "magical-knight-10-10-rapid-blast-2026-a-day-of-chess-competition-community";
const IMAGE_ROOT = "/images/blog/rapid-blast-2026";
const COVER_IMAGE = `${IMAGE_ROOT}/cover-stage.png`;

function loadLocalEnv() {
  const env = {};
  const source = fs.readFileSync(new URL("../.env.local", import.meta.url), "utf8");

  for (const line of source.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;
    env[trimmed.slice(0, separator)] = trimmed.slice(separator + 1);
  }

  return env;
}

function photo(filename, alt) {
  return `<img src="${IMAGE_ROOT}/${filename}" alt="${alt}" loading="lazy" decoding="async" />`;
}

function figure(filename, alt, caption) {
  return `<figure class="blog-photo">
${photo(filename, alt)}
<figcaption>${caption}</figcaption>
</figure>`;
}

function gallery(items, caption) {
  return `<figure class="blog-gallery">
<div class="blog-image-grid">
${items.map(({ filename, alt }) => photo(filename, alt)).join("\n")}
</div>
<figcaption>${caption}</figcaption>
</figure>`;
}

function marked(id, html) {
  return `\n<!-- rapid-blast-media:${id} -->\n${html}\n<!-- /rapid-blast-media -->\n`;
}

function insertAfterHeading(content, heading, block) {
  const anchor = `<h2>${heading}</h2>`;
  if (!content.includes(anchor)) {
    throw new Error(`Could not find heading: ${heading}`);
  }
  return content.replace(anchor, `${anchor}${block}`);
}

function insertBeforeHeading(content, heading, block) {
  const anchor = `<h2>${heading}</h2>`;
  if (!content.includes(anchor)) {
    throw new Error(`Could not find heading: ${heading}`);
  }
  return content.replace(anchor, `${block}${anchor}`);
}

function addArticleMedia(originalContent) {
  let content = originalContent
    .replace(/\s*<!-- rapid-blast-media:[\s\S]*?<!-- \/rapid-blast-media -->\s*/g, "\n\n")
    .replace(/\s*<hr\s*\/?\s*>\s*/gi, "\n\n");

  content = insertAfterHeading(
    content,
    "ஒரு Tournament மட்டும் அல்ல… ஒரு பெரிய Chess Celebration!",
    marked(
      "opening-hall",
      figure(
        "01-tournament-hall.jpeg",
        "Players competing inside the Co-Operative Cultural Hall in Kilinochchi",
        "The Co-Operative Cultural Hall filled with players for the 10+10 Rapid Blast."
      )
    )
  );

  content = insertAfterHeading(
    content,
    "♟️ ஒரு நாளின் ஆரம்பம்… ஒரு பெரிய Chess Journey",
    marked(
      "event-opening",
      figure(
        "36-event-stage-and-hall.jpeg",
        "The Rapid Blast stage and tournament hall at the start of the event",
        "The stage was ready as players gathered for the opening rounds."
      )
    )
  );

  content = insertAfterHeading(
    content,
    "🏟️ Kilinochchi Co-Operative Cultural Hall – A Hall Full of Chess",
    marked(
      "hall-games",
      gallery(
        [
          {
            filename: "29-tournament-gameplay-01.jpeg",
            alt: "Players concentrating during a Rapid Blast round",
          },
          {
            filename: "31-tournament-gameplay-02.jpeg",
            alt: "Tournament games in progress across the hall",
          },
        ],
        "Concentration across the boards as the rapid rounds progressed."
      )
    )
  );

  content = insertAfterHeading(
    content,
    "🏆 Tournament Categories",
    marked(
      "category-prizes",
      gallery(
        [
          {
            filename: "02-trophies-at-event-banner.jpeg",
            alt: "Rapid Blast trophies displayed beside the event banner",
          },
          {
            filename: "03-awards-stage.jpeg",
            alt: "Awards stage prepared with trophies for the tournament categories",
          },
        ],
        "Trophies prepared for the tournament's age, gender and overall categories."
      )
    )
  );

  content = insertAfterHeading(
    content,
    "🔥 The Overall Battle – Tournament-ன் Top Performers",
    marked(
      "overall-game",
      figure(
        "37-open-player-at-board-02.jpeg",
        "An open-category player considering his move during the Rapid Blast",
        "Every point in the overall ranking was earned over the board."
      )
    )
  );

  const overallAwards = Array.from({ length: 15 }, (_, index) => {
    const photoNumber = String(index + 5).padStart(2, "0");
    const awardNumber = String(index + 1).padStart(2, "0");
    return {
      filename: `${photoNumber}-overall-awards-${awardNumber}.jpeg`,
      alt: `Overall awards presentation at the Magical Knight 10+10 Rapid Blast, photo ${index + 1}`,
    };
  });

  content = insertBeforeHeading(
    content,
    "♟️ UNDER 7 BOYS – Young Minds, Big Moves",
    marked(
      "overall-awards",
      gallery(
        overallAwards,
        "Top performers receiving their trophies, medals and certificates during the overall awards ceremony."
      )
    )
  );

  const categoryPhotos = [
    {
      heading: "♟️ UNDER 7 BOYS – Young Minds, Big Moves",
      filename: "20-under-7-boys-award.jpeg",
      alt: "Under 7 Boys award presentation",
      caption: "Under 7 Boys award presentation.",
    },
    {
      heading: "👑 UNDER 7 GIRLS – A Beautiful Start to the Chess Journey",
      filename: "22-under-7-girls-award.jpeg",
      alt: "Under 7 Girls award presentation",
      caption: "Under 7 Girls award presentation.",
    },
    {
      heading: "♟️ UNDER 8 BOYS – The Next Generation Takes the Board",
      filename: "21-under-8-boys-award.jpeg",
      alt: "Under 8 Boys award presentation",
      caption: "Under 8 Boys award presentation.",
    },
    {
      heading: "👑 UNDER 8 GIRLS – Young Talent on Display",
      filename: "23-under-8-girls-award.jpeg",
      alt: "Under 8 Girls award presentation",
      caption: "Under 8 Girls award presentation.",
    },
    {
      heading: "🏆 UNDER 10 BOYS – A Highly Competitive Category",
      filename: "24-under-10-boys-award.jpeg",
      alt: "Under 10 Boys award presentation",
      caption: "Under 10 Boys award presentation.",
    },
    {
      heading: "👑 UNDER 10 GIRLS – A Strong Performance by Young Players",
      filename: "27-under-10-girls-award.jpeg",
      alt: "Under 10 Girls award presentation",
      caption: "Under 10 Girls award presentation.",
    },
    {
      heading: "♟️ UNDER 12 BOYS – Experience, Patience &amp; Strategy",
      filename: "25-under-12-boys-award.jpeg",
      alt: "Under 12 Boys award presentation",
      caption: "Under 12 Boys award presentation.",
    },
    {
      heading: "👑 UNDER 12 GIRLS – Determination on Every Board",
      filename: "28-under-12-girls-award.jpeg",
      alt: "Under 12 Girls award presentation",
      caption: "Under 12 Girls award presentation.",
    },
    {
      heading: "🏆 UNDER 14 BOYS – The Battle Gets Stronger",
      filename: "26-under-14-boys-award.jpeg",
      alt: "Under 14 Boys award presentation",
      caption: "Under 14 Boys award presentation.",
    },
    {
      heading: "👑 UNDER 14 GIRLS – A Memorable Finish",
      filename: "32-under-14-girls-award.jpeg",
      alt: "Under 14 Girls award presentation",
      caption: "Under 14 Girls award presentation.",
    },
  ];

  for (const category of categoryPhotos) {
    content = insertAfterHeading(
      content,
      category.heading,
      marked(
        category.filename.replace(/\.jpeg$/, ""),
        figure(category.filename, category.alt, category.caption)
      )
    );
  }

  content = insertAfterHeading(
    content,
    "❤️ MKCA Community – Behind the Tournament",
    marked(
      "organizing-team",
      figure(
        "04-organizing-team.jpeg",
        "The Magical Knight Chess Academy organizing team",
        "The organizing team behind the Magical Knight 10+10 Rapid Blast."
      )
    )
  );

  content = insertAfterHeading(
    content,
    "👨‍👩‍👧 Every Player Has a Story Behind Them",
    marked(
      "player-stories",
      gallery(
        [
          {
            filename: "33-young-player-at-board.jpeg",
            alt: "A young player thinking carefully over the chessboard",
          },
          {
            filename: "34-open-player-at-board-01.jpeg",
            alt: "An open-category player focused on his game",
          },
          {
            filename: "35-young-girl-at-board.jpeg",
            alt: "A young girl competing during the tournament",
          },
        ],
        "Different ages, different positions, and one shared passion for chess."
      )
    )
  );

  content = insertAfterHeading(
    content,
    "📸 Tournament Memories – Captured Forever",
    marked(
      "tournament-memories",
      gallery(
        [
          {
            filename: "30-trophy-display.jpeg",
            alt: "Championship trophies and medals displayed together",
          },
          {
            filename: "38-championship-trophies.jpeg",
            alt: "Rapid Blast championship trophies under the event lights",
          },
        ],
        "Trophies and medals that marked a memorable day of competition."
      )
    )
  );

  const imageCount = (content.match(/<img\b/gi) || []).length;
  const dividerCount = (content.match(/<hr\s*\/?\s*>/gi) || []).length;

  if (imageCount !== 38) {
    throw new Error(`Expected 38 inline images, found ${imageCount}`);
  }
  if (dividerCount !== 0) {
    throw new Error(`Expected no <hr> elements, found ${dividerCount}`);
  }

  return content;
}

async function updateBlog() {
  const { MONGODB_URI } = loadLocalEnv();
  if (!MONGODB_URI) throw new Error("MONGODB_URI is missing from .env.local");

  const client = await MongoClient.connect(MONGODB_URI);

  try {
    const collection = client.db().collection("blogs");
    const blog = await collection.findOne({ slug: BLOG_SLUG });
    if (!blog) throw new Error(`Blog not found: ${BLOG_SLUG}`);

    const content = addArticleMedia(blog.content);
    const updatedAt = new Date().toISOString();
    await collection.updateOne(
      { _id: blog._id },
      { $set: { content, image: COVER_IMAGE, updatedAt } }
    );

    console.log(
      JSON.stringify(
        {
          slug: BLOG_SLUG,
          cover: COVER_IMAGE,
          inlineImages: (content.match(/<img\b/gi) || []).length,
          horizontalRules: (content.match(/<hr\s*\/?\s*>/gi) || []).length,
          updatedAt,
        },
        null,
        2
      )
    );
  } finally {
    await client.close();
  }
}

updateBlog().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
