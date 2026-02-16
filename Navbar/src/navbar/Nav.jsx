import {TextAlignJustify} from 'lucide-react';

export function Navbar (){

    return (
        <>
        <div className="main-container" id="main-container">
            <nav className="nav-bar" id="nav-bar">
                <section>
                    <h2>Pinterest</h2>
                </section>

                <div className="content">
                    <a href="#about">About</a>
                    <a href="#business">Business</a>
                    <a href="#create">Create</a>
                    <a href="#news">News</a>

                    <div className="button" id="button">
                        <button className="log">Log in</button>
                        <button className="sign">Sign up</button>
                    </div>

                    <h4 className="icon">{<TextAlignJustify />}</h4>
                </div>

            </nav>
        </div>
        </>
    )

}