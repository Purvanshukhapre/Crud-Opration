import { Link } from 'react-router-dom';
import './create.css';
import { useState } from 'react';

const Create = ()=>{

    const [adduser,setuser] = useState({
        username : "",
        email : "",
        phoneNo : "",
        role : "user",
        loader : false,
        loadmsg : false
    })

    const createuser =async (e)=>{

        e.preventDefault()

        setuser({...adduser,loader:true});

        const user = {
            username : adduser.username,
            email : adduser.email,
            role : adduser.role,
            phoneNo : adduser.phoneNo
        }

        console.log("User being sent:", user);

        const api = "http://localhost:8080/api/post";

        const option = {
            method : "POST",
            headers: { "Content-Type": "application/json" },
            body : JSON.stringify(user)
        }

        try {
            
            const response = await fetch(api,option);

            const data = await response.json();

            if(response.ok){
                console.log( data );
                setuser({...adduser,loader:false,loadmsg:true,username:"",email:"",role:"",phoneNo:""})
            }

        } catch (error) {
            console.log(error)
        }

    }

    return(
        <div className='create-cont'>
            <h1>Add User Here</h1>
            <form className='form-cont' onSubmit={createuser}>
                    <label htmlFor='username'>Username :</label>
                    <input type="text" id='username' value={adduser.username} onChange={((e)=>{setuser({...adduser,username:e.target.value})})} className='form-control' required/>
                    <br />
                    <label htmlFor="email">Email :</label>
                    <input type="email" id='email' required value={adduser.email} onChange={((e)=> setuser({...adduser,email:e.target.value}))} className='form-control'/>
                    <br />
                    <label htmlFor="phone">Phone no :</label>
                    <input type="number" id='phone' required value={adduser.phoneNo} onChange={((e)=> setuser({...adduser,phoneNo:e.target.value}))} className='form-control'/>
                    <br />
                    <label htmlFor="role">Role :</label>
                    <select name="role" value={adduser.role} onChange={((e)=> setuser({...adduser,role:e.target.value}))} id="role" className='form-control'>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                    <br />
                    <div className='create-btn'>
                        <button className='btn btn-primary'>Create</button>
                        <Link to={"/"} className='btn btn-warning'>Home</Link>
                    </div>

                    <br />

                    {
                        (adduser.loader) ? <div class="spinner-border" role="status"> <span classNames="sr-only">Loading...</span> </div> :  (adduser.loadmsg) ? <h6 className='text-success' style={{textAlign:'center', marginTop:"10px"}}>User Created succesfully!!!!</h6> : null
                    }

            </form>
        </div>
    )
}
export default Create;