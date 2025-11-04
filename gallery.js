// Direct array of art pieces
// const artPieces = [
//   {"id":1,"title":"Sunset Overdrive","artist":"Alice Brown","image":"assets/images/art1.jpg"},
//   {"id":2,"title":"Mystic Forest","artist":"John Doe","image":"assets/images/art2.jpg"},
//   {"id":3,"title":"Abstract Dreams","artist":"Clara Smith","image":"assets/images/art3.jpg"},
//   {"id":4,"title":"Modern Lines","artist":"David Lee","image":"assets/images/art4.jpg"},
//   {"id":5,"title":"Ocean Waves","artist":"Emily Rose","image":"assets/images/art5.jpg"},
//   {"id":6,"title":"Golden Horizon","artist":"Mark Twain","image":"assets/images/art6.jpg"},
//   {"id":7,"title":"City Lights","artist":"Sophia Lane","image":"assets/images/art7.jpg"},
//   {"id":8,"title":"Silent Forest","artist":"Liam Gray","image":"assets/images/art8.jpg"}
// ];

const artPieces = [
  {
    id: 1,
    title: "Sunset Overdrive",
    artist: "Alice Brown",
    image: "https://images.pexels.com/photos/34499975/pexels-photo-34499975.jpeg?_gl=1*bva79m*_ga*MTA5OTg3NTk2NS4xNzM4NzM2NjI4*_ga_8JE65Q40S6*czE3NjE4MTc5NzMkbzgwJGcxJHQxNzYxODE4MTY0JGo0NiRsMCRoMA.."
  },
  {
    id: 2,
    title: "Mystic Forest",
    artist: "John Doe",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    title: "Abstract Dreams",
    artist: "Clara Smith",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=500&q=80"
  },
 {
  id: 4,
  title: "Modern Lines",
  artist: "David Lee",
  image: "https://plus.unsplash.com/premium_photo-1676391702953-f6ef6316eb0a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=872"

 }
,
  {
    id: 5,
    title: "Ocean Waves",
    artist: "Emily Rose",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    title: "Golden Horizon",
    artist: "Mark Twain",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 7,
    title: "City Lights",
    artist: "Sophia Lane",
    image: "https://images.unsplash.com/photo-1612171566867-1ba2371b5a7a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1366"
  },
  {
    id: 8,
    title: "Silent Forest",
    artist: "Liam Gray",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=500&q=80"
  },


   {
    title: "The Abstract Flow",
    artist: "Clara Evans",
    image: "https://images.unsplash.com/photo-1612828639371-fdfe722d8900?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387"
  },
  {
    title: "Color Symphony",
    artist: "Liam Turner",
    image: "https://images.unsplash.com/photo-1496317899792-9d7dbcd928a1?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Silent Canvas",
    artist: "Mia Carter",
    image: "https://images.unsplash.com/photo-1726083518543-649032a0055e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=435"
  },
  {
    title: "Lines of Thought",
    artist: "Noah James",
    image: "https://plus.unsplash.com/premium_photo-1692650759822-89c00eec33ba?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=879"
  },
  {
    title: "Dream in Blue",
    artist: "Ava Wilson",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Fragments of Time",
    artist: "Oliver Reed",
    image: "https://plus.unsplash.com/premium_photo-1680265342674-1dbeafc588ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=435"
  },
  {
    title: "Beyond the Frame",
    artist: "Sophia Moore",
    image: "https://plus.unsplash.com/premium_photo-1706727287971-e5cc30ff178b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387"
  },
  {
    title: "Shades of Silence",
    artist: "Ethan Scott",
    image: "https://images.unsplash.com/photo-1746644270100-cc5d43136277?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774"
  },
  {
    title: "The Hidden Layers",
    artist: "Grace Hill",
    image: "https://images.unsplash.com/photo-1530791224755-15be9a34c545?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
  },
  {
    title: "Echoes of Color",
    artist: "Jack Bennett",
    image: "https://images.unsplash.com/photo-1677064731430-53b894e7816d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1517"
  },
  {
    title: "Abstract Illusion",
    artist: "Sofia Brooks",
    image: "https://plus.unsplash.com/premium_photo-1751587405093-47f0150b9812?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1374"
  },
  {
    title: "A Moment in Paint",
    artist: "Luca Harper",
    image: "https://plus.unsplash.com/premium_photo-1673549535491-8968b0d1009a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
  }

];

// Featured art on home page
/*const featuredContainer = document.getElementById("featured-art-container");
if(featuredContainer){
  artPieces.slice(0,4).forEach(art=>{
    const card = document.createElement("div");
    card.className = "art-card";
    card.innerHTML = `<img src="${art.image}" alt="${art.title}"><h3>${art.title}</h3><p>${art.artist}</p>`;
    featuredContainer.appendChild(card);
  });
}*/

// Full gallery
const galleryContainer = document.getElementById("gallery-container");
if(galleryContainer){
  artPieces.forEach(art=>{
    const card = document.createElement("div");
    card.className = "art-card";
    card.innerHTML = `<img src="${art.image}" alt="${art.title}"><h3>${art.title}</h3><p>${art.artist}</p>`;
    galleryContainer.appendChild(card);
  });
}

const featuredContainer = document.getElementById("featured-art-container");

featuredContainer.innerHTML = artPieces.map(piece => `
  <div class="art-card">
    <img src="${piece.image}" alt="${piece.title}">
    <div class="art-info">
      <h3>${piece.title}</h3>
      <p>by ${piece.artist}</p>
    </div>
  </div>
`).join("");