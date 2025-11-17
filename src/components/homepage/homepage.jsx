import './homepage.css';
import { Link } from 'react-router-dom';

const HomePage = ()=>{

    return(
        <div className='main-cont'>
            <h1>Welcome to the User Management System</h1>
            <div className='second-cont container'>
                <div className='create'>
                    <div className='img-cont'>
                    <img src="/4ac0546a-4137-4b26-a094-e3059505455e.jpg"/>
                    </div>
                    <div className='btn-cont'>
                    <Link to={"/create"} className='btn btn-primary'>Create User</Link>
                    </div>
                </div>
                <div className='users'>
                    <div className='img-cont'>
                    <img src="/computer-6991892_1280.png"/>
                    </div>
                    <div className='btn-cont'>
                    <Link to={"/userlist"} className='btn btn-warning'>Get-users</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default HomePage;