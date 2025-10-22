// Function to reverse a string using recursion

function reverseString(str) {
    // Base case: if the string is empty or has one character, return it as is
    if (str.length <= 1) {
        return str;
    }
    // Recursive case: concatenate the last character with the reversed substring
    return str[str.length - 1] + reverseString(str.slice(0, - 1));
}

// Test cases
console.log(reverseString(`"Goodbye"`)); // Outputs: "eybdooG"
console.log(reverseString(`"Serenity"`)); // Outputs: "ytinereS"
console.log(reverseString(`"Q"`)); // Outputs: "Q"
console.log(reverseString(`""`)); // Outputs: ""  
console.log(reverseString(`"hello"`)); // Outputs: "olleh"
console.log(reverseString(`"recursion"`)); // Outputs: "noisrucer"
