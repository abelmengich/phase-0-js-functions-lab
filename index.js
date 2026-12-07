
function calculateTax(amount) {
    const taxRate = 0.10;
    const tax = amount * taxRate;
    return tax;
}

function convertToUpperCase(text) {
    const upperCaseText = text.toUpperCase();
    return upperCaseText;
}

function findMaximum(num1, num2) {
    const isGreater = num1 > num2;

    if (isGreater) {
        return num1;
    } else {
        return num2;
    }
}

function isPalindrome(word) {
    const characters = word.split("");
    const reversedCharacters = characters.reverse();
    const reversedWord = reversedCharacters.join("");
    return word === reversedWord;
}

function calculateDiscountedPrice(originalPrice, discountPercentage) {
    const discountrate = discountPercentage / 100;
    const discountAmount = originalPrice * discountrate;
    const finalPrice = originalPrice - discountAmount;
    return finalPrice; 

}
module.exports = {
    calculateTax,
    convertToUpperCase,
    findMaximum,
    isPalindrome,
    calculateDiscountedPrice
};
