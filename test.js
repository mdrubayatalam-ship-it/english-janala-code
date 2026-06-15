const createElement = (arr) => {
     const htmlElement = arr.map(el=> `<span>${el}</span>`);
     return htmlElement.join(" ");
};