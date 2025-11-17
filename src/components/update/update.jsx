import { useEffect, useState } from 'react';
import './update.css';
import { useNavigate, useParams } from 'react-router-dom';

const Update = ()=>{

    const navigate = useNavigate();

    const [user,getUser] = useState({
        username : "",
        email : "",
        role : "",
        phoneNo : ""
    })

    const param = useParams();

    useEffect(()=>{

        const update = async ()=>{

            const getApi = `http://localhost:8080/api/get/${param.id}`

            const getdata = {
                method : "GET",
                headers : {
                    "Content-Type" : "application/json"
                }
            }

            try {

                const getresponse = await fetch(getApi,getdata)

                const getuser = await getresponse.json();

                if(getresponse.ok){
                    console.log(getuser)
                    getUser({...user,username:getuser.username,email:getuser.email,role:getuser.role,phoneNo:getuser.phoneNo})
                }

            } catch (error) {
                console.log(error)
            }

        }

        update();

    },[])

    const updateuser = async (e)=>{

        e.preventDefault()

            const setuser = {
                username : user.username,
                email : user.email,
                phoneNo : user.phoneNo,
                role : user.role
            }

        const api = `http://localhost:8080/api/put/${param.id}`;

            const options = {
                method : "PUT",
                headers : {
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify(setuser)
            }

            try {

                const response = await fetch(api,options)

                const data = await response.json();

                if(response.ok){

                    console.log(data)

                    navigate("/userlist")

                }
                
            } catch (error) {
                console.log(error)
            }

    }

    return(
        <div className='update-cont'>
            <h1>Add User Here</h1>
            <form className='form-cont' onSubmit={updateuser}>
                    <label htmlFor='username'>Username :</label>
                    <input type="text" id='username' value={user.username} onChange={((e)=> getUser({...user,username:e.target.value}))} className='form-control' required/>
                    <br />
                    <label htmlFor="email">Email :</label>
                    <input type="email" id='email' value={user.email} onChange={((e)=> getUser({...user,email:e.target.value}))} className='form-control'/>
                    <br />
                    <label htmlFor="phone">Phone no :</label>
                    <input type="number" id='phone' value={user.phoneNo} required onChange={((e)=> getUser({...user,phoneNo:e.target.value}))}  className='form-control'/>
                    <br />
                    <label htmlFor="role">Role :</label>
                    <select name="role" value={user.role} id="role" onChange={((e)=> getUser({...user,role:e.target.value}))} className='form-control'>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                    <br />
                    <div className='update-btn'>
                        <button className='btn btn-success'>Update</button>
                    </div>
                </form>
        </div>
    )
}
export default Update;