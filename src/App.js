import './App.css';
import Navbar from './Components/Navbar';
import Thumbnail from './Components/Thumbnail';
import Frame from './Components/Frame';
import Cutting from './Components/Cutting';
import Hiring from './Components/Hiring';
import Choose from './Components/Choose';
import About from './Components/About';
import About_us from './Components/About_us';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Thumbnail />
      <Frame />
      <Cutting />
      <Hiring />
      <Choose />
      <About/>
      <About_us/>
    </div>
  );
}

export default App;
