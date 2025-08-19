const magazines = [
  // "https://flipboard.com/@thenewsdesk/the-latest-on-coronavirus-covid-19-t82no8kmz.rss",
  "https://flipboard.com/@dfletcher/india-tech-b2meqpd6z.rss",
  "https://flipboard.com/@dfletcher/india-tech-b2meqpd6z.rss",
  "https://flipboard.com/@thehindu/sportstarlive-rj3ttinvz.rss",
];

function accordionItem(title, accordionId) {
  return `
        <div class="accordion-item" id="card${accordionId}">
        <h2 class="accordion-header" id="heading${accordionId}">
            <button id="${accordionId}" class="btn" type="button" data-bs-toggle="collapse" data-bs-target= "#collapse${accordionId}" aria-expanded="true" aria-controls="collapse${accordionId}">
            <span class="material-symbols-outlined down" id="down${accordionId}"style="display: inline; color:grey;">
                keyboard_arrow_down
            </span>
            
            <h4 id="accordionItemId">
                ${title}
            </h4>
                  
        </h2>
        <div id="collapse${accordionId}" class="accordion-collapse collapse" aria-labelledby="heading${accordionId}" data-bs-parent="#accordionId">
            
        </div>
        </div>
    `
}

{
  /* <span class="material-symbols-outlined" id="upArrow">
                  keyboard_arrow_up
            </span> */
}
function createCarouselOuter(carouselId, carouselInnerId) {
  return `
    <div id="carouselControls${carouselId}" class="carousel slide" data-bs-ride="carousel">
    <div class="carousel-inner" id="carouselInner${carouselInnerId}">
    </div>

    <button class="carousel-control-prev" type="button" data-bs-target="#carouselControls${carouselId}" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
    </button>
    <button class="carousel-control-next" type="button" data-bs-target="#carouselControls${carouselId}" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
    </button>
    </div>
    
    `;
}
// function createCarouselInner(carouselInnerId){
//     return `
//         <div class="carousel-inner" id="carouselInner${carouselInnerId}">
//         </div>
//     `
// }
function createCarouselItem(carouselItemId, active) {
  return `
        <div class="carousel-item ${
          active ? "active" : ""
        }" id="${carouselItemId}">
        </div>
    `;
}
function createCarouselCard(items) {
  return `
    <div class="card">
        <img src="${items["enclosure"]["link"]}" class="card-img-top img-fluid carousel-image" alt="card image">
        <div class="card-body">
        <h5 class="card-title"><span></span>${items["title"]}</h5>
        <h6 class="card-subtitle text-muted">${items["author"]}</h6>
        <p class="card-subtitle text-secondary">${items["pubDate"]}</p>
        
        <p class="card-text">${items["description"]}</p>
        <a href="${items["link"]}" class="btn btn-primary" target="_blank">Read More</a>
        
        </div>
    </div>
    `;
  // <a href="${items["link"]}" class="stretched-link" target="_blank">Go somewhere</a>
}

function randomId() {
  // finding secure random id which are hard to replicate and find out by third parties
  // console.log(Math.random().toString(36).substring(2,9))
  return Math.random().toString(36).slice(2, 9);
}

async function addContent() {
  for (let i = 0; i < magazines.length; i++) {
    let url = magazines[i];
    // let response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${url}`)
    let response = await fetch(
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURI(url)}`
    );
    let data = await response.json();

    console.log("data", data);
    // if(i==0){
    //     data.feed.title = Covid-19
    // }

    // creating accordian
    let accordionId = randomId();
    let accodion = null;
    if (i == 0) {
      accodion = accordionItem("Covid-19", accordionId);
    } else {
      accodion = accordionItem(data.feed.title, accordionId);
    }

    document.getElementById("accordionId").innerHTML += accodion;

    if (i == 0) {
      document.getElementById(`collapse${accordionId}`).classList.add("show");
    }

    // Creating carousel
    let carouselId = randomId();
    // let carouselOuter = createCarouselOuter(carouselId)
    // document.getElementById(`collapse${accordionId}`).innerHTML = carouselOuter
    let carouselInnerId = randomId();
    // let carouselInner = createCarouselInner(carouselInnerId);
    // document.getElementById(`carousel${carouselId}`).innerHTML += carouselInner;
    let carouselOuter = createCarouselOuter(carouselId, carouselInnerId);
    document.getElementById(`collapse${accordionId}`).innerHTML = carouselOuter;

    // cards
    let items = data.items;
    // for (let j=0 ; j < items.length; j++){
    for (let j = 0; j < items.length; j++) {
      let card = createCarouselCard(items[j]);
      // document.getElementById(`carouselInner${carouselInnerId}`). innerHTML += card;

      let carouselItemId = randomId();
      let carouselItem = createCarouselItem(carouselItemId, j == 0);
      document.getElementById(`carouselInner${carouselInnerId}`).innerHTML +=
        carouselItem;
      document.getElementById(`${carouselItemId}`).innerHTML += card;
    }
  }
}
addContent();
// randomId();

// document.addEventListener("click", (e)=>{
//     let clickedBtn = e.target.closest('.btn');
//     console.log(clickedBtn);
//     let btnId = clickedBtn.id;
//     console.log(btnId)
//     // document.getElementsByClassName(`down`).style.display= "inline"
//     // document.getElementsByClassName(`up`).style.display = "none"
//     document.getElementById(`down${btnId}`).style.display= "none"
//     document.getElementById(`up${btnId}`).style.display = "inline"
// })

// import magazines from '../data/magazines.js';
// const accordion = document.getElementById("newsAccordion");

// async function fetchFeed(url) {
//   console.log(url);
//   const resp = await fetch(
//     `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`
//   );
//   const json = await resp.json();
//   return json.items.slice(0, 5);
// }

// function createCarouselHTML(id, articles) {
//   const items = articles

//     .map((article, idx) => {
//       console.log(article);
//       const href = article.link;
//       const imgSrc = article.enclosure.link;
//       console.log(imgSrc);

//       console.log(imgSrc);

//       return `
//         <div class="carousel-item${idx === 0 ? " active" : ""}">
//           <a href="${href}" target="_blank">
//             <img src="${imgSrc}" class="d-block w-100" alt="News Image">
//             <h1>
//               ${article.title}

//             </h1>
//             <p>
//             ${article.description}
//             </p>
//           </a>
//         </div>`;
//     })
//     .join("");

//   return `
//     <div id="carousel-${id}" class="carousel slide" data-bs-ride="carousel">
//       <div class="carousel-inner">${items}</div>
//       <button class="carousel-control-prev" type="button" data-bs-target="#carousel-${id}" data-bs-slide="prev">
//         <span class="carousel-control-prev-icon"></span>
//       </button>
//       <button class="carousel-control-next" type="button" data-bs-target="#carousel-${id}" data-bs-slide="next">
//         <span class="carousel-control-next-icon"></span>
//       </button>
//     </div>`;
// }

// function createAccordionItem(idx, topic, articles) {
//   const openClass = idx === 0 ? "show" : "";
//   const collapsed = idx === 0 ? "" : "collapsed";
//   console.log("topiic",topic);
//   return `
//     <div class="accordion-item">
//       <h2 class="accordion-header" id="heading-${idx}">
//         <button class="accordion-button ${collapsed}" type="button"
//           data-bs-toggle="collapse" data-bs-target="#collapse-${idx}"
//           aria-expanded="${idx === 0}" aria-controls="collapse-${idx}">
//           ${articles.title}
//         </button>
//       </h2>
//       <div id="collapse-${idx}" class="accordion-collapse collapse ${openClass}"
//         aria-labelledby="heading-${idx}" data-bs-parent="#newsAccordion">
//         <div class="accordion-body">
//           ${createCarouselHTML(idx, articles)}
//         </div>
//       </div>
//     </div>`;
// }

// async function renderAll() {
//   for (let i = 0; i < magazines.length; i++) {
//     const topic = magazines[i];

//     try {
//       const articles = await fetchFeed(topic);
//       const accordionHTML = createAccordionItem(i, topic, articles);
//       accordion.insertAdjacentHTML("beforeend", accordionHTML);
//     } catch (err) {
//       console.error(`Error loading feed ${topic.name}`, err);
//     }
//   }
// }

// renderAll();
