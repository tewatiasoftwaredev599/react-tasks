import { useState, useEffect } from "react";

function Search(){
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [users, setUsers] = useState([])


    useEffect(()=> {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data => {
            setUsers(data)
            setLoading(false)
        }).catch(()=> {
            setError("Loading failed....")
            setLoading(false)
        })
    },[])

   const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase())
   )

   if(loading) return <p>Loading....</p>
   if(error) return <p className="error">{error}</p>


   return(
    <div className="container">
        <h1>Container</h1>
        <input type="text"
         value={search}
          placeholder="Type to search...."
           onChange={(e)=> setSearch(e.target.value)} 
           />

           <ul>
            {filteredUsers.length > 0 ? (
                filteredUsers.map(user => <li key={user.id}>{user.email}</li>)
            ):(
                <li>No result found!</li>
            )}
           </ul>

    </div>
   )
}
export default Search;
