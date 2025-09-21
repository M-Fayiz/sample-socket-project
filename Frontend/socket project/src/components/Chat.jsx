import { useState, useEffect } from "react";
import io from "socket.io-client";


const socket = io("http://localhost:3000");

function ChatApp() {
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");
  const [room,setRoom]=useState('')

  useEffect(() => {
    
    socket.on("recieve-message", (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    
    return () => {
      socket.off("message");
    };
  }, []);

  
  const sendMessage = () => {
    if (messageInput.trim() !== "") {
      socket.emit("send-message", messageInput);
      setMessageInput("");
    }
  };
  const sendRomm=()=>{
    if(room.trim()==""){
      socket.emit("message",messages,room)
    }
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
  <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-xl border border-gray-200">
    {/* Header */}
    <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
      💬 Chat App
    </h1>

    {/* Messages Section */}
    <div className="mb-4 h-72 overflow-y-auto bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-inner">
      {messages.length === 0 ? (
        <p className="text-center text-gray-400 italic">No messages yet</p>
      ) : (
        messages.map((message, index) => (
          <div
            key={index}
            className={`p-3 my-2 max-w-[80%] rounded-xl shadow-sm transition transform hover:scale-[1.02] ${
              index % 2 === 0
                ? "bg-blue-500 text-white self-end ml-auto"
                : "bg-gray-200 text-gray-800 mr-auto"
            }`}
          >
            {message}
          </div>
        ))
      )}
    </div>

    {/* Input Section */}
    <div className="">

    <div className="flex items-center space-x-2">
      <input
        type="text"
        value={messageInput}
        onChange={(e) => setMessageInput(e.target.value)}
        placeholder="Type your message..."
        className="w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={sendMessage}
        className="bg-blue-500 px-4 py-2 rounded-xl text-white font-medium shadow-md hover:bg-blue-600 active:scale-95 transition"
      >
        Send
      </button>
    </div>
    <div className="flex items-center space-x-2">
      <input
        type="text"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
        placeholder="Type your message..."
        className="w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={sendRomm}
        className="bg-blue-500 px-4 py-2 rounded-xl text-white font-medium shadow-md hover:bg-blue-600 active:scale-95 transition"
      >
        Join
      </button>
    </div>
    </div>
  </div>
</div>

  );
}

export default ChatApp;