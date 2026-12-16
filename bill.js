// bill.js - რესტორნის ანგარიშის გაყოფა მეგობრებს შორის და შემოწმებები

const billText = "87";
const friends = 4;
const wallet = 25;

// 1. ტექსტური ანგარიში გადაგვყავს რიცხვში, რათა მათემატიკური ოპერაციები სწორად შესრულდეს
const bill = Number(billText);

// 2. ვპოულობთ ნაშთს (%) და თითოეული მეგობრის მთელ წილს
const leftover = bill % friends;
const share = (bill - leftover) / friends;

// 3. ვამოწმებთ მეგობრების რაოდენობა ლუწია თუ კენტი (მხოლოდ === გამოყენებით)
const isEvenFriends = friends % 2 === 0;
const parityText = isEvenFriends ? "ლუწია" : "კენტია";

// 4. ერთი შემოწმება, რომელიც ორ პირობას აერთიანებს (&&):
// ანგარიში 0-ზე მეტია და საფულეში არსებული თანხა საკმარისია ერთი მეგობრის წილის დასაფარად
const canCoverShare = bill > 0 && wallet >= share;

// 5. Number("ten") აბრუნებს NaN-ს (Not-a-Number), რადგან "ten" ვალიდური ციფრული ტექსტი არ არის
const invalidNumber = Number("ten");

console.log("ანგარიში (რიცხვად):", bill);
console.log("მეგობრების რაოდენობა:", friends, "- რაოდენობა", parityText);
console.log("თითოეული მეგობრის მთელი წილი:", share);
console.log("დარჩენილი ნაშთი:", leftover);
console.log("ანგარიში > 0 და საფულე >= წილზე:", canCoverShare);
console.log('Number("ten") შედეგი:', invalidNumber);