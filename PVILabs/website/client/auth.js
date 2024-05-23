const users  = [{login: 'test1', key: '1'}, {login: 'test2', key: '2'}, {login: 'test3', key: '3'}];

function addUserData(event){
    event.preventDefault();

    for(let i = 0; i < users.length; i++){
        if(users[i].login === document.getElementById("login").value){
            localStorage.setItem("login", document.getElementById("login").value);
            localStorage.setItem("password", document.getElementById("password").value);
            localStorage.setItem("key", users[i].key);

            window.location.href = "../client/client.html";
        }
    }
}



