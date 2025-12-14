import { useEffect, useState } from "react"
import useApi from "../../hooks/useApi"
import { Loading } from "../../components";
import { Link } from "react-router-dom";


function Home() {
  const [data, setData] = useState(null)
  const {loading, error, get} = useApi()

  useEffect(()=> {
    get().then((data) => setData(data.data));

    
    
  }, [])

  console.log(data);
  
  if(loading) {
    return <Loading/>
  }

   return (
    <div className="container">
      <div className="w-full flex items-center">
        <Link className="btn btn-primary flex ml-auto" to="/create-user">+ Create New User</Link>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
        {data && data.map((user)=> {
          return (
            <li
            key={user.id}
            className="card bg-base-100 card-lg shadow-md">
            <div className="card-body">
              <h2 className="card-title">{user.name}</h2>
              <p>{user.age}</p>
              <p>{user.email}</p>
              <div className="justify-end card-actions">
                <Link className="w-full btn btn-info" to={`/user-info/${user.id}`}>User Edit</Link>
              </div>
            </div>
          </li>
          
          );
        })}
      </ul>
    </div>
  )
}

export default Home