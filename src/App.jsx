
import User from "./User"
function App() {
  const userData=[
    {
      name:"saima",
      age:'21',
      email:"saimanadeem@gmail.com",
      id:1

    },

{
      name:"maryam",
      age:'24',
      email:"maryam45@gmail.com",
      id:2

    },

{
      name:"dure",
      age:'21',
      email:"durenajaf@gmail.com",
      id:3

    },

{
      name:"musfira",
      age:'18',
      email:"musfira@gmail.com",
      id:4

    },


  ]
  return(
    <div> 
      <h1>Reuse component in loop</h1>
      {
        userData.map((user)=>(
          <div key ={user.id}>
            <User Data={user}/>
          </div>
        ))
      }
      
    </div>
  )    

  
}
export default App
