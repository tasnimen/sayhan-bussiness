const icons = {
    screen: (
        <path d="M4 4a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H15v2h3a1 1 0 110 2H6a1 1 0 110-2h3v-2H6a2 2 0 01-2-2V4zm2 2v8h12V6H6z" />
    ),
    network: (
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-4 4.5a7.9 7.9 0 014-1.1v3.2H8V6.5zm0 5h4v3.5a7.9 7.9 0 01-4-1.1V11.5zm5 5.4a7.9 7.9 0 01-2 0v-3.5h2v3.5zm0-4.5h-2V8.4a7.9 7.9 0 012 0v3z" />
    ),
    palette: (
        <path d="M12 2a8 8 0 100 16 5 5 0 01-5-5 5 5 0 015-5 1 1 0 100-2 7 7 0 010 14 4 4 0 004-4 6 6 0 00-6-6 1 1 0 010-2z" />
    ),
    chart: (
        <path d="M4 20h16v-2H4v2zm4-6h2v6H8v-6zm4-4h2v10h-2V10zm4-6h2v16h-2V4z" />
    ),
    case: (
        <path d="M5 6a2 2 0 012-2h2V2h6v2h2a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6zm2 0h10V4H7v2zm10 2H7v10h10V8z" />
    ),
    briefcase: (
        <path d="M5 7h14v10a2 2 0 01-2 2H7a2 2 0 01-2-2V7zm2 0V5a2 2 0 012-2h6a2 2 0 012 2v2H7zm4-2h4v2H11V5z" />
    ),
    cart: (
        <path d="M3 4h2l3.6 9.6L7.3 16a2 2 0 002 2h8a2 2 0 002-2l1-5H8" />
    ),
    sparkles: (
        <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2zm7 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
    ),
    search: (
        <path d="M11 4a7 7 0 105.5 11.7l4.4 4.4 1.4-1.4-4.4-4.4A7 7 0 0011 4zm0 2a5 5 0 110 10 5 5 0 010-10z" />
    ),
    award: (
        <path d="M12 2l2.5 5.5L20 8l-4 3.9 1 6-5-2.6L7 17.9l1-6L4 8l5.5-.5L12 2z" />
    ),
    users: (
        <path d="M9 11a4 4 0 100-8 4 4 0 000 8zm6-1a3 3 0 100-6 3 3 0 000 6zm4 8a6 6 0 00-12 0h12z" />
    ),
    rocket: (
        <path d="M5 18l-1 4 4-1 5-5-3-3-5 5zm14-8l-3 6-1-2-2-2 6-3zm-4-4l2 2-3 3-2-2 3-3z" />
    ),
    phone: (
        <path d="M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zm6 18a1 1 0 100-2 1 1 0 000 2z" />
    ),
    mail: (
        <path d="M3 6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm2 0l7 5 7-5H5zm14 2.2l-7 5-7-5V18h14V8.2z" />
    ),
    pin: (
        <path d="M12 2a5 5 0 00-5 5c0 4.2 5 11 5 11s5-6.8 5-11a5 5 0 00-5-5zm0 7a2 2 0 110-4 2 2 0 010 4z" />
    ),
    check: (
        <path d="M20 6L9 17l-5-5 1.5-1.5L9 14l9.5-9.5L20 6z" />
    ),
    dots: (
        <path d="M5 12a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm5 0a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm5 0a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
    )
};

function Icon({ name, className = '' }) {
    const icon = icons[name] || icons.dots;

    return (
        <span className={`inline-flex items-center justify-center ${className}`}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                {icon}
            </svg>
        </span>
    );
}

export default Icon;
