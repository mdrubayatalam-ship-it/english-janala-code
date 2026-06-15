const loadLessons = () => {
     fetch("https://openapi.programming-hero.com/api/levels/all")
     .then((res)=>res.json())
     .then((json)=>displayLesson(json.data));
};

const manageSpinner = (status) => {
     if(status == true)
     {
         document.getElementById("spinner").classList.remove("hidden");
         document.getElementById("word-container").classList.add("hidden");
     }
     else
     {
         document.getElementById("word-container").classList.remove("hidden");
         document.getElementById("spinner").classList.add("hidden");
     }
}

const createElement = (arr) => {
     const htmlElement = arr.map(el=> `<span class = "btn bg-[#1A91FF10] hover:bg-[#1A91FF80] active:bg-sky-700">${el}</span>`);
     return htmlElement.join(" ");
};

const loadLevelWord = (id,clickedBtn)=>
{ 
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then(res=>res.json())
    .then(data=>displayLevelWord(data.data,clickedBtn));
};


const loadWordDetail = async(id) =>{
  
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data);
      
};

const displayWordDetails = (word) => {
  
    console.log(word);
    const detailsBox = document.getElementById("details-container");
    detailsBox.innerHTML = `  
      <div><h2 class="text-2xl font-bold"> ${word.word} (<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation})</h2></div>
      <div>
        <h2 class="font-bold">Meaning</h2>
        <p> ${word.meaning} </p>
      </div>  
      <div>
        <h2 class="font-bold">Example</h2>
        <p> ${word.sentence} </p>
      </div>  
      <div class="space-x-2">
        <h2 class="font-bold mb-2">Synonyms</h2>
        <div>${createElement(word.synonyms)}</div>
      </div>   `;
    document.getElementById("word_modal").showModal();
    
    
};


function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}


const displayLevelWord = (words, clickedBtn)=>{
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";
 
    if(words.length === 0)
    {
      wordContainer.innerHTML = `        <div class=" text-center col-span-full rounded py-10 space-y-5">
               <img class="mx-auto" src="assets/alert-error.png" alt="">
              <p class="font-bangla text-xl font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
              <h2 class="font-bangla text-3xl font-bold">নেক্সট Lesson এ যান</h2>
        </div>`;

    }
    
    // lesson select when clicked
    const allButtons = document.querySelectorAll("#level-container button");
    allButtons.forEach(btn => btn.classList.add("btn-outline"));
    if(clickedBtn) clickedBtn.classList.remove("btn-outline");

    words.forEach(word=>{
        // console.log(word);
      const card = document.createElement("div")
      card.innerHTML = `
            <div class="bg-white text-center py-10 px-5 rounded-xl shadow-sm space-y-4">
            <h2 class="text-3xl font-semibold ">${word.word?word.word : "শব্দ পাওয়া যায়নি"}</h2>
            <p>Meaning / Pronunciation </p>
            <div class="font-bangla text-2xl font-semibold">"${word.meaning ?word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ?word.pronunciation : "উচ্চারণ পাওয়া যায়নি"}"</div>
                <div class="flex justify-between items-center">
        <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
        <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
    </div>
        </div>
      `;
    wordContainer.append(card);  
        
    }) 

    manageSpinner(false);
    
};



  

const displayLesson = (lessons) => {
    // console.log(lessons);
    const levelContainer = document.getElementById("level-container")
    levelContainer.innerHTML = "";

    for(let lesson of lessons)
     {   const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
        <button onclick= "loadLevelWord(${lesson.level_no}, this)" class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}</button>`;

        levelContainer.append(btnDiv);
     }  
};


loadLessons();



document.getElementById("btn-search").addEventListener("click", () => {
    
    const input = document.getElementById("input-search");
    const searchValue = input.value.trim().toLowerCase();
    console.log(searchValue);
  
    fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res)=> res.json())
    .then((data) => {
         const allWords = data.data;
        //  console.log(allWords);
         const filterWords = allWords.filter(word=>
        word.word.toLowerCase().includes(searchValue));
        console.log(filterWords);
        displayLevelWord(filterWords);
    });
})