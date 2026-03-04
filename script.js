function classifySpeed(speed) {

    const container = document.querySelector(".cont");

    if (speed < 5) {
        container.style.backgroundColor = "#ff4d4d"; // red
        return "Very Poor 🐢";
    }

    if (speed < 20) {
        container.style.backgroundColor = "#ff944d"; // orange
        return "Slow";
    }

    if (speed < 50) {
        container.style.backgroundColor = "#ffd11a"; // yellow
        return "Good";
    }

    if (speed < 150) {
        container.style.backgroundColor = "#66cc66"; // green
        return "Fast 🚀";
    }

    container.style.backgroundColor = "#00ccff"; // blu
    return "Very Fast ⚡";
}

async function startTest() {

    const downloadEl = document.getElementById("download");
    const qualityEl = document.getElementById("quality");
    const statusEl = document.getElementById("status");

    statusEl.innerText = "Testing...";
    qualityEl.innerText = "Measuring...";
    downloadEl.innerText = "0 Mbps";

    const duration = 6000;   // 6 seconds
    const streams = 4;       // Controlled load
    let totalBytes = 0;
    let startTime = performance.now();

    async function singleStream() {
        while (performance.now() - startTime < duration) {
            const response = await fetch("/download");
            const reader = response.body.getReader();

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                totalBytes += value.length;
            }
        }
    }

    // Live update (UI only)
    const liveUpdater = setInterval(() => {
        let elapsed = (performance.now() - startTime) / 1000;

        if (elapsed > 0) {
            let speed = (totalBytes * 8) / (elapsed * 1024 * 1024);

            downloadEl.innerText = speed.toFixed(2) + " Mbps";
            qualityEl.innerText = classifySpeed(speed);
        }
    }, 300);

    await Promise.all([
        singleStream(),
        singleStream(),
        singleStream(),
        singleStream()
    ]);

    clearInterval(liveUpdater);

    let totalTime = (performance.now() - startTime) / 1000;
    let finalSpeed = (totalBytes * 8) / (totalTime * 1024 * 1024);

    downloadEl.innerText = finalSpeed.toFixed(2) + " Mbps";
    qualityEl.innerText = classifySpeed(finalSpeed);
    statusEl.innerText = "Completed ✅";
}