import React from 'react';
import "../style/Login.css"
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <div className='root-login'>
            
            <div className="div-midle">
                <div className="div-center">
                    <div className="top">
                        <img src="express-logo.jpg" alt="" />

                    </div>

                    <div className="div-input">
                        <h2>Login</h2>
                        <form action="">
                            <label htmlFor="">Email</label>
                            <input type="email" placeholder='exemple@gmail.com' />

                            <label htmlFor="">Password</label>
                            <input type="password" placeholder='My password' />
                            <label htmlFor="">Mot de pass oublier?</label>
                            <input type="submit" value='Sign in' />
                        </form>
                        <p className='midle'>Or continue with</p>
                        <div className="div-logo">
                            <div className="div-logo-img ">
                                <img src="google.png"  alt="" />
                            </div>
                            <div className="div-logo-img">
                                <img src="fb.PNG" alt="" />
                            </div>
                            <div className="div-logo-img">
                                <img src="ig.PNG" alt="" />
                            </div>


                        </div>
                        <div className="final-div">
                            <p>Don't have an account yet?</p>
                            <Link to='login'>Register</Link>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default Login;