import type { Project } from "./types";

/**
 * Portfolio content, translated and edited from draft_portfolio.zip.
 * Image `file` values are the filenames from each draft's image guide (no extension).
 * To replace a placeholder, save the real image as public/images/<file>.webp (or .jpg / .png).
 * Note: the draft's "image_integrage_new_feature_10" was normalised to "image_integrate_new_feature_10".
 */
const komoverse = "Komoverse";
const indie = "Independent (freelance)";

export const projects: Project[] = [
  {
    slug: "easycoding",
    title: "Unity C# Game Development: Fundamentals to Monetization",
    subtitle: "EasyCoding — Course Instructor & Curriculum Developer",
    cover: {
      file: "image_easycoding_1",
      guide: "Course thumbnail, Whack-a-Mole gameplay, Unity 6 Editor, AdMob setup",
    },
    meta: [
      { label: "Role", value: "Course Instructor & Curriculum Developer" },
      { label: "Client", value: "EasyCoding" },
      { label: "Period", value: "Mid 2026 – December 2026" },
      { label: "Platform", value: "Android (Build Target)" },
      { label: "Team", value: "Solo Instructor & Developer" },
      { label: "Focus", value: "Curriculum design, Unity 6 & C# instruction, 2D game architecture and AdMob monetization" },
    ],
    link: { label: "Course Page", url: "https://easycoding.id/kelas/unity-game-development" },
    overview: [
      "Unity C# Game Development: Fundamentals to Monetization is a comprehensive, beginner-friendly video training course designed to guide aspiring developers from zero experience to building and monetizing a complete 2D Android game. Starting with C# programming fundamentals and Object-Oriented Programming (OOP), students progress through core Unity 6 engine workflows and apply their knowledge by creating a full 2D Whack-a-Mole game featuring scoring, local leaderboards, animations, audio, and Google AdMob integration.",
    ],
    responsibilities: [
      "Designed a structured end-to-end curriculum covering C# fundamentals, Unity 6 workflows, and mobile game monetization",
      "Built a complete 2D Whack-a-Mole Android game project as the course capstone, structured with clean modular managers",
      "Recorded, demonstrated, and explained practical workflows including IDE setup (JetBrains Rider), UI animation, audio scripting, and AI-assisted learning tools",
      "Implemented and taught Google AdMob integration covering Banner, Interstitial, and Rewarded Ads (Watch Ads to Revive)",
      "Demonstrated real-world post-production practices including gameplay polish, frequency capping, and debugging sessions",
    ],
    blocks: [
      {
        heading: "Curriculum & Core Fundamentals",
        images: [{ file: "image_easycoding_2", guide: "Preview course video" }],
        body: [
          "The course is structured so complete beginners with no prior game development experience can build a solid technical foundation before diving into full game production. Learners begin with an overview of the game industry, 2D vs 3D development, Unity Hub and Unity 6 installation, and IDE comparison before setting up JetBrains Rider and introducing AI tools into their workflow.",
          "From there, students learn essential C# programming concepts—variables, data types, operators, conditionals, loops, collections (Array, List, Dictionary), methods, access modifiers, static/constant variables, and basic OOP—followed by core Unity Engine systems including GameObjects, Components, Transforms, Prefabs, ScriptableObjects, lifecycle methods, collision detection, raycasting, and multi-platform input handling.",
        ],
        tech: ["Unity 6", "C#", "JetBrains Rider", "Visual Studio Code", "AI Tools"],
      },
      {
        heading: "Hands-On Project: 2D Whack-a-Mole Game",
        images: [
          {
            file: "image_easycoding_3",
            guide: "Whack-a-Mole arena, main menu, pause and game over windows, local leaderboard",
          },
        ],
        body: [
          "To bridge theory and practice, the second half of the course centers on building a playable 2D Whack-a-Mole game targeting Android. The project emphasizes a structured framework, responsive UI design across resolutions, visual/audio feedback, and polished menu transitions.",
          "Students walk through every stage of production—from setting up the arena, prefabs, and random spawn logic to creating interactive obstacles (bombs triggering game over), timers, local high scores, and a local leaderboard window.",
        ],
        tech: ["Unity 6", "TextMeshPro", "DOTween", "Unity Animator", "Audio Source & Listener"],
        lists: [
          {
            title: "Technical",
            items: [
              "Implemented a lightweight core framework consisting of GameManager, SaveManager, and UIManager to keep game state, data persistence, and screen transitions cleanly separated.",
              "Built mole and bomb obstacle prefabs with randomized show-and-hide spawning logic, hit detection, and game over sequences.",
              "Designed responsive UI screens (Main Menu, Gameplay, Pause with Restart, Game Over, and High Score/Leaderboard windows) using Unity Canvas and TextMeshPro.",
              "Combined DOTween and Unity Animator for smooth popup animations and fade-in/fade-out menu transitions, explaining when to use each tool.",
              "Integrated BGM and SFX playback controlled via script, including volume control and spawn/hit sound effects.",
              "Saved high scores and leaderboard entries locally on the device.",
            ],
          },
        ],
      },
      {
        heading: "Monetization with Google AdMob",
        body: [
          "A key goal of the course is helping students understand the fundamentals of mobile game monetization and ad ethics. The project integrates Google Mobile Ads (AdMob) from account registration and dashboard configuration through Unity SDK implementation and Android testing.",
        ],
        tech: ["Google AdMob", "Google Mobile Ads Plugin", "Android Build Pipeline"],
        lists: [
          {
            title: "Technical",
            items: [
              "Guided students through creating an AdMob account, setting up Ads IDs and tester devices, and distinguishing between Test Ads IDs and Real Ads IDs inside Unity.",
              "Implemented Banner Ads, Interstitial Ads, and Rewarded Video Ads (Watch Ads to Revive).",
              "Added an Ads Frequency Capping system to maintain a fair player experience while monetizing.",
            ],
          },
        ],
      },
      {
        heading: "Polish, Improvements & Bug Fixing",
        body: [
          "Rather than stopping at a working prototype, the course dedicates a final module to iterative polish and practical debugging. Students add VFX and score feedback, refine the game over sequence and popup transitions, and walk through real bug fixes covering UI screen show/hide logic, score submission issues, and hit-hole detection bugs before completing the final project review.",
        ],
        lists: [
          {
            title: "Target Audience & Outcomes",
            items: [
              "Designed for beginners, students, junior programmers, and aspiring indie developers who want a complete, monetized Android game in their starting portfolio.",
              "By the end of the course, learners understand C# OOP fundamentals, Unity 6 2D development, responsive UI/UX, audio/animation scripting, and Google AdMob monetization—with no prior game development experience required.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "kuliner-nusantara",
    title: "Kuliner Nusantara",
    subtitle: "Triple-match mobile game with a recipe-collection meta layer",
    cover: { file: "image_kuliner_nusantara_1", guide: "Home page, gameplay, recipe book, share recipe, shop voucher, leaderboard" },
    meta: [
      { label: "Role", value: "Game Developer" }, { label: "Studio", value: komoverse },
      { label: "Period", value: "April 2026 – August 2026" }, { label: "Platform", value: "Android" },
      { label: "Focus", value: "Meta feature implementation, SDK integration and ads monetization" },
    ],
    link: { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.Komoverse.AsahTiga" },
    overview: [
      "Kuliner Nusantara is a triple-match game built from a template project developed by Watermelon. Our task was to reskin it, add new features, and integrate APIs for the company’s business needs.",
      "The game is a platform for selling shopping vouchers from one of the largest retailers in Indonesia, and is also monetized through ads and in-app purchases.",
    ],
    responsibilities: [
      "Added a Recipe Book meta feature to the reskinned legacy project",
      "Integrated the company’s backend business API",
      "Integrated the leaderboard API",
      "Integrated ads monetization with the LevelPlay SDK",
      "Implemented UI/UX according to the Figma designs",
      "Implemented event tracking based on the tracking document",
    ],
    blocks: [
      { heading: "Working with a legacy template",
        images: [{ file: "image_kuliner_nusantara_2", guide: "Original triple-match template from Watermelon" }],
        body: ["The project is based on a triple-match template available on the Unity Asset Store. My responsibility was to add features without breaking Watermelon’s existing code. The main challenge was understanding the legacy code structure and how its systems work."] },
      { heading: "Recipe Book",
        images: [{ file: "image_kuliner_nusantara_3", guide: "Recipe Book and Share Recipe screens" }],
        body: [
          "The Recipe Book is a meta feature that adds progression and extra rewards beyond the core gameplay. Each completed level unlocks a new entry, and completing an entire area milestone rewards the player with coins. The collection features authentic Indonesian recipes such as Gudeg, Sate Ayam and Rawon, adding cultural value and a strong motivation to collect and progress.",
          "Players can also share their recipe progress with friends, encouraging others to download and play the game.",
          "Combining collection mechanics with cultural storytelling supports long-term engagement and gives players a reason to discover the full diversity of Indonesian cuisine.",
        ],
        tech: ["Cloudflare", "Addressables", "UnityWebRequest", "Cursor AI"],
        lists: [{ title: "Technical", items: [
          "Created a spreadsheet database that game designers can edit directly; its content is downloaded into the Unity Editor.",
          "Built a ScriptableObject meta config holding the recipe name, recipe detail and unlock level.",
          "Built an internal developer tool that downloads the spreadsheet content and saves it to the meta config.",
          "With around 200 recipes, each with its own image, bundling the images in the build would greatly increase build size. I used Addressables to package the meta images as asset bundles.",
          "When building the APK or AAB, the project generates asset bundles containing all meta images, which I upload manually to a Cloudflare server.",
          "According to GDD, the Recipe Book unlocks after the player completes level 7.",
          "From the first level, the game downloads 20 meta asset bundles. After each completed level it checks whether those 20 bundles exist on the device and downloads them if they do not.",
          "After every 5 completed levels, the game checks for and downloads the next 20 bundles. This interval is configurable.",
          "The download and asset-check systems were written with Cursor AI as code support. I reviewed the code to keep it consistent with the project structure and free of bugs.",
        ] }] },
      { heading: "Company business API",
        body: ["The game exists to sell vouchers for one of the largest retailers in Indonesia. The company already owned the API for selling vouchers, so I was responsible for integrating it into the game."],
        tech: ["UnityWebRequest"] },
      { heading: "Leaderboard",
        body: ["I worked with the game designer and a backend developer to design the leaderboard and reward systems. The leaderboard is based on one from an existing company project and runs on the backend."],
        tech: ["UnityWebRequest"] },
      { heading: "LevelPlay ads monetization",
        body: ["The game is monetized through ads using the LevelPlay platform. I set up ad mediation for AdMob, Pangle, Meta, IronSource and Unity Ads under LevelPlay, and integrated it into the game."],
        tech: ["LevelPlay"] },
      { heading: "Firebase tracking",
        body: ["I worked with a data analyst on event tracking. The analyst prepared the tracking document first, and I implemented the events from it using the Firebase Analytics plugin."],
        tech: ["Firebase Analytics"] },
    ],
  },
  {
    slug: "juragan-parkir",
    title: "Juragan Parkir",
    subtitle: "Parking-lot puzzle game with a car-collection meta layer",
    cover: { file: "image_juragan_parkir_1", guide: "Gameplay and meta feature" },
    meta: [
      { label: "Role", value: "Game Developer" }, { label: "Studio", value: komoverse },
      { label: "Period", value: "March 2026 – April 2026" }, { label: "Platform", value: "Android" },
      { label: "Team", value: "2-person dev team" },
      { label: "Focus", value: "Meta feature implementation, tracking and ads monetization" },
    ],
    link: { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.Komoverse.JuraganParkir" },
    overview: [
      "Juragan Parkir is a puzzle game about clearing a parking lot. Players must get parked vehicles out, with a twist: other parked vehicles have to be moved out of the way one by one before the target vehicle can leave.",
      "My work on this project covered the meta feature, ads monetization, event tracking and asset reskinning.",
    ],
    responsibilities: [
      "Added a meta feature to the reskinned legacy project",
      "Integrated ads monetization with the LevelPlay SDK",
      "Implemented UI/UX according to the Figma designs",
      "Implemented event tracking based on the tracking document",
    ],
    blocks: [
      { heading: "Working with a legacy template",
        images: [{ file: "image_juragan_parkir_2", guide: "Original Park Inc. template from Watermelon" }],
        body: ["The project is based on a parking-management template available on the Unity Asset Store. My responsibility was to add features without breaking Watermelon’s existing code. The main challenge was understanding the legacy code structure and how its systems work."] },
      { heading: "Parking Lot meta feature",
        images: [{ file: "image_juragan_parkir_3", guide: "Parking lot meta screen" }],
        body: ["The meta feature is about collecting parked cars in a parking lot. Players earn a parked car for every completed level, and receive a reward once every parking slot is full."],
        lists: [{ title: "Technical", items: [
          "Placed the gameplay scene and the meta scene in the same area at different positions, and used the camera to switch between them.",
          "Built a grid in the meta scene from a Vector2 array to randomly choose where the next car parks.",
          "Because the parking-lot size changes with game design requests, I built a Meta Editor with ScriptableObjects to adjust it.",
          "After a level is finished, the camera moves to focus on the parking lot (the meta scene).",
          "The meta system randomly chooses an empty slot and spawns a car.",
          "Built an animation sequence in which the car spawns near the parking area and drives into its slot.",
          "Spawned cars persist throughout the player’s progress.",
          "On game launch, previously parked cars are spawned instantly behind the camera, without the animation sequence.",
        ] }] },
      { heading: "LevelPlay ads monetization",
        body: ["The game is monetized through ads using the LevelPlay platform. I set up ad mediation for AdMob, Pangle, Meta, IronSource and Unity Ads under LevelPlay, and integrated it into the game."],
        tech: ["LevelPlay"] },
      { heading: "Firebase tracking",
        body: ["I worked with a data analyst on event tracking. The analyst prepared the tracking document first, and I implemented the events from it using the Firebase Analytics plugin."],
        tech: ["Firebase Analytics"] },
    ],
  },
  {
    slug: "ui-ux-revamp",
    title: "UI/UX Revamp",
    subtitle: "Client project · Unscrew and Bird Sort",
    cover: { file: "image_ui_ux_revamp_1", guide: "Unscrew and Bird Sort" },
    meta: [
      { label: "Role", value: "Game Developer" }, { label: "Studio", value: indie },
      { label: "Period", value: "2025 – 2026" }, { label: "Platform", value: "Android" },
      { label: "Team", value: "Solo" }, { label: "Focus", value: "UI/UX revamp" },
    ],
    link: { label: "Fiverr", url: "https://www.fiverr.com/s/7jjBoLe" },
    overview: [
      "A selection of UI/UX revamp work done at client request. I created the assets with Photopea combined with AI generators (ChatGPT, Gemini and Meta AI).",
      "The main goal of each revamp was to improve the visual style and keep the UI consistent with the premise of the gameplay.",
    ],
    responsibilities: ["Revamped the UI/UX of client games", "Improved the UI style and kept it consistent with the gameplay premise"],
    blocks: [
      { heading: "Unscrew",
        images: [{ file: "image_ui_ux_revamp_2", guide: "Unscrew" }],
        body: ["The client’s game offers rewardable, exclusive, downloadable image content for adult players. Retention had started to drop and he asked me to help. After analyzing the game, I found that one problem was a UI art style that did not match the game’s content, so I revamped it."],
        tech: ["Photopea", "ChatGPT", "Gemini", "Meta AI"],
        lists: [{ title: "Process", items: [
          "Because of the game’s adult-oriented content, I chose a Miami-style art direction, drawn from a major crime video game.",
          "I took screenshots of every game scene and asked three AI tools to generate inspiration based on that art-style reference.",
          "I then chose the strongest result, or combined elements of all three.",
          "From the AI output, I cropped the elements I wanted to use as asset references.",
          "I asked the AI again to produce the final assets from those cropped references.",
          "Finally, I downloaded the assets and implemented them in Unity.",
        ] }] },
      { heading: "Bird Sort",
        images: [
          { file: "image_ui_ux_revamp_3", guide: "Bird Sort" },
          { file: "image_ui_ux_revamp_4", guide: "Reference game main menu next to the Bird Sort main menu" },
        ],
        body: ["The client wanted the UI of his game revamped to follow a reference game."],
        tech: ["Photopea", "ChatGPT"],
        lists: [{ title: "Process", items: [
          "Used ChatGPT to generate colour palette inspiration for the client’s game.",
          "Built a mockup in Photopea based on the reference.",
          "Created the assets from the mockup and implemented them in Unity.",
        ] }] },
    ],
  },
  {
    slug: "integrate-new-feature",
    title: "Integrate New Feature",
    subtitle: "Client project · Unscrew and Bird Sort",
    cover: { file: "image_integrate_new_feature_1", guide: "Unscrew download feature, special level, Bird Sort local leaderboard, Bird Sort level streak" },
    meta: [
      { label: "Role", value: "Game Developer" }, { label: "Studio", value: indie },
      { label: "Period", value: "2025 – 2026" }, { label: "Platform", value: "Android" },
      { label: "Team", value: "Solo" }, { label: "Focus", value: "Integrating new features" },
    ],
    link: { label: "Order now", url: "https://www.fiverr.com/s/9ddDz5a" },
    overview: ["Additional features built on top of existing client projects, at the client’s request."],
    responsibilities: ["Integrated new features based on client requests", "Made sure each feature did not break the existing code"],
    blocks: [
      { heading: "Unscrew: image gallery",
        images: [
          { file: "image_integrate_new_feature_2", guide: "Unscrew gallery menu and image download" },
          { file: "image_integrate_new_feature_3", guide: "GitHub structure, wallpaper config and download script" },
        ],
        body: ["Each completed level gives the player a new image, which they can find in a gallery menu. Players can also download any image and save it to their device gallery."],
        tech: ["GitHub", "UnityWebRequest", "Native Gallery"],
        lists: [{ title: "Technical", items: [
          "When the player opens the gallery popup, the system checks two kinds of images the player has earned: special-level images and regular-level images.",
          "First, it checks all levels the player has passed and whether each special-level image has been claimed. Claimed images show their thumbnail in the gallery.",
          "Second, it checks all passed levels and shows thumbnails based on the levels the player has completed.",
          "The player selects an image and taps the download button. The system uses UnityWebRequest to download the image from GitHub.",
          "Once the download succeeds, the image is saved to the device using the third-party plugin Native Gallery.",
        ] }] },
      { heading: "Unscrew: special levels",
        images: [
          { file: "image_integrate_new_feature_4", guide: "Special level offer, special level gameplay, special level gallery" },
          { file: "image_integrate_new_feature_5", guide: "Special level config, offer code, eligibility check, loading special levels in the menu" },
        ],
        body: ["The game offers special levels to players. To play one, the player spends coins or watches an ad. If the player skips the offer or loses, the level is saved on the device and can be played later from the special-level gallery."],
        tech: ["Google AdMob"],
        lists: [{ title: "Technical", items: [
          "Created special levels by duplicating and renaming existing regular levels.",
          "Built a Special Level Config that defines the eligible level, the image reward and the play cost.",
          "When the player’s level progress reaches an eligible level, the player receives a special-level offer.",
          "The player chooses to skip the offer, or to play it by spending the cost or watching an ad.",
          "If the player skips or loses the special level, it is saved to the special-level gallery.",
          "The player can open the gallery and play the special level at any time.",
          "The gallery only shows special levels the player has not yet played.",
        ] }] },
      { heading: "Bird Sort: leaderboard",
        images: [
          { file: "image_integrate_new_feature_6", guide: "Bird Sort leaderboard menu" },
          { file: "image_integrate_new_feature_7", guide: "Leaderboard editor and bot editor" },
        ],
        body: ["The reference game has a leaderboard, so the client wanted one in his own game. It includes weekly, world and country boards. The feature is a gimmick: all progress runs on the local device and the opponents are bots."],
        lists: [{ title: "Technical", items: [
          "Built a leaderboard editor to store the weekly leaderboard config, including reward config (rank, reward type, trophies and reward amount) and country-based leaderboard config.",
          "Built bot opponents that replicate real players. Each bot has a name, profile picture, levels played, level score and country.",
          "Built a bot editor to adjust bot behaviour.",
          "Built a leaderboard manager that runs the leaderboard rules and the bot behaviour.",
          "The weekly leaderboard runs every week. When the week ends, players receive a reward if they reach a rank defined in the weekly leaderboard editor.",
          "The world leaderboard competes against global opponents, and the country leaderboard against players from the same country.",
          "Everything runs on the local device while replicating an online leaderboard.",
        ] }] },
      { heading: "Bird Sort: level streak",
        images: [
          { file: "image_integrate_new_feature_8", guide: "Level streak feature" },
          { file: "image_integrate_new_feature_9", guide: "Level streak editor" },
        ],
        body: ["Level streak is a milestone reward system. Each completed level earns streak points, each milestone has a requirement for its reward, and completing levels also upgrades the player’s streak multiplier."],
        lists: [{ title: "Technical", items: [
          "Built a level streak config to adjust point amounts, multiplier values and milestone reward data (reward type, reward amount and milestone requirement). I also added a random button that generates all of these values.",
          "Each completed level earns streak points based on the config, and the streak multiplier upgrades automatically.",
          "Streak points are multiplied by the current multiplier value.",
          "When the player’s streak points reach a milestone, the player receives the reward.",
        ] }] },
    ],
    review: { heading: "Client review (Unscrew, via Fiverr)", image: { file: "image_integrate_new_feature_10", guide: "Client review comment for Unscrew" } },
  },
  {
    slug: "smart-ads",
    title: "Implementation Smart Ads",
    subtitle: "Client project · Balancing ad revenue and player experience",
    cover: { file: "image_implementation_smart_ads_1", guide: "Smart ads thumbnail from Fiverr" },
    meta: [
      { label: "Role", value: "Game Developer" }, { label: "Studio", value: indie },
      { label: "Period", value: "2026" }, { label: "Platform", value: "Android" },
      { label: "Team", value: "Solo" }, { label: "Focus", value: "Smart ads implementation" },
    ],
    link: { label: "Order now", url: "https://www.fiverr.com/s/r33BRGx" },
    overview: ["Smart ads logic implemented in a client’s game to balance ad monetization with the player’s experience."],
    responsibilities: ["Integrated smart ads into the client’s game without breaking the main code", "Kept ad monetization and player experience in balance"],
    blocks: [
      { heading: "Ad delivery rules",
        lists: [
          { title: "Technical", items: [
            "Interstitial start level: 10",
            "Interstitial frequency: every 5 levels",
            "App Open ads: every 5 returns from background",
            "Protection rule: after a Rewarded or App Open ad, interstitials are blocked for 180 seconds",
          ] },
          { title: "Why this structure works", items: [
            "Less interruption: interstitials appear less often, and only after meaningful progress.",
            "No back-to-back ads: after a Rewarded or App Open ad, interstitials are blocked for 180 seconds to avoid frustration.",
            "Rewarded ads stay fully player-controlled: players choose to tap Rewarded buttons to receive benefits. Even when Google shows multi-card creatives (1 of 3), it does not feel forced because the player already chose to watch.",
            "Balanced UX and monetization: the setup reduces negative feedback while maintaining stable revenue performance.",
          ] },
        ] },
    ],
    review: { heading: "Client review (via Fiverr)", image: { file: "image_implementation_smart_ads_2", guide: "Client review" } },
  },
  {
    slug: "interactive-video-game",
    title: "Interactive Video Game",
    subtitle: "Interactive YouTube mini-game using Closed Captions as a playable character",
    cover: { file: "image_interactive_video_1", guide: "YouTube Interactive Gameplay & Carrot Caption Character" },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: indie },
      { label: "Period", value: "2025" },
      { label: "Platform", value: "YouTube (Interactive Video)" },
      { label: "Team", value: "1-Person (Solo Developer)" },
      { label: "Focus", value: "Procedural Level Design, Gameplay Programming & Interactive Media" },
    ],
    link: { label: "YouTube", url: "https://youtu.be/11OoHBCvBQA" },
    overview: [
      "A client commissioned an interactive browser-based mini-game hosted directly on YouTube. The core concept transforms YouTube's built-in Closed Captions (CC) feature into a playable character—allowing viewers to steer a carrot icon through an auto-scrolling obstacle course using YouTube's native caption dragging controls.",
    ],
    responsibilities: [
      "Engineered a procedural, randomized obstacle-course generator in Unity using ScriptableObject configurations",
      "Implemented an automated horizontal scrolling world system with clean finish-line boundary detection",
      "Built a duration-synced intro dialogue UI system using TextMeshPro",
      "Captured high-framerate, clean gameplay footage in Unity using OBS Studio",
      "Configured and published the final video on YouTube with custom-styled captions acting as the playable avatar",
    ],
    blocks: [
      {
        heading: "Random Generated Map",
        images: [
          { file: "image_interactive_video_2", guide: "LevelManager.MapContentGenerator content" },
          { file: "image_interactive_video_3", guide: "ObstacleConfig ScriptableObject" },
        ],
        body: [
          "Procedurally assembles varied, fair obstacle courses with configurable safe zones at both the start and finish lines so players have time to read onboarding instructions and complete the run cleanly.",
        ],
        tech: ["Unity", "C#", "ScriptableObject"],
        lists: [
          {
            title: "Technical",
            items: [
              "LevelManager.MapContentGenerator() calculates total spawn slots across three distinct zones: an intro safe gap (emptyIntroObstacleCount), the active play area (obstacleSpawnCount), and a finish buffer (obstacleEmptyGapToFinish).",
              "For each play-area slot, the generator randomly selects an ObstacleConfigData pattern from ObstacleConfig (ScriptableObject) and instantiates an ObstacleGroup at fixed obstacleRangeUnit intervals.",
              "ObstacleGroup.SetObstacleActive() maps each ObstacleType (Close, Open, MoveA, MoveB) to static or moving hazards, randomizes static obstacle sprites via SetRandomSprite(), and randomly swaps MoveA/MoveB patrol endpoints using Random.Range(0, 2) for replayability.",
            ],
          },
        ],
      },
      {
        heading: "Automated Scrolling Map",
        images: [
          { file: "image_interactive_video_4", guide: "GameManager.Update() content" },
          { file: "image_interactive_video_5", guide: "LevelManager.DoFixedUpdate() content" },
        ],
        body: [
          "Drives continuous horizontal world movement upon level start and halts cleanly at the finish line to match deterministic video playback timing.",
        ],
        tech: ["Unity", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "GameManager.Update() listens for the Space key to call LevelManager.MapEnableMoving(true), initiating world scrolling for video recording.",
              "LevelManager.DoFixedUpdate() translates the parent rootMap transform by mapSpeed (new Vector3(xMapSpeed, 0, 0) * Time.deltaTime) on each physics step.",
              "A boundary check (finishObject.transform.position.x > (0 + stopOffsetX)) monitors the spawned FinishObject; once reached, scrolling halts (isMapMoving = false) and triggers the completion message (\"Carrot Delivered!\").",
            ],
          },
        ],
      },
      {
        heading: "Automated Dialogue System",
        images: [
          { file: "image_interactive_video_6", guide: "IntroConfig ScriptableObject" },
        ],
        body: [
          "Displays timed, sequential onboarding messages synchronized with the player's safe-zone traversal, followed by a completion prompt.",
        ],
        tech: ["Unity", "C#", "ScriptableObject", "TextMeshPro"],
        lists: [
          {
            title: "Technical",
            items: [
              "Dialogue entries (introMessage, showDurationInSec) are stored in IntroConfig (ScriptableObject at Assets/Config/IntroConfig.asset).",
              "LevelManager.DoInit() sums total intro duration to compute emptyIntroObstacleCount (obstacleEmptyGapFromIntro * introDurationInSec), ensuring the opening safe zone scales automatically with dialogue length.",
              "During LevelManager.DoUpdate(), introTimer advances while isMapMoving is true, cycling through introDatas via ShowIntroMessage() and hiding the dialogue box once all entries complete.",
              "UIManager updates the TextMeshProUGUI component and calls LayoutRebuilder.ForceRebuildLayoutImmediate(rectBoxIntro) to dynamically resize the dialogue container.",
            ],
          },
        ],
      },
      {
        heading: "Screen Recording & Caption as Character",
        body: [
          "Captures the scrolling Unity level and configures YouTube's Closed Captions system so viewers can control the character directly inside the video player.",
        ],
        tech: ["OBS Studio", "YouTube Studio (Closed Captions)"],
        lists: [
          {
            title: "Technical",
            items: [
              "Recorded the Unity game viewport using OBS Studio at a consistent frame rate and resolution to ensure predictable obstacle pacing during YouTube playback.",
              "Uploaded the rendered video to YouTube and enabled custom-styled Closed Captions featuring a carrot icon, allowing players to click and drag the caption box across the player as their character.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "finding-momo",
    title: "Finding Momo",
    subtitle: "Visual Dart - Game Developer",
    cover: { file: "image_finding_momo_1", guide: "Store thumbnail" },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Visual Dart (Visual Dart Co., Ltd)" },
      { label: "Period", value: "2025" },
      { label: "Platform", value: "Steam" },
      { label: "Team", value: "3-Person" },
      { label: "Focus", value: "Gameplay Programming & Team Lead" },
    ],
    link: { label: "Steam", url: "https://store.steampowered.com/app/4001640/Finding_Momo/" },
    overview: [
      "Finding Momo is a company game project featuring official mascot characters from the Big Game Event Exhibition in Busan, South Korea. The game carries an environmental campaign message promoting ocean cleanliness, combining fast-paced endless runner gameplay with integrated mini-games.",
    ],
    responsibilities: [
      "Refactored a legacy project architecture to make it more robust, scalable, and maintainable",
      "Engineered a procedurally generated endless map system with memory-efficient pooling",
      "Implemented side mini-game features with seamless transitions from the core gameplay",
      "Led and mentored 2 junior programmers throughout development",
    ],
    blocks: [
      {
        heading: "Refactor Legacy Project",
        body: [
          "The project was initially built by a junior Unity programmer, resulting in a disorganized codebase that made adding new features difficult and error-prone. Upon joining the project, I decided to rebuild the project architecture from the ground up while preserving and following the existing game design.",
        ],
        tech: ["Unity", "C#"],
      },
      {
        heading: "Random Generated Endless Map",
        images: [{ file: "image_finding_momo_2", guide: "Endless runner gameplay" }],
        body: [
          "As an endless runner, the game required levels that felt continuously varied while remaining memory-efficient. Under the refactored architecture, I designed a dynamic map generation and recycling system to achieve both.",
        ],
        tech: ["Unity", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "Prepared modular map prefabs pre-configured with coin collectibles and spawn points for special collectibles.",
              "Pre-spawned an initial sequence of around 10 map segments at the start of each run.",
              "Monitored player progression so that once the character reaches the 7th map segment, 1 to 3 passed segments behind the player are deactivated and cached inside a data container for reuse.",
              "Dynamically spawned new segments or recycled 1 to 3 cached segments from the data container ahead of the player to maintain a seamless endless track.",
              "Randomized special collectible placement on each map segment every time it is spawned or recycled.",
            ],
          },
        ],
      },
      {
        heading: "Mini Game Side Feature",
        images: [{ file: "image_finding_momo_3", guide: "Surfing mini-game" }],
        body: [
          "Players can enter a mini-game mid-run by passing through special gates encountered on the track. The mini-game introduces distinct mechanics from the core runner: whereas the core gameplay relies on horizontal left-and-right lane movement, the surfing-themed mini-game shifts to vertical control, requiring players to press and hold the Spacebar to ascend and release it to descend.",
        ],
        tech: ["Unity", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "Displayed a loading screen overlay as soon as the player triggers a mini-game gate.",
              "Behind the loading screen, stored all active core-game map segments into a reusable data container while recording the exact sequence of the last spawned segments.",
              "Spawned the surfing mini-game map segments using the same modular map generation system.",
              "Upon mini-game completion, stored the mini-game map segments back into the shared data container and restored the core-game map segments based on the recorded last-spawned state.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "hexa-jelly-merge",
    title: "Hexa Jelly Merge",
    subtitle: "Alegrium - Game Developer",
    cover: {
      file: "image_hexa_jelly_merge_1",
      guide: "Gameplay Overview - Neighbor Cluster & Board Layout",
    },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Alegrium (PT. Alegrium Digital Ventures)" },
      { label: "Period", value: "2024" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "2-Person Programming Team" },
      { label: "Focus", value: "Gameplay Programming" },
    ],
    link: {
      label: "Gameplay Preview",
      url: "https://drive.google.com/file/d/1VhSyGq73oaqNEdFl4Wk-v22IdnBmNKsT/view?usp=sharing",
    },
    overview: [
      "Hexa Jelly Merge is a puzzle prototype developed at Alegrium. Players merge three or more adjacent hexagonal tiles sharing the same number to form higher-value tiles, requiring strategic board management to prevent the grid from filling up.",
    ],
    responsibilities: [
      "Engineered hexagonal tile-merging mechanics, cascading chain-combo rules, and grid pathfinding systems in accordance with the game design documentation.",
    ],
    blocks: [
      {
        heading: "Merging Rules",
        images: [
          {
            file: "image_hexa_jelly_merge_1",
            guide: "Neighbor Cluster Detection - Matching Yellow 4 Tiles",
          },
          {
            file: "image_hexa_jelly_merge_2",
            guide: "Smart Merge Destination Selection - Green 2 Tiles Aligning Near Blue 3s",
          },
          {
            file: "image_hexa_jelly_merge_3",
            guide: "Automatic Chain Reactions - Combo 3 Trigger",
          },
          {
            file: "image_hexa_jelly_merge_4",
            guide: "Synchronized Jelly Animations & Feedback - Soft-Body Stretch & Particles",
          },
          {
            file: "image_hexa_jelly_merge_5",
            guide: "Grid Pathfinding & Space Validation - Dashed Outline Placement Preview",
          },
        ],
        body: [
          "Implements the core hexagonal tile-merging detection, cascading chain reactions, synchronized visual/physics feedback, and grid-based pathfinding.",
        ],
        tech: ["Unity", "C#", "DOTween", "UniTask"],
        lists: [
          {
            title: "Technical",
            items: [
              "Neighbor Cluster Detection: Whenever new tiles are placed on the board, the system automatically scans all 6 surrounding hexagonal directions to find and group connected tiles with matching numbers.",
              "Smart Merge Destination Selection: When three or more matching tiles connect, the system evaluates the group using a 5-step priority rule—choosing the best destination cell to merge into based on further combo potential, avoiding unwanted collisions, or selecting the tile with the most neighbors.",
              "Automatic Chain Reactions (Combos): After a merge upgrades a tile to a higher number, the system immediately re-checks the surrounding board to trigger consecutive chain combos automatically until no valid matches remain.",
              "Synchronized Jelly Animations & Feedback: The game calculates the final board state first for accuracy, then plays smooth tile-sliding movements, bouncy jelly soft-body physics, particle trails, and pitched sound effects.",
              "Grid Pathfinding & Space Validation: Built an A* pathfinding system to check valid routes across the board, detect blocked tiles, and find the nearest available empty space when needed.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "pixel-shoot-3d",
    title: "Pixel Shoot 3D",
    subtitle: "Arcade Block-Shooting Puzzle to Build 3D Voxel Art",
    cover: {
      file: "image_pixel_shoot_3D_1",
      guide: "Show Gameplay",
    },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Alegrium (PT. Alegrium Digital Ventures)" },
      { label: "Period", value: "2023" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "2-Person Programming Team" },
      { label: "Focus", value: "Gameplay Programming" },
    ],
    link: {
      label: "Gameplay Preview",
      url: "https://drive.google.com/file/d/1_yKZvRHD4xs-wRnlF2G2sCbcZEjnIX7H/view?usp=drive_link",
    },
    overview: [
      "Pixel Shoot 3D is an arcade puzzle shooter where players launch colored polyomino blocks to clear rows and assemble 3D voxel art models.",
    ],
    responsibilities: [
      "Engineered the core block-shooting, row-clearing, and 3D voxel-filling gameplay mechanics.",
    ],
    blocks: [
      {
        heading: "Core Gameplay Mechanics",
        images: [
          {
            file: "image_pixel_shoot_3D_2",
            guide: "Drag and aim mechanics",
          },
          {
            file: "image_pixel_shoot_3D_3",
            guide: "Column highlight preview",
          },
          {
            file: "image_pixel_shoot_3D_4",
            guide: "Row clear mechanics",
          },
          {
            file: "image_pixel_shoot_3D_5",
            guide: "3D voxel mold filling",
          },
          {
            file: "image_pixel_shoot_3D_6",
            guide: "Voxel complete - Well Done",
          },
          {
            file: "image_pixel_shoot_3D_7",
            guide: "Voxel complete - Level Complete",
          },
          {
            file: "image_pixel_shoot_3D_8",
            guide: "Play area boundary line",
          },
        ],
        body: [
          "Pixel Shoot 3D is an arcade puzzle shooter where players launch colored polyomino blocks to clear rows and assemble 3D voxel art models. At the bottom of the grid board, players drag block pieces horizontally—guided by a transparent column highlight—and release to shoot them toward the top stack.",
          "Completing a full horizontal row shatters the cleared blocks and sends the pieces flying upward to fill matching color slots on a 3D silhouette mold. Each level features a distinct voxel target, progressing from a pink heart (Level 1), green-leafed yellow corn (Level 2), and red-and-white candy cane (Level 3) to a chocolate-and-pink popsicle (Level 4) and a blue, red, and yellow rocket (Level 5). Once the mold is 100% filled, the completed 3D object rotates to showcase the result alongside confetti effects and a \"WellDone!\" banner.",
          "To maintain tension, a red dashed boundary line divides the middle of the board. If uncleared blocks stack downward past this safety line, the player loses and must retry the level via the top-left restart button.",
        ],
        tech: ["Unity", "C#", "3D Grid & Voxel System"],
        lists: [
          {
            title: "Technical",
            items: [
              "Built the core gameplay loop using a grid-based coordinate system to manage polyomino spawning, horizontal drag input, dynamic column-highlight previews, and upward block launching.",
              "Implemented row-completion detection that clears full horizontal lines and transitions shattered pieces to color-matched target slots on the 3D voxel mold.",
              "Structured level progression data to define color-coded 3D voxel silhouettes across stages, paired with win-state showcase animations (object rotation and confetti VFX) and middle-line stack overflow checks to trigger fail states and level restarts.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "monsterium-brawl-arena",
    title: "Monsterium Brawl Arena",
    subtitle: "Portrait Casual 4-Player Arena Brawler & Collect-and-Build Mobile Game",
    cover: { file: "image_monsterium_brawl_arena_1", guide: "Show Gameplay" },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Alegrium (PT. Alegrium Digital Ventures)" },
      { label: "Time On Project", value: "2022" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "2-Person Programming Team" },
      { label: "Focus", value: "Gameplay Programming" },
    ],
    link: {
      label: "Gameplay Preview",
      url: "https://drive.google.com/file/d/1rPZFztKiFzcneh2X3jeJBkHtdRPdbX6q/view?usp=sharing",
    },
    overview: [
      "Compete against three rival monsters in fast-paced portrait arena matches to collect glowing Monsterium blocks, steal resources from opponents, and assemble your main monster to claim victory.",
    ],
    responsibilities: [
      "Develop responsive portrait-oriented virtual joystick and skill button controls for fast-paced 4-player arena combat.",
      "Implement the core collect-and-deposit resource loop, including carrying capacity limits, resource stealing on hit, and Base construction progress.",
      "Architect a modular skill and monster customization system supporting character-specific attributes, energy-charged active skills, and 6-slot body part assembly.",
    ],
    blocks: [
      {
        heading: "Arena Overview & Podium",
        images: [{ file: "image_monsterium_brawl_arena_2", guide: "Podium" }],
      },
      {
        heading: "Gameplay Controller",
        images: [
          { file: "image_monsterium_brawl_arena_3", guide: "Virtual Joystick" },
          { file: "image_monsterium_brawl_arena_4", guide: "Deposit Resources" },
        ],
        body: [
          "Designed a responsive virtual joystick controller tailored for a 4-player arena brawler (~2-minute 30-second rounds) featuring collect-and-deposit mechanics in portrait orientation. Players maneuver their monster to gather Monsterium blocks up to their carrying capacity, collide with or attack rivals to knock loose and steal their carried resources, and deposit blocks at their Base until construction progress reaches 100% to build the main monster.",
        ],
        tech: ["Unity", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "Implemented virtual joystick input handling for smooth movement, attack orientation, and fast-paced 4-player combat in portrait mode.",
              "Built the Monsterium collect-and-deposit loop enforcing character Capacity limits, resource drop-and-steal mechanics upon collision or attack, Base construction progress tracking (0-100%), and match round timers.",
            ],
          },
        ],
      },
      {
        heading: "Unique Skill System",
        images: [
          { file: "image_monsterium_brawl_arena_5", guide: "Skill Active" },
          { file: "image_monsterium_brawl_arena_6", guide: "Use Skill" },
          { file: "image_monsterium_brawl_arena_7", guide: "New Component" },
          { file: "image_monsterium_brawl_arena_8", guide: "Assign Component" },
          { file: "image_monsterium_brawl_arena_9", guide: "Full Equipment" },
        ],
        body: [
          "Built a modular skill and customization system supporting distinct character stats (such as Chomper with Attack, HP, Speed, and Capacity attributes) and equippable body parts. Players collect yellow energy pickups in the arena to charge and trigger cooldown-based active skill buttons (such as a close-range bite attack) in the bottom-right corner. Through the Research & Build system, players craft and attach components (such as Claw Hand and Bunny Ear) across 6 body slots (Front, Right, Back, Left, Top, Bottom) to boost stats and unlock additional active skill slots.",
        ],
        tech: ["Unity", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "Architected a data-driven modular system for base character stats and 6 equippable body slots (Front, Right, Back, Left, Top, Bottom) to dynamically calculate stat modifiers (Attack, HP, Speed, Capacity) and unlock extra active skill slots.",
              "Implemented arena energy pickup accumulation, cooldown-managed active skill triggers, and combat hit/damage execution against opponents.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "cash-inc",
    title: "Cash Inc",
    subtitle: "Revamped the in-game shop menu to deliver a cleaner layout and smoother browsing experience",
    cover: { file: "image_cash_inc_1", guide: "Show shop menu section 1" },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Alegrium (PT. Alegrium Digital Ventures)" },
      { label: "Time On Project", value: "2021" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "2-Person Programming Team" },
      { label: "Focus", value: "Gameplay Programming, Revamp UI/UX" },
    ],
    link: {
      label: "Google Play",
      url: "https://play.google.com/store/apps/details?id=com.alegrium.cong2&hl=en",
    },
    overview: [
      "Cash, Inc. Fame & Fortune Game is a free-to-play mobile idle clicker and business tycoon game originally developed by Indonesian studio Alegrium and published by Lion Studios Plus (released October 2017) on Android and iOS. Players build a towering business empire by tapping to earn revenue, unlocking and upgrading new business floors, and recruiting VIP managers to automate income even while offline. Featuring a prestige (time-travel) system for permanent profit bonuses, tower renovations, and a competitive Rich List leaderboard, the game delivers a fast-paced casual loop centered on exponential growth.",
    ],
    responsibilities: [
      "Revamped the in-game shop menu UI/UX based on designs and prefabs provided by the UI/UX team.",
      "Integrated and wired the new shop menu prefabs into the existing game systems to ensure full functionality.",
    ],
    blocks: [
      {
        heading: "Revamp UI/UX Shop Menu",
        images: [
          { file: "image_cash_inc_1", guide: "Show shop menu section 1" },
          { file: "image_cash_inc_2", guide: "Show shop menu section 2" },
          { file: "image_cash_inc_3", guide: "Show shop menu section 3" },
        ],
        body: [
          "Revamped the in-game shop menu to deliver a cleaner layout and smoother browsing experience across its four main sections. Working within a two-person programming team, I translated the updated UI/UX into the live game environment while preserving existing shop logic and gameplay stability.",
        ],
        tech: ["Unity", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "Collaborated with the UI/UX team, who prepared the shop menu mockups in Figma and assembled the base prefabs in Unity.",
              "Connected the prefab UI elements, interactive controls, and displays to the underlying game and shop systems.",
              "Ensured all revamped shop menu sections functioned properly within the existing Unity and C# codebase.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "solitaire-garden-escapes",
    title: "Solitaire Garden Escapes",
    subtitle: "Developed the Jigsaw Mini-Game & Editor Tools, and Integrated the Club System",
    cover: { file: "image_solitaire_garden_escape_1", guide: "Show Stage menu" },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Alegrium (PT. Alegrium Digital Ventures)" },
      { label: "Time On Project", value: "2020" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "3–5 Person Programming Team" },
      { label: "Focus", value: "Gameplay Programming" },
    ],
    link: {
      label: "Google Play",
      url: "https://play.google.com/store/apps/details?id=com.pyoko.solitaire",
    },
    overview: [
      "Solitaire Garden Escapes is a casual TriPeaks Solitaire card game combining addictive card-matching mechanics with colorful garden progression. Players clear increasingly challenging board layouts using streak bonuses, Undo, Wild Cards, and boosters while unlocking and harvesting timer-based flowers on an isometric garden map, earning extra coins from companion characters (such as Bruno the cat). Beyond the core loop, the game features a Jigsaw Puzzle collection (Puzzle Corner) with upgradeable reward chests, competitive Global & Friends Garden Tournaments with tiered divisions, and a social Club System supporting up to 30 members with chat, gift requests, a Club Shop, and Club Perks—all wrapped in a vibrant, high-contrast visual style built for both quick and extended sessions.",
    ],
    responsibilities: [
      "Developed the Jigsaw Mini-Game features and built a custom Unity Editor tool to automate updating jigsaw puzzle assets.",
      "Integrated backend-driven Club System features into the core game.",
    ],
    blocks: [
      {
        heading: "Jigsaw Mini Game",
        images: [{ file: "image_solitaire_garden_escape_3", guide: "Show jigsaw mini game" }],
        body: [
          "Designed and implemented the Jigsaw Mini-Game feature and integrated it seamlessly into the core game loop. To streamline content updates, built a custom Unity Editor tool that allows designers and developers to easily add new puzzle images. The editor automatically slices and generates jigsaw puzzle pieces directly from source artwork provided by artists, significantly reducing manual setup time.",
        ],
        tech: ["Unity", "C#"],
      },
      {
        heading: "Club System",
        images: [{ file: "image_solitaire_garden_escape_4", guide: "Club system" }],
        body: [
          "Integrated backend-managed Club System APIs into the Unity client and connected them with the core game, handling key member management flows such as joining a club, leaving a club, and updating member data and statuses.",
        ],
        tech: ["Unity", "C#"],
      },
    ],
  },
  {
    slug: "kucing-oren-rogue-knight",
    title: "Kucing Oren Rogue Knight",
    subtitle: "A Portrait-Oriented 2D Auto-Runner & Auto-Battle Roguelite RPG",
    cover: {
      file: "image_kucing_oren_rogue_knight_1",
      guide: "Show Title Screen / Hero Banner",
    },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Personal Project" },
      { label: "Period", value: "2020" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "1 Programmer and 1 Artist" },
      { label: "Focus", value: "Gameplay Programming" },
    ],
    link: {
      label: "Gameplay Video",
      url: "https://drive.google.com/file/d/11BHbuZEpsVnafPYq4uuHq3s9cBKNjmpt/view?usp=sharing",
    },
    overview: [
      "Kucing Oren: Rogue Knight! is a portrait-oriented 2D mobile auto-runner and auto-battle roguelite RPG. Players accompany an orange cat knight armed with a sword and wooden shield as he automatically runs and battles through vibrant stages—from lush jungles and icy snowfields to arid deserts—collecting coins and defeating waves of dark rat enemies alongside massive biome bosses. The game features a scroll-themed in-run roguelite upgrade system, a 4-slot active skill and consumable hotbar (Slash, Thrust, Earthquake, Rage, Magic Shield, Health Potion, and Revive Potion), a Boss Wanted hunt for unique stat-boosting necklaces, and permanent meta-progression via Open Scroll upgrades.",
    ],
    responsibilities: [
      "Engineered core auto-runner, auto-battle, and stage progression gameplay systems, including top-bar enemy wave and boss tracking across jungle, snow, and desert biomes.",
      "Developed the in-run roguelite upgrade system presenting 3 randomized scroll-based choices per trigger, including Attack Speed, Sword Damage, Health Potion boosts, and active skill unlocks/upgrades.",
      "Implemented the 4-slot active skill and consumable hotbar with cooldown and stock tracking for Slash, Thrust, Earthquake, Rage, Magic Shield, Health Potion, and Revive Potion.",
      "Built the Boss Wanted bounty system for earning attribute-boosting necklaces alongside permanent meta-progression through the Open Scroll skill and character status upgrade system.",
      "Integrated 2D top-down geometric art assets, enemy/boss variants, environmental hazards, and parchment scroll-themed UI across gameplay, upgrade menus, stage-clear screens, and character status panels.",
    ],
    blocks: [
      {
        heading: "Auto-Runner, Auto-Battle & Biome Progression",
        images: [
          { file: "image_kucing_oren_rogue_knight_2", guide: "Show Jungle Biome & Boss Fight" },
          { file: "image_kucing_oren_rogue_knight_3", guide: "Show Snow Biome" },
          { file: "image_kucing_oren_rogue_knight_4", guide: "Show Snow Biome & Boss Fight" },
          { file: "image_kucing_oren_rogue_knight_6", guide: "Show Stage Complete After Beat Boss" },
        ],
        body: [
          "Engineered core auto-runner, auto-battle, and stage progression gameplay systems, including top-bar enemy wave and boss tracking across jungle, snow, and desert biomes.",
        ],
      },
      {
        heading: "4-Slot Active Skill & Consumable Hotbar",
        images: [
          { file: "image_kucing_oren_rogue_knight_5", guide: "Show 4-Slot Hotbar with Active Skills & Cooldowns" },
          { file: "image_kucing_oren_rogue_knight_8", guide: "Show Revive Potion" },
        ],
        body: [
          "Implemented the 4-slot active skill and consumable hotbar with cooldown and stock tracking for Slash, Thrust, Earthquake, Rage, Magic Shield, Health Potion, and Revive Potion.",
        ],
      },
      {
        heading: "In-Run Roguelite Scroll Upgrades",
        images: [
          { file: "image_kucing_oren_rogue_knight_7", guide: "Show In-Run Scroll Upgrade Menu - 3 Choices" },
        ],
        body: [
          "Developed the in-run roguelite upgrade system presenting 3 randomized scroll-based choices per trigger, including Attack Speed, Sword Damage, Health Potion boosts, and active skill unlocks/upgrades.",
        ],
      },
      {
        heading: "Boss Wanted, Necklaces & Permanent Meta-Progression",
        images: [
          { file: "image_kucing_oren_rogue_knight_9", guide: "Show Shop / Necklace System" },
          { file: "image_kucing_oren_rogue_knight_10", guide: "Show Permanent Scroll Upgrade / Level Up" },
          { file: "image_kucing_oren_rogue_knight_11", guide: "Show Character Status & Open Scroll Menu" },
          { file: "image_kucing_oren_rogue_knight_12", guide: "Show Gameplay / Parchment Scroll-Themed UI" },
        ],
        body: [
          "Built the Boss Wanted bounty system for earning attribute-boosting necklaces alongside permanent meta-progression through the Open Scroll skill and character status upgrade system, wrapped in parchment scroll-themed UI.",
        ],
      },
    ],
  },
  {
    slug: "nahan-kentut-simulator",
    title: "Nahan Kentut Simulator",
    subtitle: "A lighthearted 2D casual mobile tilt-balancing game",
    cover: {
      file: "image_nahan_kentut_simulator_1",
      guide: "Show Title Screen / Hero Banner",
    },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "CascadePlay" },
      { label: "Period", value: "2017 & 2019" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "Solo Dev" },
      { label: "Focus", value: "Gameplay programming, UI/UX integration and mobile monetization" },
    ],
    link: {
      label: "Gameplay Video",
      url: "https://drive.google.com/file/d/1QVuIDoW4mouFEbtfNUsy7QJhwa7D6Ldg/view?usp=sharing",
    },
    overview: [
      "Nahan Kentut Simulator (developed under CascadePlay) is a lighthearted 2D casual mobile arcade and balancing game built for Android and iOS, featuring landscape-ready mobile settings and tilt controls. Players help a character named Bayu keep his balance and \"hold in a fart\" across everyday social situations—from his bedroom and breakfast table to public transit (Angkot) and school—tilting their device to stay upright while collecting floating stars, managing rising pressure over time, and completing stage-specific survival or collection objectives.",
    ],
    responsibilities: [
      "Engineered the accelerometer tilt-based balancing gameplay loop across a four-scene flow (SplashScreen, Intro, MainMenu, and GamePlay), featuring dynamic pressure buildup, character facial expression changes, vignette and camera warnings, and a sudden-death difficulty timer.",
      "Developed a data-driven stage, mission, and progression system for 5 playable levels (Kamar, Sarapan, Angkot 1, Sekolah, and Angkot 2) configured via a centralized JSON file (gamedata.txt), supporting survival and star-collection objectives, unlock states, and gold/silver medal rewards.",
      "Built the scoring, result screen, and local save data systems using Unity's built-in preferences to persist unlocked levels, completed missions, medals, selected difficulty, high scores, tutorial completion, and app-rating prompt timing, complete with sequential tap-to-skip score-counting animations.",
      "Implemented mobile monetization and store integrations using Unity LevelPlay for interstitial and rewarded video ads (with automatic reloading and reward callbacks) alongside Unity Purchasing for non-consumable in-app purchases to unlock levels 2 through 5.",
      "Structured a reusable prefab architecture and expressive 2D UI/audio pipeline, packaging stage environments (Kamar, RuangMakan, Kelas, Angkot, Theater), playable/NPC characters, animated menus, slide-out side menus, quick tutorial overlays, BGM tracks, and event-driven SFX prefabs (bubbles, farts, star pickups, stamps, and celebratory fanfare).",
    ],
    blocks: [
      {
        heading: "Accelerometer Tilt-Balancing Loop",
        images: [
          { file: "image_nahan_kentut_simulator_2", guide: "Show Intro Story Animation" },
          { file: "image_nahan_kentut_simulator_3", guide: "Show Tilt-Based Gameplay & Pressure Warnings" },
        ],
        body: [
          "Engineered the accelerometer tilt-based balancing gameplay loop across a four-scene flow (SplashScreen, Intro, MainMenu, and GamePlay), featuring dynamic pressure buildup, character facial expression changes, vignette and camera warnings, and a sudden-death difficulty timer.",
        ],
      },
      {
        heading: "Data-Driven Stages & Mission Progression",
        images: [
          { file: "image_nahan_kentut_simulator_4", guide: "Show Main Menu & Stage Selection" },
          { file: "image_nahan_kentut_simulator_5", guide: "Show Level Description & Unlock Objective Popup" },
        ],
        body: [
          "Developed a data-driven stage, mission, and progression system for 5 playable levels (Kamar, Sarapan, Angkot 1, Sekolah, and Angkot 2) configured via a centralized JSON file (gamedata.txt), supporting survival and star-collection objectives, unlock states, and gold/silver medal rewards.",
        ],
      },
      {
        heading: "Scoring, Result Screen & Local Save Data",
        images: [
          { file: "image_nahan_kentut_simulator_6", guide: "Show Result Window & Animated Score Counting" },
        ],
        body: [
          "Built the scoring, result screen, and local save data systems using Unity's built-in preferences to persist unlocked levels, completed missions, medals, selected difficulty, high scores, tutorial completion, and app-rating prompt timing, complete with sequential tap-to-skip score-counting animations.",
        ],
      },
      {
        heading: "Mobile Monetization & In-App Purchases",
        images: [
          { file: "image_nahan_kentut_simulator_7", guide: "Show In-App Purchase Popup / Locked Stages" },
        ],
        body: [
          "Implemented mobile monetization and store integrations using Unity LevelPlay for interstitial and rewarded video ads (with automatic reloading and reward callbacks) alongside Unity Purchasing for non-consumable in-app purchases to unlock levels 2 through 5.",
        ],
        tech: ["Unity LevelPlay", "Unity Purchasing"],
      },
      {
        heading: "Reusable Prefab Architecture & Audio/UI Pipeline",
        images: [
          { file: "image_nahan_kentut_simulator_8", guide: "Show Quick Tutorial Overlay & Character Reactions" },
        ],
        body: [
          "Structured a reusable prefab architecture and expressive 2D UI/audio pipeline, packaging stage environments (Kamar, RuangMakan, Kelas, Angkot, Theater), playable/NPC characters, animated menus, slide-out side menus, quick tutorial overlays, BGM tracks, and event-driven SFX prefabs (bubbles, farts, star pickups, stamps, and celebratory fanfare).",
        ],
      },
    ],
  },
  {
    slug: "jump-jump-and-fall",
    title: "Jump Jump And Fall",
    subtitle: "A Minimalist 2D Endless Precision Platformer",
    cover: {
      file: "image_jump_jump_and_fall_1",
      guide: "Show Title Screen / Hero Banner",
    },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Cascade Play" },
      { label: "Period", value: "2016" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "Solo Dev" },
      { label: "Focus", value: "Gameplay Programming, Physics Tuning & UI/UX Integration" },
    ],
    link: {
      label: "Gameplay Video",
      url: "https://drive.google.com/file/d/1_1zztUwtaJiVHiJodunBTXES8DnIGGs-/view?usp=sharing",
    },
    overview: [
      "Jump Jump And Fall (developed under Cascade Play) is a minimalist 2D endless precision platformer designed for mobile play. Players control a square character and leap across a continuous series of dynamically spaced pillars, carefully timing each jump to land safely while collecting diamond coins to reach the highest score. Built around a clean, high-contrast warm cream and maroon visual palette, the game keeps players focused on jump distance, balance physics, and expressive character feedback.",
    ],
    responsibilities: [
      "Engineered the one-touch hold-to-charge jump mechanic with a live top POWER indicator bar.",
      "Developed a dynamic endless platform progression system with shifting pillar positions, heights, gaps, and visual variations.",
      "Tuned 2D rotation and balance physics for risk-reward edge landings.",
      "Built a reactive character expression system that updates facial animations in real time based on gameplay state.",
      "Designed the diamond coin collection, scoring HUD, and Fall Down Game Over screen with Leaderboard, Trophy, and Rate Us integrations.",
    ],
    blocks: [
      {
        heading: "Hold-to-Charge Jump Mechanic",
        images: [
          { file: "image_jump_jump_and_fall_2", guide: "Show Hold-to-Charge Jump & POWER Bar" },
        ],
        body: [
          "Engineered the one-touch hold-to-charge jump mechanic, allowing players to hold the screen to fill the top POWER indicator bar and release to launch the character across varying distances and heights.",
        ],
      },
      {
        heading: "Dynamic Endless Platform Progression",
        images: [
          { file: "image_jump_jump_and_fall_3", guide: "Show Dynamic Pillar Heights & Side-Support Variation" },
        ],
        body: [
          "Developed a dynamic endless platform progression system featuring shifting pillar positions, heights, and gaps, along with pillar visual variations (such as side-supported platforms appearing as the score progresses) that demand sharper landing accuracy.",
        ],
      },
      {
        heading: "2D Rotation & Balance Physics",
        images: [
          { file: "image_jump_jump_and_fall_4", guide: "Show Edge-Landing Balance Physics & Tilt" },
        ],
        body: [
          "Tuned 2D rotation and balance physics to deliver a risk-reward landing feel, allowing the character to tilt, slide, or narrowly balance on pillar edges before tumbling down.",
        ],
      },
      {
        heading: "Reactive Character Expression System",
        images: [
          { file: "image_jump_jump_and_fall_5", guide: "Show Reactive Facial Expressions Mid-Air & Edge Slip" },
        ],
        body: [
          "Built a reactive character expression system that switches facial animations in real time based on gameplay states: relaxed smile when idle, excited while airborne, tense/wincing (> <) near edges or slipping, and sad on Game Over.",
        ],
      },
      {
        heading: "Scoring HUD & Game Over Screen",
        images: [
          { file: "image_jump_jump_and_fall_6", guide: "Show Fall Down Game Over Screen & Score Summary" },
        ],
        body: [
          "Designed the diamond coin collection, scoring HUD, and Fall Down Game Over screen displaying HIGH SCORE, SCORE, quick Retry action, and menu integrations for Leaderboard, Trophy, and Rate Us.",
        ],
      },
    ],
  },
  {
    slug: "tebak-plat-nomor",
    title: "Tebak Plat Nomor",
    subtitle: "Mobile word and trivia puzzle game inspired by Indonesian license plates",
    cover: {
      file: "image_tebak_plat_nomor_1",
      guide: "Main Menu, Main Gameplay, Weekly Challenge, On-Screen Keyboard, Hint Window, Leaderboard",
    },
    meta: [
      { label: "Role", value: "Unity & C# Game Developer" },
      { label: "Studio", value: "CascadePlay" },
      { label: "Period", value: "2017" },
      { label: "Platform", value: "Android & iOS" },
      { label: "Team", value: "1 Programmer & 1 Artist" },
      { label: "Focus", value: "Core gameplay systems, custom keyboard controls, local/cloud data persistence, and third-party SDK integrations" },
    ],
    link: {
      label: "Gameplay Video",
      url: "https://drive.google.com/file/d/16ESXtmfeCn-PAAdPDbP097IyMwPLuZ-Q/view?usp=sharing",
    },
    overview: [
      "Tebak Plat Nomor is a mobile word and trivia puzzle game inspired by Indonesian license plates. Players are shown stylized license plates combining letters and numbers that playfully resemble Indonesian words or phrases in leet-speak style. Using a custom on-screen keyboard, players must guess the hidden word or phrase before the 20-second timer runs out. The game features a main mode with 300 puzzles, a Weekly Challenge mode with 20 puzzles, a hint/ticket system for tougher plates, as well as leaderboards, achievements, ads, and in-app purchase integrations.",
    ],
    responsibilities: [
      "Architected separate puzzle generators and gameplay loops for the main mode (300 levels) and Weekly Challenge mode (20 levels) with a 20-second per-question timer.",
      "Implemented a custom touchscreen on-screen keyboard with letter input, deletion, and tap audio feedback.",
      "Implemented player onboarding with a built-in tutorial, hint ticket mechanics, and animated feedback pop-ups.",
      "Managed local data persistence using Unity PlayerPrefs alongside an SQLite database (tpn.db) for level completion checklists.",
      "Integrated Firebase Realtime Database to support online puzzle data and versioning alongside local JSON level data.",
      "Integrated Google Play Games Services for leaderboards and milestone achievements.",
      "Integrated Google Mobile Ads (including rewarded ads), Unity Ads, and in-app purchase functionality via a dedicated Plugin Controller.",
      "Organized scenes, scripts, prefabs, audio (BGM/SFX), animations, custom fonts, and native plugins in a clean, modular project structure.",
    ],
    blocks: [
      {
        heading: "Core Gameplay & Puzzle Generation",
        images: [
          {
            file: "image_tebak_plat_nomor_2",
            guide: "License plate question, blank answer slots, 20-second timer, and feedback pop-up",
          },
        ],
        body: [
          "The core game flow moves smoothly from the splash screen to the main menu, where players can launch the main mode, enter the Weekly Challenge, or view leaderboards and achievements. During gameplay, a built-in tutorial guides first-time players before dropping them into the puzzle loop. Each plate is paired with blank answer slots, a 20-second countdown, and an option to spend hint tickets on difficult questions. Animated pop-ups display right or wrong feedback, update the score, and transition into the next question or session summary/restart flow.",
        ],
        tech: ["Unity", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "Separate puzzle generators manage the 300-level main mode (gameplay) and the 20-level Weekly Challenge mode (gameplay-weekly).",
              "Each prompt is paired with its corresponding answer from a structured JSON file (leveldata.txt) stored in Resources/.",
              "A dedicated timer system handles the 20-second countdown per question and triggers result states when time runs out or the player submits an answer.",
              "Separate Test and etc scenes are maintained for isolated development and testing.",
            ],
          },
        ],
      },
      {
        heading: "Custom Keyboard & UI Feedback",
        images: [
          {
            file: "image_tebak_plat_nomor_3",
            guide: "Custom on-screen keyboard, hint window UI, and animated score reveal",
          },
        ],
        body: [
          "To provide a smooth mobile word-guessing experience, the game uses a custom on-screen keyboard built specifically for touch input rather than relying on the native OS keyboard. This keeps the layout consistent across screen sizes and ties directly into the game's audio and animation systems.",
        ],
        tech: ["Unity UI", "Animator"],
        lists: [
          {
            title: "Technical",
            items: [
              "A dedicated keyboard controller handles letter taps, deletions, and interactive tap sound effects tailored for touchscreens.",
              "Distinct background music tracks (BGM/) separate menu and gameplay moods, paired with sound effects (SFX/) for taps, correct answers, and incorrect guesses.",
              "Animator controllers and clips drive UI transitions for pop-ups, score reveals, feedback banners, hints, and new license plate sign transitions.",
              "Custom license-plate-style typography and UI graphics are stored in fonts/ and Assets/.",
            ],
          },
        ],
      },
      {
        heading: "Scoring, Progression & Data Persistence",
        body: [
          "Scoring, progression, and saving are handled locally to reliably track current scores, high scores, completed levels, and available hint tickets, while also supporting cloud-referenced puzzle data for live content updates.",
        ],
        tech: ["Unity PlayerPrefs", "SQLite (tpn.db)", "JSON", "Firebase Realtime Database"],
        lists: [
          {
            title: "Technical",
            items: [
              "Unity PlayerPrefs handles lightweight local values such as scores and hint tickets, while a local SQLite database (tpn.db) tracks detailed level completion checklists.",
              "Puzzle prompts and answers are stored locally in Resources/leveldata.txt (JSON format).",
              "Firebase Realtime Database integration allows puzzle data and versioning to be referenced online alongside the built-in JSON file.",
              "Persistent service templates such as DatabaseController and PluginController are structured as reusable prefabs.",
            ],
          },
        ],
      },
      {
        heading: "Social, Monetization & Ads",
        body: [
          "The game integrates social progression and monetization features isolated from core gameplay logic inside a dedicated Plugin Controller/ folder.",
        ],
        tech: ["Google Play Games Services", "Google Mobile Ads", "Unity Ads", "In-App Purchases"],
        lists: [
          {
            title: "Technical",
            items: [
              "Google Play Games Services handles leaderboards and milestone achievements (welcoming new players, using hint tickets, and reaching plate milestones from 25 up to 300).",
              "Google Mobile Ads (including rewarded ads) and Unity Ads settings are integrated for ad monetization.",
              "A dedicated controller manages in-app purchase functionality.",
              "Native Android/iOS plugins, Firebase SDKs, SQLite libraries, and Google configuration files are isolated under Firebase/, Plugins/, Editor Default Resources/, StreamingAssets/, and UDPInstaller/.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "raptor-pos",
    title: "Point of Sales & Self-Ordering Kiosk",
    subtitle: "Unity-based Point of Sales (POS) and restaurant management system for real-world operations",
    cover: { file: "image_raptor_pos_1", guide: "Company Logo" },
    meta: [
      { label: "Role", value: "Software Developer (CRM)" },
      { label: "Company", value: "Raptor POS" },
      { label: "Period", value: "October 2017 – July 2019" },
      { label: "Focus", value: "Unity-based UI/system logic, hardware device integration and multi-terminal synchronization" },
    ],
    link: { label: "Company", url: "https://www.raptorpos.com" },
    overview: [
      "Raptor POS is a Unity-based Point of Sales (POS) and restaurant management system built for real-world business operations. The application uses Unity as the primary interface layer to power interactive user flows, restaurant queue management, and self-ordering kiosk experiences. It also integrates with physical payment and identification hardware to support daily in-store transactions across multiple terminals.",
    ],
    responsibilities: [
      "Developed a Unity-based Point of Sales and restaurant management system for real-world business use",
      "Built interactive user flows and system logic using Unity as the primary interface layer",
      "Integrated physical hardware devices including RFID scanners, cash payment machines, self-ordering kiosks, and EDC machines",
      "Implemented a restaurant queue system using RPC-based communication to synchronize operations across multiple terminals",
    ],
    blocks: [
      {
        heading: "Interactive POS & Self-Ordering Kiosk Interface",
        body: [
          "The system uses Unity as the primary interface layer to deliver responsive and interactive user flows for both staff-operated POS terminals and customer-facing self-ordering kiosks. This enables restaurants to manage orders and daily operations smoothly within a single unified interface.",
        ],
        tech: ["Unity3D", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "Built interactive user flows and core system logic using Unity as the main front-end layer for real-world restaurant environments.",
              "Developed dedicated interface flows for both Point of Sales management and self-ordering kiosk usage.",
            ],
          },
        ],
      },
      {
        heading: "Physical Hardware Integration",
        body: [
          "To support end-to-end restaurant transactions in real-world operations, the Unity application communicates directly with multiple external physical devices. This bridges the digital interface with on-site payment and identification hardware.",
        ],
        tech: ["RFID Scanner", "Cash Payment Machine", "EDC Machine", "Self-Ordering Kiosk"],
        lists: [
          {
            title: "Technical",
            items: [
              "Integrated RFID scanners, cash payment machines, self-ordering kiosks, and EDC machines into the Unity-based POS system to handle real-world business workflows.",
            ],
          },
        ],
      },
      {
        heading: "Restaurant Queue System & Multi-Terminal Synchronization",
        body: [
          "The restaurant queue system keeps order statuses and operations synchronized in real time across multiple connected terminals inside the venue, ensuring consistent data between ordering stations and queue displays.",
        ],
        tech: ["RPC-based Communication"],
        lists: [
          {
            title: "Technical",
            items: [
              "Implemented the restaurant queue system using RPC-based communication to synchronize operations across multiple terminals reliably.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "hijaiyahqu",
    title: "HijayahQu",
    subtitle: "Client Project - 2D Educational Learning & Mini-Game",
    cover: {
      file: "image_hijaiyahqu_1",
      guide: "Mode Selection, Main Menu, Flashcards, Memory Match, and Letter Tracing",
    },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Self-Employed" },
      { label: "Period", value: "2017" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "Solo Dev" },
      { label: "Focus", value: "Dual-mode architecture, 2D letter tracing mechanics, audio organization & local progression system" },
    ],
    link: {
      label: "Gameplay Video",
      url: "https://drive.google.com/file/d/1qgEBriqudvn4k3I1ncsSmsxUxtKFTUTf/view?usp=sharing",
    },
    overview: [
      "HijayahQu is a 2D educational learning and mini-game designed to help players learn the 29 Hijaiyah letters and their three basic vowel marks (Fathah, Kasrah, and Dammah). The game features three interactive modes: Introduction (flashcards with spoken pronunciation), Play (a timed memory card-matching game), and Write (guided letter tracing). Built with Unity URP presets for both Mobile and PC, it uses mouse/pointer-based input and supports an Escape/Back exit flow for Android and desktop.",
    ],
    responsibilities: [
      "Designed and implemented a dual-mode architecture covering both basic Hijaiyah letters and vowel marks (Fathah, Kasrah, Dammah)",
      "Built an interactive guided 2D letter tracing system with checkpoint validation and boundary collision detection",
      "Implemented timed memory card-matching gameplay with randomized shuffling, countdown timer, and level unlocking",
      "Created pronunciation flashcards with a one-tap automatic slideshow mode",
      "Organized and integrated audio assets (voice clips, SFX, and adaptive background music) alongside local save persistence using PlayerPrefs",
      "Structured the Unity project cleanly into reusable prefabs and 14 responsibility-separated C# scripts across 8 scenes",
    ],
    blocks: [
      {
        heading: "Dual-Mode Architecture & Navigation",
        images: [
          {
            file: "image_hijaiyahqu_2",
            guide: "Mode Selection and Main Menu for Letters and Vowel Marks",
          },
        ],
        body: [
          "HijayahQu supports two learning paths—basic Letters (Huruf) and Vowel Marks (Tanda Baca)—which lead into the same three core activities: Introduction, Play, and Write. A persistent session state manages the player's selected mode, activity, and letter/vowel choices across scene transitions without duplicating core gameplay logic.",
        ],
        tech: ["Unity (URP)", "C#", "Persistent Scene Objects"],
        lists: [
          {
            title: "Technical",
            items: [
              "Reused the same core scripts for both basic letters and vowel-mark modes, minimizing duplicate code while supporting 29 base letters and three vowel variations (Fathah, Kasrah, Dammah).",
              "Built persistent audio and controller objects to preserve navigation and session state cleanly across the 8 gameplay and menu scenes.",
              "Note: The current Build Settings include only SampleScene.unity; the 8 game scenes under Assets/HijaiyahQu-master/Scenes/ need to be added before exporting a build.",
            ],
          },
        ],
      },
      {
        heading: "Introduction (Pronunciation & Auto-Play Flashcards)",
        images: [
          {
            file: "image_hijaiyahqu_3",
            guide: "Letter Flashcards and Enlarged Pronunciation Preview",
          },
        ],
        body: [
          "Players can browse Hijaiyah letter cards (or choose a vowel mark first), tap any card to enlarge it, and hear the corresponding spoken pronunciation. A one-tap auto-play mode automatically cycles through all 29 letters as a slideshow.",
        ],
        tech: ["Unity UI", "AudioSource", "Reusable Prefabs"],
        lists: [
          {
            title: "Technical",
            items: [
              "Paired visual card prefabs with organized voice recordings across four separate folders (base letters, Fathah, Kasrah, and Dammah).",
              "Implemented an auto-play slideshow toggle that steps through each letter every 1.5 seconds.",
              "Automatically muted looping background music during pronunciation practice so voice clips remain clear.",
            ],
          },
        ],
      },
      {
        heading: "Play (Memory Match Gameplay & Scoring)",
        images: [
          {
            file: "image_hijaiyahqu_4",
            guide: "Level Select, Memory Match Grid, and Score Popup",
          },
        ],
        body: [
          "In Play mode, players select from 10 progressively unlocked levels and match randomized pairs of cards before the countdown timer runs out. Matching a pair rewards the player with a zoomed-in card preview, and completing a level unlocks the next one while recording any new high score.",
        ],
        tech: ["Unity", "C#", "PlayerPrefs"],
        lists: [
          {
            title: "Technical",
            items: [
              "Shuffled randomized card pairs into a grid controlled by a countdown timer bar and scored completed levels based on remaining time.",
              "Tracked 10 unlockable levels per mode and triggered an automatic return to the level select screen 3 seconds after level completion or timeout.",
            ],
          },
        ],
      },
      {
        heading: "Write (Guided Letter Tracing)",
        images: [
          {
            file: "image_hijaiyahqu_5",
            guide: "Guided Letter Tracing, Checkpoints, and Completion Menu",
          },
        ],
        body: [
          "Players select a letter (and vowel mark in tanda baca mode) and trace along guided checkpoints using mouse or touch drag. Completing a letter marks it with a checkmark, saves progress, and opens a completion menu to continue to the next letter, retry, or return to the letter list.",
        ],
        tech: ["Unity 2D Colliders", "Line Drawing Prefabs", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "Implemented ordered checkpoint-based tracing with boundary colliders; going out of bounds resets the current stroke and triggers an error sound.",
              "Supported multi-stroke letters, dynamic boundary segments for special looping letter shapes, and dot placement for dotted letters (such as Ba).",
            ],
          },
        ],
      },
      {
        heading: "Audio, Feedback & Local Save System",
        body: [
          "All player interactions are backed by structured audio feedback and offline progress tracking, requiring no external ad networks, analytics SDKs, or online backends.",
        ],
        tech: ["Unity Audio", "PlayerPrefs"],
        lists: [
          {
            title: "Technical",
            items: [
              "Integrated dedicated sound effects for button clicks, card flips, correct matches, mistakes, level completion, and new high scores alongside looping background music.",
              "Used Unity's local storage (PlayerPrefs) to save unlocked levels, high scores per level, and completion checkmarks for traced letters across both modes.",
              "Structured all assets neatly inside Assets/HijaiyahQu-master/ across 8 scenes, 14 C# scripts, 5 reusable prefabs, 4 custom kid-friendly display fonts, sprites/materials, and categorized audio folders.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "english-virtual-life",
    title: "English Virtual Life",
    subtitle: "Esa Unggul University (Undergraduate Thesis) - Game Developer",
    cover: {
      file: "image_english_virtual_life_1",
      guide: "Show Main Menu Hub Room, Stage Selection Book, Gameplay Conversation, and Result Panel",
    },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "Esa Unggul University (Undergraduate Thesis)" },
      { label: "Period", value: "2017" },
      { label: "Platform", value: "Android (Google Cardboard / Daydream)" },
      { label: "Team", value: "Solo Developer" },
      {
        label: "Focus",
        value: "VR gaze interaction, Android speech recognition integration, JSON dialogue system & core gameplay implementation",
      },
    ],
    link: {
      label: "Gameplay Video",
      url: "https://drive.google.com/file/d/10W9hU6xk7t0uRbGI8YdGLE1gNK2IoIIt/view?usp=sharing",
    },
    overview: [
      "English Virtual Life is a 3D educational VR game built in Unity for Android (Google Cardboard / Daydream) using Google VR and Android Speech Recognition. Players practice everyday English conversations and grammar tenses by looking at objects or characters in virtual environments and speaking their responses out loud. The game features 6 story-driven stages across different locations—School, Player House, Town Park, Locker Room, Joe's Room, and a Fast Food restaurant—plus an interactive tutorial.",
    ],
    responsibilities: [
      "Built a 3D VR educational game in Unity for Android using the Google VR SDK.",
      "Implemented gaze-based and voice-controlled navigation across the Main Menu (Hub Room), Stage Selection, and Tutorial.",
      "Integrated Android Speech Recognition (en-US) with word-matching and exact-match scoring logic.",
      "Designed and implemented a JSON-based dialogue, text clue, and image clue system.",
      "Implemented local high score saving and stage progression tracking using Unity PlayerPrefs.",
      "Built keyboard shortcut tools (F1–F8) to simulate voice commands during development and testing.",
    ],
    blocks: [
      {
        heading: "Main Menu, Stage Selection & Core Game Flow",
        images: [
          {
            file: "image_english_virtual_life_2",
            guide: "Show Hub Room with Desk, Book, Door, and Stage Selection Book",
          },
        ],
        body: [
          'The game starts in a 3D Main Menu (Hub Room) where players use gaze and voice commands to interact with objects: the Desk ("tutorial"), the Book ("play" to browse and choose stages), or the Door ("exit" to quit). Inside the book menu, players flip between the 6 story stages using "next" / "previous" voice commands to view each stage\'s preview photo, story summary, grammar topic, and saved best score, then say "yes" to launch the stage.',
          "An optional 5-topic Tutorial teaches players how to interact with triggers, use the dialogue box, read text and image clues, and speak responses. During gameplay, players converse with characters (Joe and Lisa) by speaking greetings and full sentences—sometimes guided by fill-in-the-blank text clues or image clues—then confirm or clear their spoken response. Once a stage's final dialogue is completed, a result panel displays the matched response score out of the total lines, saves any new high score, and returns the player to the Main Menu.",
        ],
        tech: ["Unity", "Google VR SDK"],
        lists: [
          {
            title: "Technical",
            items: [
              "Used a 3D cursor in VR to trigger interactive areas on characters, UI buttons, and menu objects.",
              "Changed the cursor texture dynamically to indicate system states: normal, listening, speaking, processing, saved, or stopped.",
              "Built animated camera transitions and prop interactions (doors, fences, and menu book) to support smooth VR navigation.",
            ],
          },
        ],
      },
      {
        heading: "Speech Recognition & Answer Matching",
        images: [
          {
            file: "image_english_virtual_life_3",
            guide: "Show active conversation with voice listening cursor state and matched response",
          },
        ],
        body: [
          "Players progress through conversations by speaking directly into the Android device microphone. This system converts spoken English into text and evaluates it against the expected stage script.",
        ],
        tech: ["Android Speech Recognition Plugin (en-US)", "C#"],
        lists: [
          {
            title: "Technical",
            items: [
              "Captured player voice input in en-US using an Android speech recognition plugin and converted it into text at runtime.",
              "Compared the recognized text against expected answers defined for each stage.",
              "Triggered character conversations when the spoken greeting reached at least a 60% word match.",
              "Evaluated and scored individual dialogue replies based on exact matches.",
            ],
          },
        ],
      },
      {
        heading: "Dialogue & Clue System",
        images: [
          {
            file: "image_english_virtual_life_4",
            guide: "Show dialogue box with text clues and image clues",
          },
        ],
        body: [
          "To help players practice everyday conversations and grammar tenses effectively, the dialogue system combines spoken prompts with structured visual hints.",
        ],
        tech: ["JSON", "Unity UI"],
        lists: [
          {
            title: "Technical",
            items: [
              'Stored all NPC lines, player prompts, expected answers, text clues (multiple-choice grammar hints), and image clues (such as icons for "house", "window", "car", and "cooking") in a JSON-based script file.',
              "Dynamically resized dialogue boxes to fit varying text lengths and clues inside the VR view.",
              "Displayed a visual indicator whenever the player's spoken sentence matched the expected answer.",
            ],
          },
        ],
      },
      {
        heading: "Stage Progression & Local Saving",
        body: [
          "Each of the 6 story stages tracks the player's best score, allowing players to replay stages to improve their accuracy and review their progress inside the Main Menu's stage selection book.",
        ],
        tech: ["Unity PlayerPrefs"],
        lists: [
          {
            title: "Technical",
            items: [
              "Saved the highest matched response score locally on the device for each of the 6 stages using Unity's built-in PlayerPrefs storage.",
              "Loaded and displayed the saved best scores inside the Stage Selection book in the Main Menu.",
            ],
          },
        ],
      },
      {
        heading: "Audio, Visuals & Environments",
        body: [
          "The game features distinct 3D environments for each story location along with animated characters and spatial audio to immerse players in everyday English scenarios.",
        ],
        tech: ["Unity", "Google VR Spatial Audio"],
        lists: [
          {
            title: "Technical",
            items: [
              "Integrated 3D environments for School, Player House, Town Park, Locker Room, Joe's Room, and Fast Food restaurant stages.",
              "Incorporated animated characters (Joe and Lisa) and interactive props (doors, fences, menu book, and camera transitions).",
              "Applied custom fonts, shaders, and Google VR spatial audio libraries included with the Google VR SDK.",
            ],
          },
        ],
      },
      {
        heading: "Developer Testing Mode",
        body: [
          "Testing VR voice interactions directly on an Android device can slow down iteration. A built-in testing mode allows rapid verification inside the Unity Editor.",
        ],
        tech: ["Unity Input (Keyboard Shortcuts)"],
        lists: [
          {
            title: "Technical",
            items: [
              "Implemented keyboard shortcuts (F1–F8) inside the menu, tutorial, and gameplay controllers to simulate voice commands and dialogue answers during development without needing an Android device.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "asal-tebak-puno",
    title: "Asal Tebak Puno",
    subtitle: "GameLevelOne - Mobile trivia and word-guessing game filled with local Indonesian comedy",
    cover: {
      file: "image_asal_tebak_puno_1",
      guide: "Title Screen, Opening Comic Cutscene, Level Selection, Core Gameplay, Hint System, and Result Screen",
    },
    meta: [
      { label: "Role", value: "Game Developer" },
      { label: "Studio", value: "GameLevelOne" },
      { label: "Period", value: "2016" },
      { label: "Platform", value: "Android" },
      { label: "Team", value: "1 Programmer" },
      {
        label: "Focus",
        value: "Core gameplay loop, comic cutscene presentation, UI/UX implementation, hint system, and local cultural identity",
      },
    ],
    link: {
      label: "Gameplay Video",
      url: "https://drive.google.com/file/d/1qJ8ErfcoIPvgoHRIUiYVKy1oTG4WiXvd/view?usp=sharing",
    },
    overview: [
      "Asal Tebak Puno is a mobile trivia and word-guessing game filled with local Indonesian comedy, developed in collaboration with Damn! I Love Indonesia. Featuring traditional Javanese shadow puppet (Punokawan) characters in a modern cartoon illustration style, the game challenges players to translate quirky literal English phrases back into their proper Indonesian expressions.",
    ],
    responsibilities: [
      "Implemented core English-to-Indonesian literal translation trivia gameplay with a custom in-game QWERTY keyboard and countdown timer.",
      "Built interactive game modes including Normal Mode, Random Mode, a locked English Mode preview, and the Worlds selection screen.",
      "Integrated the comic-style opening cutscene featuring the Punokawan characters and Damn! I Love Indonesia gunungan wayang screen transitions.",
      "Implemented onboarding (How To Play), starter bonuses, and 6 types of hint items to support player progression.",
      "Integrated the 3-star scoring system, level result screen, social sharing feature, and the Create Question (Buat Soal) entry point.",
      "Implemented cohesive ethnic-modern background music and interactive sound effects across buttons, typing, and answer feedback.",
    ],
    blocks: [
      {
        heading: "Main Menu, Game Modes & World Selection",
        images: [
          {
            file: "image_asal_tebak_puno_2",
            guide: "Main Menu with Punokawan characters, mode options, Worlds, and Create Question button",
          },
        ],
        body: [
          "The dynamic title screen features the Punokawan characters driving a red car against a city skyline and Mega Mendung cloud motifs. From the home screen, players can choose between Normal Mode, Random Mode, and a locked English Mode, browse different city/region Worlds, or access the user-generated content feature via the Create Question (Buat Soal) button.",
        ],
        lists: [
          {
            title: "Technical",
            items: [
              "The Jakarta world offers 10 stages with a 3-star rating system per question.",
              "Transitions between screens use a signature gunungan wayang animation adorned with Damn! I Love Indonesia ornaments, reinforcing the game's strong local brand identity.",
            ],
          },
        ],
      },
      {
        heading: "Comic-Style Opening Cutscene",
        images: [
          {
            file: "image_asal_tebak_puno_3",
            guide: "Interactive comic panels with Punokawan passing Monas and meeting foreign tourists",
          },
        ],
        body: [
          "Before entering gameplay, the story is introduced through interactive comic panels. The Punokawan tour Jakarta, passing Monas, before encountering two foreign tourists who ask \"How to go to Monas?\". With signature local humor, Semar replies \"Of course Little-Little I Can!\", setting up the lighthearted literal-translation premise of the game.",
        ],
      },
      {
        heading: "Core Gameplay & Custom Keyboard",
        images: [
          {
            file: "image_asal_tebak_puno_4",
            guide: "Question 1 clue 'Enter wind', timer bar, custom QWERTY keyboard, and correct answer feedback",
          },
        ],
        body: [
          "During the core quiz session, players are presented with a humorous literal English clue and a countdown timer at the top of the screen. For example, on Question 1, the clue \"Enter wind\" appears and players use the custom in-game QWERTY keyboard to type \"MASUK ANGIN\" before tapping SUBMIT.",
        ],
        lists: [
          {
            title: "Technical",
            items: [
              "Submitting the correct answer immediately triggers celebratory feedback displaying \"Benar, selamat ya!\" accompanied by cheering sound effects, delivering responsive and rewarding interactions on every key press and stage completion.",
            ],
          },
        ],
      },
      {
        heading: "Onboarding, Hint System & Starter Rewards",
        images: [
          {
            file: "image_asal_tebak_puno_5",
            guide: "How To Play guide and 6 hint item icons with starter bonus",
          },
        ],
        body: [
          "The How To Play screen clearly explains the interface layout and the functions of 6 distinct hint items—including revealing a single letter or word, adding extra time, and freezing the timer. Before starting play, users immediately receive a starter bonus consisting of stars and 10 units of each hint item.",
        ],
      },
      {
        heading: "Result Screen & Social Sharing",
        images: [
          {
            file: "image_asal_tebak_puno_6",
            guide: "3-star result screen with Replay, Next Stage, Main Menu, and Share buttons",
          },
        ],
        body: [
          "Upon completing a question, the result screen displays the player's earned rating (up to 3 stars) alongside options to Replay the level, proceed to the Next Stage, return to the Main Menu, or share their score directly to social media.",
        ],
      },
      {
        heading: "Visual Style & Audio Identity",
        body: [
          "The game blends parchment and classic scroll-inspired UI elements with gunungan wayang ornaments, Mega Mendung batik patterns, and expressive chibi Punokawan characters. This visual direction is paired with upbeat ethnic-modern background music and interactive sound effects across buttons, typing, and question completion to create a cohesive and entertaining experience.",
        ],
      },
    ],
  },
];
