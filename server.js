import express from "express";

const app = express();
app.set("view engine", "ejs");
const PORT = process.env.PORT || 3000;

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    console.log(`[VIDEO GAME LOG] ${req.method} ${req.path}`);
    next();
});

app.use(express.static("public"));

function headerAnnouncement(req, res, next) {
    res.locals.announcement =
        "The Game Awards 2026 are coming up! Vote by December 9th!";

    next();
}

app.use(headerAnnouncement);

const completed = [
    {
        id: 1,
        title: "Halo 2",
        developer: "Bungie",
        releaseYear: "2004",
        image: "/images/halo2.jpg"
    },
    {
        id: 2,
        title: "Destiny 2",
        developer: "Bungie",
        releaseYear: "2017",
        image: "/images/destiny2.jpg"
    },
    {
        id: 3,
        title: "Minecraft",
        developer: "Mojang Studios",
        releaseYear: "2011",
        image: "/images/minecraft.jpg"
    },
    {
        id: 4,
        title: "Diablo IV",
        developer: "Blizzard Entertainment",
        releaseYear: "2023",
        image: "/images/diabloiv.jpg"
    },
    {
        id: 5,
        title: "Lego Lord of the Rings",
        developer: "Traveller's Tales",
        releaseYear: "2012",
        image: "/images/legolotr.jpg"
    },
    {
        title: "Forza Horizon 6",
        developer: "Playground Games",
        releaseYear: "2026",
        image: "/images/forzahorizon6.jpg"
    }
];

app.get("/api/games", (req, res) => {
    res.json(completed);
});

app.get("/", (req, res) => {
    res.render("home", {
        pageTitle: "Video Game Log",
        projectMessage:
            "Welcome to the Video Game Log. This is the place to track your gaming journey.",
        activePage: "home"
    });
});

app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "About my Video Game Log Project",
        projectMessage:
            "I chose this as my project because I wanted a place to track my gaming journey. I was inspired by letterboxd, a similar app for tracking movies. I wanted to create something like that for video games.",
        activePage: "about"
    });
});

app.get("/finished", (req, res) => {
    res.render("finished", {
        pageTitle: "Completed Games",
        completed: completed,
        activePage: "finished"
    });
});

app.get("/toplay", (req, res) => {
    res.send("List of games you want to play.");
});

app.get("/top5", (req, res) => {
    res.send(`
        <link rel="stylesheet" href="/css/styles.css">

        <h1>Top 5 Favorite Games</h1>
        
        <p>This is a user created list of their top 5 favorite games.</p>

        <ul>
            <li>1. Number 1 game</li>
            <li>2. Number 2 game</li>
            <li>3. Number 3 game</li>
            <li>4. Number 4 game</li>
            <li>5. Number 5 game</li>
        </ul>
    `);
});

app.get("/game-review", (req, res) => {
    res.render("game-review", {
        pageTitle: "Video Game Log Review Form",
        projectMessage:
            "Complete the form to submit a review.",
        activePage: "game-review"
    });
});

app.post("/game-review", (req, res) => {
    const game = req.body.game;
    const rating = req.body.rating;
    const review = req.body.review;

    if (
        typeof game !== "string" ||
        typeof rating !== "string" ||
        typeof review !== "string" ||
        !game.trim() ||
        !rating.trim() ||
        !review.trim()
    ) {
        return res.status(400).send(
            "Please complete all required fields."
        );
    }

    console.log("New Game Review submitted.");
    console.log("Game:", game);
    console.log("Rating:", rating);
    
    res.send(`
        <h1>Review Submitted</h1>
        
        <p>Thank you for reviewing ${escapeHTML(game)}!</p>
        
        <p>
            You rated it ${escapeHTML(rating)}.
        </p>
        
        <a href="/game-review">Review another game</a>
        `);
});

app.use((req, res) => {
  res.status(404).render("404", {
    pageTitle: "Page Not Found"
  });
});

app.use((err, req, res, next) => {
    console.error("[Application Error]", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("500", {
        pageTitle: "Something Went Wrong"
    });
});

app.listen(PORT, () => {
    console.log('Video Game Log server running at http://localhost:${PORT}');
});