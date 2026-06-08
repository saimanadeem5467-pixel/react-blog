const User =({Data})=>{
    return(
        <div style={ {
            border:"2px solid green",
            padding:"50px",
            margin:"50px",
            width:"300px",
            borderRadius:"50px",
        } }
        >
            <h3>Name:<span style={{color:'green'}}>{Data.name}</span></h3>
            <h3>Age:<span style={{color:'blue'}}>{Data.age}</span></h3>
            <h3>Email:<span style={{color:'red'}}>{Data.email}</span></h3>
        </div>
    )
}
export default User