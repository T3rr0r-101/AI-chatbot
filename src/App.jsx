import { useState } from "react";
//import { Assistant } from "./assistants/googleai";
import { Assistant } from "./assistants/openai";
import { Chat } from "./components/chat/Chat";
import { Controls } from "./components/Controls/Controls";
import styles from "./App.module.css";



function App() {
  const assistant = new Assistant();
  const[messages,setMessages]=useState([]);

  function addMessage(Message){
    setMessages((prevMessages) => [...prevMessages,Message]);
  }

  async function handleContentSend(content){
    addMessage({content,role:"user"});
    try {
      const result = await assistant.chat(content,messages)
          addMessage({content: result ,role:"assistant"});

    } catch (error) {
      addMessage({content: "Sorry , I could not process the  request at the moment. Please try again" ,role:"system"})
    }
  }

 return (
    <div className={styles.app}>
      <header className={styles.header}>
        <img className={styles.logo} src="/companion.png" />
        <h2 className={styles.title}>AI Chatbot</h2>
      </header>
      <div className={styles.chatcontainer}>
        <Chat messages={messages} />
      </div>
      <Controls  onSend={handleContentSend}/>
    </div>
  );
}


export default App;
