const elkData = [
    { year: 1968, count: 3172 },
    { year: 1994, count: 19045 },
    { year: 2005, count: 9545 },
    { year: 2010, count: 4635 },
    { year: 2013, count: 3915 },
    { year: 2018, count: 7579 },
    { year: 2019, count: 5800 },
    { year: 2022, count: 6673 },
    { year: 2024, count: 5597 }
];

const wolfData = [
    { year: 1968, count: 0 },
    { year: 1995, count: 14 },
    { year: 2003, count: 174 },
    { year: 2008, count: 124 },
    { year: 2020, count: 123 }
];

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
const wolfSlider = document.getElementById("wolfSlider");
const huntSlider = document.getElementById("huntSlider");
const wolfStart = document.getElementById("wolfStart");
const huntOut = document.getElementById("huntOut");
const runBtn = document.getElementById("runBtn");
const chart = document.getElementById("chart");
const ctx = chart.getContext("2d");
const choices = document.querySelectorAll(".choice");
const answer = document.getElementById("answer");
const timelineExplain = document.getElementById("timelineExplain");
const rippleExplain = document.getElementById("rippleExplain");
const simExplain = document.getElementById("simExplain");

function latest(list, year)
{
    let point = list[0];
    for (const d of list)
    {
        if (d.year <= year)
        {
            point = d;
        }
    }
    return point.count;
}

function updateYear() 
{
    const year = Number(yearSlider.value);
    yearOut.textContent = year;

        const elk = latest(elkData, year);
    const wolves = latest(wolfData, year);

    elkBar.style.width = (elk / 20000 * 100) + "%";
    wolfBar.style.width = (wolves / 200 * 100) + "%";
    elkNum.textContent = elk.toLocaleString();
    wolfNum.textContent = wolves;

    if (year < 1995)
    {
        caption.textContent = "There are no wolves in Yellowstone, leaving the elk with only a few predators. As a result, they crowd the park and overconsume plant life.";
    }
    else
    {
        caption.textContent = "After 70 years, the wolves are brought back. What happens to the elk populations?";
    }
    
    if (year >= 1995)
    {
        timelineExplain.classList.remove("hidden");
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

    if (wolvesOn)
    {
        setTimeout(function()
        {
            rippleExplain.classList.remove("hidden");
        }, 2000);
    }
}

function updateLabels()
{
    wolfStart.textContent = wolfSlider.value;
    huntOut.textContent = huntSlider.value + "%";
}

function runSim(startWolves, huntRate)
{
    let elk = 12000;
    let wolves = startWolves;
    const history = [];

    for (let step = 0; step < 160; step++)
    {
        const elkBorn = 0.3 * elk * (1 - elk / 20000);
        const elkEaten = 0.004 * elk * wolves;
        const elkHunted = huntRate * elk;
        const elkChange = elkBorn - elkEaten - elkHunted;

        const wolvesBorn = 0.00008 * elk * wolves;
        const wolvesDied = 0.3 * wolves;
        const wolfChange = wolvesBorn - wolvesDied;

        elk = Math.max(0, elk + elkChange * 0.25);
        wolves = Math.max(0, wolves + wolfChange * 0.25);

        history.push({ elk: elk, wolves: wolves });
    }

    return history;
}

function handleRun()
{
    const startWolves = Number(wolfSlider.value);
    const huntRate = Number(huntSlider.value) / 100;
    const history = runSim(startWolves, huntRate);

    const last = history[history.length - 1];
    console.log("After 40 years: " + Math.round(last.elk) + " elk, " + Math.round(last.wolves) + " wolves");
    drawChart(history);
}

function onRunClick()
{
    handleRun();
    simExplain.classList.remove("hidden");
}

function drawChart(history)
{
    ctx.clearRect(0, 0, chart.width, chart.height);

    ctx.beginPath();
    ctx.strokeStyle = "#7a4b26";
    ctx.lineWidth = 2;
    for (let i = 0; i < history.length; i++)
    {
        const x = i / (history.length - 1) * chart.width;
        const y = chart.height - (history[i].elk / 20000 * chart.height);
        if (i == 0)
        {
            ctx.moveTo(x, y);
        }
        else
        {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = "#6a4c93";
    for (let i = 0; i < history.length; i++)
    {
        const x = i / (history.length - 1) * chart.width;
        const y = chart.height - (history[i].wolves / 200 * chart.height);
        if (i == 0)
        {
            ctx.moveTo(x, y);
        }
        else
        {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
}

function showAnswer(event)
{
    const clicked = event.target;
    for(let i = 0; i < choices.length; i++)
    {
        choices[i].classList.remove("picked");
    }
    clicked.classList.add("picked");

    answer.textContent = "You picked \"" + clicked.textContent + "\". " + "Trick question! Actually, most scientists think of it as a mix of all these factors. Wolves were an important piece, but in nature, there are always multiple factors that cause major changes in an environment."
}

for(let i = 0; i < choices.length; i++)
{
    choices[i].addEventListener("click", showAnswer);
}
wolfSlider.addEventListener("input", updateLabels);
huntSlider.addEventListener("input", updateLabels);
toggleBtn.addEventListener("click", toggleWolves);
yearSlider.addEventListener("input", updateYear);
runBtn.addEventListener("click", onRunClick);

updateYear();
handleRun();
