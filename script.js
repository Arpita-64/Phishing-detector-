function analyzeURL() {
    const url = document.getElementById('urlInput').value.toLowerCase();
    const result = document.getElementById('result');
    let score = 0;

    // Detection Rules
    if (url.includes('@')) score += 5; // Obfuscation technique
    if (url.split('.').length > 3) score += 3; // Excessive subdomains
    if (url.includes('https') === false) score += 4; // Lack of encryption
    if (url.length > 50) score += 2; // Unusual length

    if (score >= 5) {
        result.style.color = "red";
        result.innerText = "Warning: This URL appears suspicious!";
    } else {
        result.style.color = "green";
        result.innerText = "This URL appears safe based on basic checks.";
    }
}
