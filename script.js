// 1. Set the Date
const d = new Date();
document.getElementById('current-date').innerText = d.toDateString().toUpperCase();

// Helper Function: Turns Reddit's weird timestamp into "2 hours ago"
function getTimeAgo(unixSeconds) {
    const seconds = Math.floor((new Date() - unixSeconds * 1000) / 1000);
    let interval = seconds / 3600;
    if (interval >= 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    return Math.floor(interval) + " minutes ago";
}

// 2. Fetch Hot Dog News
async function getHotDogNews() {
    try {
        const response = await fetch("https://www.reddit.com/r/hotdogs/new.json");
        if (!response.ok) throw new Error("Reddit blocked the connection!");
        
        const data = await response.json();
        const posts = data.data.children;

        // Set the Big Feature Square (Post #1)
        const topStory = posts[0].data;
        document.getElementById('feature-title').innerText = topStory.title;
        document.getElementById('feature-author').innerText = `By ${topStory.author} • ${getTimeAgo(topStory.created_utc)}`;

        // Fill the Main Grid (Posts 2 through 7)
        const grid = document.getElementById('news-list');
        grid.innerHTML = ""; 

        posts.slice(1, 13).forEach(post => {
            const story = post.data;
            const timeAgo = getTimeAgo(story.created_utc);
            const card = `
                <div class="card">
                    <h3>${story.title}</h3>
                    <p class="meta">By ${story.author} • ${timeAgo}</p>
                    <a href="https://reddit.com${story.permalink}" target="_blank">READ STORY →</a>
                </div>
            `;
            grid.innerHTML += card;
        });

        // Fill the Sidebar (Posts 13 through 18)
        const sidebar = document.getElementById('sidebar-list');
        sidebar.innerHTML = "";

        posts.slice(13, 19).forEach(post => {
            const story = post.data;
            const listItem = `
                <li>
                    <a href="https://reddit.com${story.permalink}" target="_blank">${story.title}</a>
                </li>
            `;
            sidebar.innerHTML += listItem;
        });

    } catch (err) {
        console.log("Using backup hot dogs...", err);
        // Backup Feature
        document.getElementById('feature-title').innerText = "The Perfect Snap: A Deep Dive into Casings";
        document.getElementById('feature-author').innerText = "By Chef Frank • 2 hours ago";
        
        // Backup Grid
        document.getElementById('news-list').innerHTML = `
            <div class="card"><h3>New York Style vs Chicago Style</h3><p class="meta">By MustardLover99 • 4 hours ago</p><a href="#">READ STORY →</a></div>
            <div class="card"><h3>Is a Hot Dog a Sandwich?</h3><p class="meta">By BunIntended • 6 hours ago</p><a href="#">READ STORY →</a></div>
            <div class="card"><h3>The Ultimate Guide to Relish</h3><p class="meta">By PickleKing • 8 hours ago</p><a href="#">READ STORY →</a></div>
            <div class="card"><h3>Are Pretzel Buns Overrated?</h3><p class="meta">By DoughBoy • 12 hours ago</p><a href="#">READ STORY →</a></div>
        `;

        // Backup Sidebar
        document.getElementById('sidebar-list').innerHTML = `
            <li><a href="#">5 Ways to Elevate Your BBQ</a></li>
            <li><a href="#">Review: Costco's $1.50 Combo</a></li>
            <li><a href="#">The History of the Frankfurter</a></li>
        `;
    }
}

// 3. Simple Weather
function getTemp() {
    const temps = ["72°F", "68°F", "75°F", "81°F"];
    const randomTemp = temps[Math.floor(Math.random() * temps.length)];
    document.getElementById('weather-box').innerText = `🌡️ FRANKFURT: ${randomTemp}`;
}

// 4. Interactive Poll Logic
function vote(choice) {
    const resultText = document.getElementById('poll-result');
    if (choice === 'Mustard!') {
        resultText.innerText = "Correct. 87% agree.";
    } else {
        resultText.innerText = "Controversial choice. 13% agree.";
    }
}

// 5. Toggle Mustard Mode
function mustardMode() {
    document.body.classList.toggle("mustard-theme");
}

// 6. Back to Top Button Logic
const backToTopBtn = document.getElementById("back-to-top");

window.onscroll = function() {
    // If you scroll down 300px, show the button
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
};

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Start everything
getHotDogNews();
getTemp();