let arrProblems = [
    ["Crowdstrikes", 2024, "$5.50", "Family update tp security software"],
    ["Facebook", 2020, "$901M", "Misconfiguration of which caused downtime"],
    ["Citibank", 2020, "$328M", "Mistaken transfer"],
    ["Mars Climate Orbitor", 1999, "$327M", "Metric versus imperial measurement issue"]
];


//for loop to loop through the rows
for (let i=0; i <arrProblems.length; i++){
    //create a tr tag
    let tr = document.createElement("tr");

    // for loop for each column of data
    for (let j=0; j < arrProblems[i].length; j++){
        //create a tf tage for each piece of data in the row/array
        let td = document.createElement("td");


        //set the data from row i and column j to the td that I just created
        td.textContent = arrProblems[i][j];

        //add the td to the tr
        tr.appendChild(td);
    }



    //add the row to the table
    document.getElementById("tbleDatas").appendChild(tr);
}