let arr = [
    {
        team: 'MI',
        fullName: 'Mumbai Indians',
        captain: 'Hardik Pandya',
        trophies: 5,
        primary: 'blue',
        secondary: 'gold'
    },
    {
        team: 'CSK',
        fullName: 'Chennai Super Kings',
        captain: 'Ruturaj Gaikwad',
        trophies: 5,
        primary: 'yellow',
        secondary: 'blue'
    },
    {
        team: 'RCB',
        fullName: 'Royal Challengers Bengaluru',
        captain: 'Rajat Patidar',
        trophies: 1,
        primary: 'red',
        secondary: 'black'
    },
    {
        team: 'KKR',
        fullName: 'Kolkata Knight Riders',
        captain: 'Ajinkya Rahane',
        trophies: 3,
        primary: 'purple',
        secondary: 'gold'
    },
    {
        team: 'SRH',
        fullName: 'Sunrisers Hyderabad',
        captain: 'Pat Cummins',
        trophies: 1,
        primary: 'orange',
        secondary: 'black'
    },
    {
        team: 'RR',
        fullName: 'Rajasthan Royals',
        captain: 'Riyan Parag',
        trophies: 1,
        primary: 'pink',
        secondary: 'blue'
    },
    {
        team: 'DC',
        fullName: 'Delhi Capitals',
        captain: 'Axar Patel',
        trophies: 0,
        primary: 'blue',
        secondary: 'red'
    },
    {
        team: 'PBKS',
        fullName: 'Punjab Kings',
        captain: 'Shreyas Iyer',
        trophies: 0,
        primary: 'red',
        secondary: 'silver'
    },
    {
        team: 'GT',
        fullName: 'Gujarat Titans',
        captain: 'Shubman Gill',
        trophies: 1,
        primary: 'navy',
        secondary: 'gold'
    },
    {
        team: 'LSG',
        fullName: 'Lucknow Super Giants',
        captain: 'Rishabh Pant',
        trophies: 0,
        primary: 'blue',
        secondary: 'orange'
    }
];

let btn = document.querySelector('button');
let box = document.querySelector('#box');
let teamCode = document.querySelector('#team-code');
let teamName = document.querySelector('#team-name');
let teamCaptain = document.querySelector('#team-captain');
let teamTrophies = document.querySelector('#team-trophies');

btn.addEventListener("click", function () {
    let num = Math.floor(Math.random() * arr.length);
    let team = arr[num];

    teamCode.textContent = team.team;
    teamName.textContent = team.fullName;
    teamCaptain.textContent = team.captain;
    teamTrophies.textContent = team.trophies;
    box.style.background = `linear-gradient(135deg, ${team.primary}, ${team.secondary})`;
});
