const GIST_URL = 'YOUR_RAW_GIST_URL';

async function updateWallpaper() {
    try {
        const response = await fetch(GIST_URL);
        const schedule = await response.json();
        
        const now = new Date();
        // Find the next race where the expiry date is still in the future
        const currentRace = schedule.find(race => new Date(race.expiry) > now);

        if (currentRace) {
            document.getElementById('sponsor').innerText = currentRace.sponsor;
            document.getElementById('race-name').innerText = currentRace.name;
            document.getElementById('date-line').innerText = 
                `${currentRace.start}-${currentRace.endDay} ${currentRace.month} ${currentRace.year}`;
        } else {
            document.getElementById('race-name').innerText = "SEASON COMPLETE";
        }
    } catch (err) {
        document.getElementById('sponsor').innerText = "ERROR LOADING DATA";
    }
}

// Update every hour to check if the race weekend has passed
setInterval(updateWallpaper, 3600000);
updateWallpaper();