
const apiKey = "AIzaSyDEvy8IejanQGDZp80btiWl92GtxiQB0WE";
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

async function testFetch() {
    console.log("Testing Raw REST API...");
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: "Hello"
                    }]
                }]
            })
        });
        
        console.log(`Status: ${response.status} ${response.statusText}`);
        const data = await response.json();
        if (response.ok) {
            console.log("SUCCESS: Raw API works!");
        } else {
            console.log("FAILED: ", JSON.stringify(data, null, 2));
        }
    } catch (e) {
        console.log("Network Error: ", e);
    }
}

testFetch();
