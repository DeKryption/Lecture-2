const storeName = "PageTurner Books";

const welcomeBook = (title) => {
  return `Now available at ${storeName}: "${title}"`;
};

const newArrivals = ["Twilight", "Borderlands", "Fall Out"];

console.log(newArrivals.map(title => welcomeBook(title)));