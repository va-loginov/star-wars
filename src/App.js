import './App.css';
import Luke from './components/Luke';
import DreamTeam from "./components/DreamTeam";


function App() {
  return (
      <div className="container-fluid">
          <div className="row">
              <div className="col-6 text-start">
                  <Luke />
              </div>

              <div className="col-5 text-end">
                  <DreamTeam />
              </div>
          </div>
      </div>

  )
}

export default App;
