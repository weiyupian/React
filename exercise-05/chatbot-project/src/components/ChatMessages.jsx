import { ChatMessage } from './ChatMessage';
import './ChatMessages.css'
import { useAutoSroll } from '../ulities/AutoSroll';

export function ChatMessages({ chatMessages }) {
  // const chatMessagesRef = useRef(null);

  // useEffect(() => {
  //   const containerElem = chatMessagesRef.current;
  //   if (containerElem) {
  //     containerElem.scrollTop = containerElem.scrollHeight;
  //   }
  // }, [chatMessages]);
  const chatMessagesRef = useAutoSroll([chatMessages]);

  if (chatMessages.length === 0) {
    return (
      <div className='welcome-message'>
        Welcome to the chatbot project! Send a message using the textbox below.  
      </div>
    );
  }

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
            time={chatMessage.time}
          />
        );
      })}
    </div>
  );
}