let str = "madam";
let arr = str.split("");
let start = 0;
let end = arr.length - 1;
let isPalindrome = true;
while (start < end) {
    if (arr[start] !== arr[end]) {
        isPalindrome = false;
        break; // no need to check further
    }
    start++;
    end--;
}
if (isPalindrome) {
    console.log("Yes, it's a palindrome");
} else {
    console.log("No, it's not a palindrome");
}