import { ChatContainer } from './components/ChatContainer';
import { Toaster } from './components/ui/sonner';
import './App.css';

function App() {
  return (
    <div className="App">
      <ChatContainer />
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
