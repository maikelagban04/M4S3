
const imgContainer = document.querySelector('albumRow');

//funzione con fetch per i risultati
function getPhotos() {

    fetch('https://api.pexels.com/v1/search?query=cane', {
        headers: {
            'Authorization': 'zjBTZrOaLqE1GB2YENRXZc8neCxyNFmzBoAZJWaNmHJfLvrJabU5ldTm'
        }
    })
        .then((response) => response.json())
        .then((data) => {
                console.log(data);
                displayPhotos(data.photos);
            })
            .catch((error) => console.error('Error:', error))
    
}
getPhotos();
function displayPhotos(photos) {
photos.foreach(photo => {
    const imgCard = cardImg(photo);
    albumnRow.appendChild(imgCard);
});
}
function cardImg(photo) {
/*

*/
const colImg= document.createElement('div');
colImg.classList.add('col-md-4', 'mb-4');

const card = document.createElement('div');
card.classList.add('card');
colImg.appendChild(card);
const img = document.createElement('img');
img.classList.add('card-img-top');
img.src = photo.src.medium;
img.alt = photo.photographer;
card.appendChild(img);
return colImg; 
}

//funzione che riceve i risultati e fa il ciclo sui risultati
//funzione che crea le card e le appende al container