// Hardcoded vote counts: change these to update the chart
let favour = 50;
let against = 25;

let totalEl = document.querySelector('.totalVotes');



let favourBar = document.querySelector('.barFavour');
let againstBar = document.querySelector('.barAgainst');

let favourStat = document.querySelector('.stat-num.favourVotes');
let againstStat = document.querySelector('.stat-num.againstVotes');




function updatePoll(favourVotes, againstVotes){

    totalVotes = favourVotes + againstVotes;
    // Percent of the total for each side (0 if nobody has voted yet)
let favourPerc = totalVotes > 0 ? (favourVotes / totalVotes) * 100 : 0;
let againstPerc = totalVotes > 0 ? (againstVotes / totalVotes) * 100 : 0;

    // The CSS shows this text above each bar (content: attr(data-percent))
favourBar.dataset.percent = favourPerc.toFixed(1) + '%';
againstBar.dataset.percent = againstPerc.toFixed(1) + '%';

    favourBar.style.height = favourPerc + '%';
    againstBar.style.height = againstPerc + '%';

    favourStat.textContent = favourVotes;
    againstStat.textContent = againstVotes;

    totalEl.textContent = totalVotes;
    
}

async function vote(option){
    try{
         let res = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ option: option })
    });

    let data = await res.json();
    favour = data.favour;
    against = data.against;
    updatePoll(data.favour, data.against);
    }catch(err){
        console.error('Error voting:', err);
    }
}

    document.querySelector('.btnFavour').addEventListener('click', () =>{
        favour++;
        vote('favour');
    });
    document.querySelector('.btnAgainst').addEventListener('click', () =>{
          against++;
          vote('against');
    });

// Short delay so the bars start at 0 and grow up
setTimeout(() => {

updatePoll();

}, 100);