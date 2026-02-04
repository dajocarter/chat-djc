import './App.css';
import AppLayout from './components/AppLayout';
import ChatView from './components/ChatView';
import Composer from './components/Composer';
import MessageList from './components/MessageList';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <AppLayout>
      <Sidebar />
      <ChatView>
        <MessageList />
        <Composer />
      </ChatView>
    </AppLayout>
  );
}

export default App;
