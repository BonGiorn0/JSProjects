const socket = io('ws://localhost:4000');

const form = document.getElementById('form');
const input = document.getElementById('messageInput');
const messages = document.getElementById('messages');
const sendButton = document.getElementById('sendButton')

const users  = [{login: 'test1', key: '1'}, 
                {login: 'test2', key: '2'}, 
                {login: 'test3', key: '3'}];
const chats = [];
const userId = localStorage.getItem('key'); 
if(!userId){
  window.location.href = "../client/auth.html"
}
//socket.emit('joinRoom', chats[0]);

let roomId;
let currentUser = localStorage.getItem('login');
document.getElementById("username").textContent = currentUser;
let currentChat = chats[0];


socket.on('chatMessage', (msg) => {
  if(msg.roomId != roomId){
    return;
  }
  createMsgBox(msg);
});

async function getMessages() {
  const request = await fetch("http://localhost:4000/message-history", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const fetchedData = await request.json();
  const data = fetchedData.records;

  console.log('mengadaba', data);

  data.map((message) => {
    createMsgBox(message);
  });
}

function doS(event) {
    event.preventDefault();
    console.log('=')
    
    if (input.value) {
        socket.emit('chatMessage', {
          roomId: roomId,
          message: input.value,
          sender: userId,
        });
        console.log(input.value)
        input.value = '';
        console.log(input.value)
    }
}

sendButton.addEventListener("click",doS)

initChats();

function initChats(){
  chats.push("All");
  roomId = chats[0];

  for(let i = 0; i < users.length; i++){
    if(userId != users[i].key)
    {
      chats.push(users[i].key);
    }
  }
  
  initChatsHTML();
  socket.emit('joinRoom', chats[0]);
  getMessages();

  function initChatsHTML(){
    document.getElementById("chatRoom").innerHTML = '' 
    document.getElementById("chatRoom").innerHTML += `<span>Chat room</span>
                                                          <div class="room" keys="All">
                                                              <div class="chatRoomIcon"></div>
                                                              <div class="chatRoomText">All</div>
                                                          </div>`

    for(let i = 0; i < users.length; i++){
      if(userId != users[i].key)
      {
        console.log("try insert key", users[i].key)
        document.getElementById("chatRoom").innerHTML += `<div class="room" keys=${users[i].key}>
                                                              <div class="chatRoomIcon"></div>
                                                              <div class="chatRoomText">${users[i].login}</div>
                                                          </div>`
      }
    }

    let roomsBtn = document.getElementsByClassName("room");

    for(let i = 0; i < roomsBtn.length; i++){
      roomsBtn[i].addEventListener("click",(event)=>{
        if(roomsBtn[i].getAttribute("keys") == "All"){
          socket.emit('joinRoom', chats[0]);
          roomId = chats[0];
          messages.innerHTML = ''; 
          document.getElementById("ChatRoomWith").textContent = `Chat room - All`
          getMessages();
        }else{
          let key1 = parseInt(roomsBtn[i].getAttribute("keys"));
          let key2 = userId;

          roomId = (key1 >= key2)?(`${key2}-${key1}`):(`${key1}-${key2}`)
          console.log("room - ", roomId);

          let otherUser;
          for(let i = 0; i < users.length; i++){
            if(String(key1) === users[i].key){
              otherUser = users[i].login;
            }
          }
          document.getElementById("ChatRoomWith").textContent = `Chat room - ${otherUser}`;

          socket.emit('joinRoom', roomId);

          messages.innerHTML = '';
          getMessages();
        }
      });
    }
  }
}

function createMsgBox(msg){
  let flag = (msg.sender === userId)?(true):(false);

  if(flag){
    const item1 = document.createElement('li');
    const item2 = document.createElement('li');
    item1.innerHTML += `
                            <div class="message-i"> 
                                    <div class="message-i-icon">${currentUser}</div>
                                    <div class="message-i-text">${msg.message}</div>
                            </div>
                       `
    item2.innerHTML += `
                            <div class="message-o"> 
                                    <div class="chatRoomIcon"></div>
                                    <div class="message-o-text"></div>
                            </div>
                       `;
    item2.setAttribute("style", "visibility: hidden; width: 1px;");
    messages.append(item1);
    messages.append(item2);
  }else{
    let otherUser;
    for(let i = 0; i < users.length; i++){
      if(msg.sender === users[i].key){
        otherUser = users[i].login;
      }
    }
    const item = document.createElement('li');
    item.innerHTML += `
                              <div class="message-o"> 
                                 <div class="message-o-icon">${otherUser}</div>
                                 <div class="message-o-text">${msg.message}</div>
                              </div>
                         `;
    messages.append(item);
  }
}
