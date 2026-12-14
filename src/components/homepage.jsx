import TimeAndDate from "./timeAndDate";
import Weather from "./weather";
import Socials from "./socials";

export default function Homepage() {
    return (
        <main className="centered scrollable homepage-centered">
            <div id="content">
                <img src="/pfp.JPG" alt="Han Zhang posing with a bear mascot" />
                <div className="intro-text">
                    <p>
                        👋 Hi, I'm Han, a graduate of{" "}
                        <a className="links" href="https://www.umontreal.ca" target="_blank" rel="noopener noreferrer">Université de Montréal</a>{" "}
                        with a major in Computer Science.
                    </p>
                    <p>
                        I'm currently a Software Developer II at{" "}
                        <a className="links" href="https://www.morganstanley.com/" target="_blank" rel="noopener noreferrer">Morgan Stanley</a>{" "}
                        on the App Services Infra team.
                    </p>
                    <p>
                        Previously, I was a DevOps Intern on the CoreTech Infra team at{" "}
                        <a className="links" href="https://www.nuance.com/index.html" target="_blank" rel="noopener noreferrer">Nuance Communications</a>,
                        and a Software Developer Intern on the Hybrid Cloud team at{" "}
                        <a className="links" href="https://www.bce.ca/about-bce/bce-overview" target="_blank" rel="noopener noreferrer">Bell Canada</a>.
                    </p>
                    <p>
                        I'm a fast learner who likes solving interesting problems with code. Outside of work, I'm interested in fashion and visual media, and really like taking{" "}
                        <a className="links" href="https://www.instagram.com/hanzhg" target="_blank" rel="noopener noreferrer">photos</a>.{" "}
                    </p>
                    <p>
                        <TimeAndDate />{" "}
                        </p>
                    <p>
                        <Weather />
                    </p>
                </div>
                <Socials />
            </div>
        </main>
    );
}
