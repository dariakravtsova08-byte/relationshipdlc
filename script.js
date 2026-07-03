/* ==========================================
        Relationship DLC
        script.js
========================================== */

// ------------------------------
// Loader
// ------------------------------

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.style.display = "none";

        }, 800);

    }, 3000);

});

// ------------------------------
// Smooth Scroll Button
// ------------------------------

function scrollToSection(id){

    const section = document.getElementById(id);

    if(section){

        section.scrollIntoView({

            behavior:"smooth"

        });

    }

}

// ------------------------------
// Reveal Animation
// ------------------------------

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:.15

}

);

document.querySelectorAll(".page").forEach(section=>{

observer.observe(section);

});

// ------------------------------
// Bucket List Progress
// ------------------------------

function updateBucketProgress(){

    const categories = document.querySelectorAll(".category");

    let totalCards = 0;
    let totalDone = 0;

    const summaryItems =
        document.querySelectorAll(".category-summary span");

    categories.forEach((category,index)=>{

        const cards =
            category.querySelectorAll(".bucket-card.selectable");

        if(cards.length===0) return;

        const done =
            category.querySelectorAll(".bucket-card.selected").length;

        const percent =
            Math.round(done/cards.length*100);

        const progress =
            category.querySelector(".progress-value");

        if(progress){

            progress.textContent = percent + "%";

        }

        if(summaryItems[index]){

            summaryItems[index].textContent =
            percent + "%";

        }

        totalCards += cards.length;
        totalDone += done;

    });

    const overall =
        Math.round(totalDone/totalCards*100);

    document.querySelector(".overall-percent").textContent =
        overall + "%";

    document.querySelector(".progress-fill").style.width =
        overall + "%";

    document.querySelector(".remaining strong").textContent =
        (totalCards-totalDone) +
        " совместных приключений ♡";

}

document
.querySelectorAll(".bucket-card.selectable")
.forEach(card=>{

    card.addEventListener("click",()=>{

        card.classList.toggle("selected");

        updateBucketProgress();

    });

});

updateBucketProgress();

// ------------------------------
// Favorite Hearts
// ------------------------------

document.querySelectorAll(".favorite-btn").forEach(button => {

    button.addEventListener("click", (event) => {

        event.stopPropagation();

        button.classList.toggle("active");

        button.innerHTML =
            button.classList.contains("active")
            ? "♥"
            : "♡";

    });

});

// ------------------------------
// Memory Cards
// ------------------------------

document.querySelectorAll(".memory-card").forEach(card=>{

card.addEventListener("click",()=>{

card.classList.toggle("selected");

});

});

// ------------------------------
// Tiny Tilt Effect
// ------------------------------

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX/card.offsetWidth-.5;

const y=e.offsetY/card.offsetHeight-.5;

card.style.transform=

`rotate(${x*5}deg)
translateY(-6px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="";

});

});

// ------------------------------
// Floating Hearts
// ------------------------------

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML=["🤍","🌸","♡","🩷","💗"][Math.floor(Math.random()*5)];

heart.className="floatingHeart";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=

20+Math.random()*20+"px";

heart.style.animationDuration=

5+Math.random()*5+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

},900);

// ------------------------------
// Polaroid Hover
// ------------------------------

document.querySelectorAll(".polaroid, .photo-polaroid").forEach(photo=>{

photo.addEventListener("mouseenter",()=>{

photo.style.transform="rotate(0deg) scale(1.04)";

});

photo.addEventListener("mouseleave",()=>{

photo.style.transform="";

});

});

// ------------------------------
// Cute Console Message
// ------------------------------

console.log(

"%cRelationship DLC v26.2 ❤️",

"font-size:22px;color:#d88ea8;font-family:cursive;"

);

console.log(

"%cMade with love.",

"font-size:14px;color:#888;"

);

// ------------------------------
// Footer Year
// ------------------------------

const footer=document.querySelector("footer p");

if(footer){

footer.innerHTML=

`Relationship DLC • made with love ♡`;

}
/* ==========================================
        AI PHOTO
========================================== */

const aiSection = document.querySelector(".ai-section");

if(aiSection){

    const aiObserver = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                const photo = document.querySelector(".ai-polaroid");

                if(photo){

                    setTimeout(()=>{

                        photo.classList.add("show-photo");

                    },500);

                }

            }

        });

    },{

        threshold:.45

    });

    aiObserver.observe(aiSection);

}