export default function Socials() {
    const socialLinks = [
        { url: 'https://www.linkedin.com/in/hanzhg', label: 'LinkedIn', iconClass: 'fab fa-linkedin-in' },
        { url: 'https://github.com/hanzhg', label: 'GitHub', iconClass: 'fab fa-github' },
        { url: 'https://www.instagram.com/hanzhg', label: 'Instagram', iconClass: 'fab fa-instagram' },
    ];

    return (
        <nav aria-label="Social links">
            <ul id="icons">
                {socialLinks.map((link) => (
                    <li key={link.url}>
                        <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                            <i className={`icon ${link.iconClass}`} aria-hidden="true"></i>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}