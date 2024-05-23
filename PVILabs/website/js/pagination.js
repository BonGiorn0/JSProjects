export let data = [
    { group: "PZ-24", firstName: "1FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 1},
    { group: "PZ-24", firstName: "2FGH", lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 0},
    { group: "PZ-24", firstName: "3FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    { group: "PZ-24", firstName: "4FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 1},
    { group: "PZ-24", firstName: "5FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 1},
    { group: "PZ-24", firstName: "6FGH", lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 0},
    { group: "PZ-24", firstName: "7FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    { group: "PZ-24", firstName: "8FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    { group: "PZ-24", firstName: "9FGH", lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 1},
    { group: "PZ-24", firstName: "10FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    { group: "PZ-24", firstName: "11FGH", lastName:"fdf", gender: "M", birthday: "2004-10-03", status: 0},
    { group: "PZ-24", firstName: "12FGH", lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 0},
    { group: "PZ-24", firstName: "13FGH", lastName:"fdf", gender: "F", birthday: "2004-10-03", status: 1},
];


export let state = {
    querySet: data,
    page: 1,
    rows: 4
}

export function pageButtons(pages){
    let wrapper = document.getElementById("pagination-wrapper");
    wrapper.innerHTML = "";

    wrapper.innerHTML += `<button id="prevPage"><</button>`

    for(let page = 1; page <= pages; page++){
        if(state.page != page){
            wrapper.innerHTML += `<button value=${page} class="pageBtn">${page}</button>`;
        }
        else{
            wrapper.innerHTML += `<button value=${page} class="pageBtn activePage">${page}</button>`
        }
    }

    wrapper.innerHTML += `<button id="nextPage">></button>`    
}

export function changePage(){
    let buttons = document.querySelectorAll(".pageBtn");

    buttons.forEach((button) => {
        button.addEventListener("click", event=>{
            let btn = Number(event.target.value);
            if(state.page == btn){
                return;
            }
            else{
                state.page = btn;
                buildTable();
                initBtn();
                pagination(state.querySet, state.page, state.rows);
            }
        });
    });

    let prevBtn = document.querySelector('#prevPage');
    let nextBtn = document.querySelector('#nextPage');

    let pages = Math.ceil(state.querySet.length/state.rows);

    prevBtn.addEventListener('click', event=>{
        if(state.page > 1)
        {
            state.page -= 1;
            buildTable();
            initBtn();
            pagination(state.querySet, state.page, state.rows);
        }
    });

    nextBtn.addEventListener('click', event=>{
        if(state.page < pages)
        {
            state.page += 1;
            buildTable();
            initBtn();
            pagination(state.querySet, state.page, state.rows);
        }
    });
}

export function pagination(querySet, page, rows){
    var trimStart = (page - 1) * rows;
    var trimEnd = trimStart + rows;

    var trimData = querySet.slice(trimStart, trimEnd);
    var pages = Math.ceil(querySet.length/rows);

    return {
        querySet: trimData,
        pages: pages
    }
}

export function buildTable(){
    //let table = $('#tableBody');

    console.log(data);

    let trimData = pagination(state.querySet, state.page, state.rows);
    document.querySelector("#tableBody").innerHTML = ''; // clear table body

    //table.innerHTML ='';

    for(let i = 0; i < trimData.querySet.length; i++)
    {
        let color = "";
        if(trimData.querySet[i].status == 1){
            color = "itemStatusActive";
        }else{
            color = "itemStatus";
        }

        let row = `<tr class="dataRow" align="center">
                     <td><input type="checkbox" class="checkStatus" name="row4"></td>
                     <td> ${trimData.querySet[i].group} </td>            
                     <td> ${trimData.querySet[i].firstName + " " + trimData.querySet[i].lastName} </td>
                     <td> ${trimData.querySet[i].gender} </td>
                     <td> ${new Date(trimData.querySet[i].birthday).toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric' })} </td>
                     <td> <div class="${color}" style="background-color = ${color};"></div> </td>
                     <td> 
                        <div class="rowOptions"> 
                             <div class="editRow" ><i class="fa-regular fa-pen-to-square fa-xl"></i></div>
                             <div class="deleteRow" ><i class="fa-solid fa-x fa-xl"></i></div> 
                        </div> 
                     </td>
                   </tr>`;

        document.querySelector("#tableBody").innerHTML += row;
        //table.innerHTML += row;
    }
    
    //console.log(table);

    pageButtons(trimData.pages);
    changePage();
}