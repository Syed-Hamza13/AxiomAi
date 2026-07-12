const cleanText = (text) => {

    if (!text) return "";

    return text

        // Windows Line Endings
        .replace(/\r/g, "")

        // Tabs
        .replace(/\t/g, " ")

        // Multiple Spaces
        .replace(/[ ]{2,}/g, " ")

        // 3+ Empty Lines
        .replace(/\n{3,}/g, "\n\n")

        // Trim Every Line
        .split("\n")
        .map(line => line.trim())
        .join("\n")

        // Remove Leading/Trailing Spaces
        .trim();

};

export default cleanText;