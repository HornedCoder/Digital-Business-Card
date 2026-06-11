import Me from "C:/ReactProjects/digital-buisness-card/src/assets/me.png"
import MailLogo from "C:/ReactProjects/digital-buisness-card/src/assets/Mail.png"
import LI from "C:/ReactProjects/digital-buisness-card/src/assets/linkedin.svg"
import Git from "C:/ReactProjects/digital-buisness-card/src/assets/Git.png"
import Fb from "C:/ReactProjects/digital-buisness-card/src/assets/Fb.png"
import Insta from "C:/ReactProjects/digital-buisness-card/src/assets/Insta.png"
import XT from "C:/ReactProjects/digital-buisness-card/src/assets/X.png"





export default function Content() {
    return (
        <div id="Main">
            <img id="Myphoto" src={Me}></img>
            <div id="Info">
                <h1>Laura Smith</h1>
                <h4>Frontend Developer</h4>
                <h5>mywebsite.com</h5>
            </div>
            <div id="Buttons">
                <button id="Mail-Button"><img src={MailLogo} /> Email</button>
                <button id="LinkedIn"><img src={LI} />LinkedIn</button>
            </div>
            <div id="Content">
                <h3>
                    About
                </h3>
                <p>Lorem ipsum tetur adipisicing elit. Suscipit sapiente voluptates tenetuatum doloribus harum, eveniet minus nihil autem perspiciatis excepturi repellendus atque possimus libero inventore. Kfcadvc adfcilwhdcf qaefclakdc</p>
                <h3>
                    Interests
                </h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloremque excepturi incidunt tenetur unde. Voluptates, quas!</p>
            </div>
            <div id="Footer">
                <img src={Fb}></img>
                <img src={Git}></img>
                <img src={Insta}></img>
                <img src={XT}></img>
            </div>
        </div>
    )
}