import { useState } from 'react';
import { Head } from '@inertiajs/react';

export default function Homepage() {
    const [hovered, setHovered] = useState(false);
    const [pressed, setPressed] = useState(false);

    // Function helper untuk transform
    const getTransform = () => {
        if (pressed) return 'scale(0.94)';
        if (hovered) return 'scale(1.08)';
        return 'scale(1)';
    };

    // Function helper untuk box shadow
    const getBoxShadow = () => {
        if (pressed) {
            return '0 3px 8px rgba(16,185,129,0.4)';
        }
        if (hovered) {
            return '0 8px 20px rgba(16,185,129,0.55), 0 0 0 6px rgba(16,185,129,0.2)';
        }
        return '0 6px 15px rgba(16,185,129,0.45), 0 0 0 4px rgba(16,185,129,0.18)';
    };

    const handleLoginClick = () => {
        window.location.href = '/login';
    };

    return (
        <>
            <Head title="Homepage - ACAS" />

            <div style={{
                width: '100vw',
                height: '100vh',
                position: 'fixed',
                top: 0,
                left: 0,
                margin: 0,
                padding: 0,
                overflow: 'hidden'
            }}>

            {/* LOGIN BUTTON */}
            <button
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => {
                    setHovered(false);
                    setPressed(false);
                }}
                onMouseDown={() => setPressed(true)}
                onMouseUp={() => setPressed(false)}
                onClick={handleLoginClick}
                style={{
                    position: 'absolute',
                    top: '24px',
                    right: '24px',
                    padding: '10px 28px',
                    backgroundColor: '#baf2e6',
                    color: '#065f46',
                    border: 'none',
                    borderRadius: '9999px',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    letterSpacing: '1px',
                    cursor: 'pointer',
                    zIndex: 10,
                    transform: getTransform(),
                    transition: 'all 0.18s ease',
                    boxShadow: getBoxShadow(),
                }}
            >
                LOG IN
            </button>

            {/* BACKGROUND IMAGE */}
            <img
                src="/images/homepage.png"
                alt="Homepage"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    position: 'absolute',
                    top: 0,
                    left: 0
                }}
            />
        </div>
        </>
    );
}
