import { BrowserRouter , Routes, Route } from 'react-router-dom'
import Home from './pages/Home';
import Posts from './pages/Posts';


function App() {
  return (
    <BrowserRouter>
    <div className="App">
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path=':id' element={<Posts />}></Route>
        </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
