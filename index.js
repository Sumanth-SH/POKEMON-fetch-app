// Fetch = Function used for making HTTP reqests to fetch resources. 
//         (JSON style data, images, files)
//         Simplifies asynchronous data fetching in JavaScript and 
//         used for interacting with APIs to retrieve and send data
//         asynchronously over the web. 
//         fetch(url, {options})


async function fetchData(){
    try{

       const pokemonName = document.getElementById("pokemonName").value.toLowerCase(); 
       const response =await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`); 

       if(!response.ok){
            throw new Error("Couldn't fetch the data")
       }

       const data = await response.json(); 
       const imgElement = document.getElementById("pokemonSprite"); 

       imgElement.src = data.sprites.front_default; 
       imgElement.style.display = "block"; 

    }
    catch(error){
        console.log(error); 
    }
}

