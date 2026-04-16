
const inputEl=document.getElementById("input")
const infoTextEl=document.getElementById("info-text")
const meaningContainerEl=document.getElementById("meaning-container")
const titleEl=document.getElementById("title")
const meaningEl=document.getElementById("meaning")
const audioEl=document.getElementById("audio")
const searchBtn=document.getElementById("searchBtn")

let isLoading=false;
async function fetchAPI(word){
    console.log("fetchApi called with",word);
    if(isLoading) return;//stop multiple requests
    isLoading=true;

    try {

        infoTextEl.style.display="block";
         meaningContainerEl.style.display="none"
        infoTextEl.innerText=`searching the meaning of"${word}"`
         const url=`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    const result =await fetch(url).then((res)=>res.json());
    console.log("API result:",result);
    if(result.title){
    meaningContainerEl.style.display="block";
    infoTextEl.style.display="none";
    titleEl.innerText=word;
    meaningEl.innerText="N/A";
    audioEl.style.display="none";

    }else{

    infoTextEl.style.display="none";
    meaningContainerEl.style.display="block";
    titleEl.innerText=result[0].word;
    meaningEl.innerText=result[0].meanings[0].definitions[0].definition;
    const audioSrc=result[0].phonetics[0]?.audio;
    if(audioSrc){
        audioEl.src=audioSrc;
        audioEl.style.display="inline-flex";
        console.log("Audio found:",audioSrc);
    }else{
              audioEl.style.display="none";
              console.log("No audio available for this word");
    }
    }
    } catch (error) {
        console.log("Error happened:",error);
        infoTextEl.innerText=`an error happened try again later`
    }finally{
        isLoading=false;
    }
 
}


inputEl.addEventListener("keyup",(e)=>{
    if(e.target.value && e.key==="Enter"){
        fetchAPI(e.target.value)
    }
    searchBtn.addEventListener("click",()=>{
        const word=inputEl.value;
        if(word){
            fetchAPI(word);
        }
    });
});
