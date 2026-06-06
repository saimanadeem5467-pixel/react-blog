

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
      <h1>loop in jsx with map fuction</h1>
      <table border="1">
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>age</th>
            <th>email</th>
          </tr>
        </thead>
        <tbody>
          {
          userData.map((user)=>(
          <tr>
            <th>{user.id}</th>
            <th>{user.name}</th>
            <th>{user.age}</th>
            <th>{user.email}</th>
          </tr>
          )
           )}
          </tbody>
      </table>
    </div>
  )    

  
}
export default App
