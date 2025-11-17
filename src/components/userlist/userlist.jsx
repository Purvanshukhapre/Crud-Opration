import { useEffect, useState } from 'react';
import './userlist.css';
import { Link } from 'react-router-dom';

const UserList = ()=>{

    const [users,getusers] = useState([])

    const [userdelete,deletedata] = useState(false)

    useEffect(()=>{

        const fetchUsers = async ()=>{

            const api = "http://localhost:8080/api/get";

            const option = {
                method : "GET"
            }

            try {
                
                const response = await fetch(api,option);

                const data = await response.json();

                if(response.ok){
                    getusers(data)
                }

            } catch (error) {
                console.log(error)
            }

        }

        fetchUsers();


    },[userdelete])

    const deleteuser =async (id)=>{

        const confirm = window.confirm("Are you sure you want to delete this user")

        if(confirm){
            
            const api = `http://localhost:8080/api/delete/${id}`

            const option = {
                method : "DELETE"
            }

            try {
                
                const response = await fetch(api,option)


                if(response.ok){

                    console.log("user deleted")

                    // getusers(users.filter( (e) => e.userId !== id))

                    deletedata(prev => !prev)


                }

            } catch (error) {
                console.log(error)
            }

        }
        else{
            console.log("fail")
        }

    }

    return(
        <div className='userlist-cont'>
            <div className='user-box'>
                <header>
                    <div className='header'>
                        <h3>All-Users</h3>
                        <Link to={"/create"} className='btn btn-primary'>Add User</Link>
                    </div>
                </header>
                <br />
                <div className='table-cont'>
                    <table>
                        <thead>
                            <tr>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>PhoneNo</th>
                            </tr>
                        </thead>
                        <tbody style={{textAlign:"center"}}>
                            {
                                users.map((e)=> (
                                    <tr key={e.userId}>
                                        <td>{e.username}</td>
                                        <td>{e.email}</td>
                                        <td>{e.role}</td>
                                        <td>{e.phoneNo}</td>
                                        <td id='edit-btn'>
                                            <div style={{display:"flex",flexDirection:"column"}}>
                                                <Link to={`/update/${e.userId}`} className='btn btn-warning mb-2'>Edit</Link>
                                                <button onClick={(()=>deleteuser(e.userId))} className='btn btn-danger mb-2'>Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
export default UserList;