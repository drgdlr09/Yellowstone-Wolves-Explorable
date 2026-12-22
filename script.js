const data = [
    { year: 1920, elk: 6000,  wolves: 40 },
    { year: 1930, elk: 8000,  wolves: 0 },
    { year: 1960, elk: 13000, wolves: 0 },
    { year: 1995, elk: 19000, wolves: 14 },
    { year: 2005, elk: 10000, wolves: 100 },
    { year: 2020, elk: 6000,  wolves: 95 }
]; //swap in real values later

const yearSlider = document.getElementById("yearSlider");
const yearOut = document.getElementById("yearOut");
const elkBar = document.getElementById("elkBar");
const wolfBar = document.getElementById("wolfBar");
const elkNum = document.getElementById("elkNum");
const wolfNum = document.getElementById("wolfNum");
const caption = document.getElementById("caption");
const toggleBtn = document.getElementById("toggleBtn");
const nodes = document.querySelectorAll(".node");
let wolvesOn = false;


function updateYear() 
{
    const year = Number(yearSlider.value);
    yearOut.textContent = year;

    let point = data[0];
    for (const d of data)
    {
        if (d.year <= year)
        {
            point = d;
        }
    }

    elkBar.style.width = (point.elk / 20000 * 100) + "%";
    wolfBar.style.width = point.wolves + "%";
    elkNum.textContent = point.elk;
    wolfNum.textContent = point.wolves;

    if (year < 1926)
    {
        caption.textContent = "The last wolves of Yellowstone are being hunted out of the park.";
    }
    else if (year < 1995)
    {
        caption.textContent = "There are no wolves in Yellowstone, leaving the elk with only a few predators. As a result, they crowd the park and overconsume plant life.";
    }
    else
    {
        caption.textContent = "The wolves are back. Watch what happens to the elk.";
    }
}

function toggleWolves()
{
    wolvesOn = !wolvesOn;

    if(wolvesOn)
    {
        toggleBtn.textContent = "Wolves: on";
    }
    else
    {
        toggleBtn.textContent = "Wolves: off";
    }

    for (let i = 0; i < nodes.length; i++)
    {
        nodes[i].style.transitionDelay = (i * 0.3) + "s";
        nodes[i].classList.toggle("lit", wolvesOn);
    }
}

toggleBtn.addEventListener("click", toggleWolves);
yearSlider.addEventListener("input", updateYear);
updateYear();
