// import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar1 from '../components/Navbar';
import Home from '../components/Home';
import Footer from '../components/Footer';

function App() {
  return (
    <>
      <div className='conteiner'>
        <div>
          <Navbar1 estado='logueado' total='25.000'/>
        </div>
        <div>
          <Home/>
        </div>
        <div>
          <Footer/>
        </div>
      </div>
    </>
  )
}

export default App
