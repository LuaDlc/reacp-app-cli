import {useState} from 'react';
import  Header  from '../../components/Header';
import background from '../../assets/background.png';
import ItemList from '../../components/ItemList';
import { api } from '../../services/api';
import  './styles.css'
function App() {
  const [user, setUser] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [currentRepo, setCurrentRepo] = useState('');
  const [repos, setRepos] = useState([]);

  const handleGetData = async () => {
   
    const {data} = await api.get(`repos/${currentRepo}`);

    if(data.id) {
      setRepos(prev => [...prev, data]);
    }

       
      
      
      
  }
  return (
    <div className="App">
      <Header />
      <div className="conteudo">
        <img src={background} className="background" alt="background app" />
        <div className='info'>
          teste
          <div>
            <input name='usuario' value={currentRepo} onChange={event => setCurrentRepo(event.target.value)} 
            placeholder="@username" />
            <button onClick={handleGetData}>Buscar</button>
          </div>
          {currentUser?.name ? (
            <div className='perfil'>
            <img src={currentUser.avatar_url}  className='profile' alt='imagem de perfil'/>
            <div>
              <h3>{currentUser.name}</h3>
              <span>@{currentUser.login}</span>
              <p>{currentUser.bio}</p>
            </div>
          </div>
          ): null}
          {repos?.length ? (
            <>
             <div>

            <h4 className="repositorio">Repositórios</h4>
            {repos.map(repos => (
              <ItemList title={repos.name} description={repos.description}/>
            ))}
          </div>
          <hr/>
         </>

          ) : null}
        </div>
      </div>
    </div>
  );
}

export default App;
