import { Helmet } from 'react-helmet-async';
function About() {
    return (
        <div>
    <Helmet>
    <title>About Us | HotelsHere</title>
    <meta
        name="description"
        content="Learn more about HotelsHere and our hotel listing platform."
    />
</Helmet>
        <div style={{
            
            maxWidth: '800px',
            margin: '60px auto',
            padding: '40px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
            color: '#203442',
            lineHeight: '1.8'
        }}>
            <h1 style={{
                fontFamily: 'Georgia, serif',
                color: '#203442',
                marginBottom: '20px'
            }}>
                About Us
            </h1>

            <p>
                Welcome to HotelsHere, a hotel discovery platform
                designed to make exploring accommodation options easier.
            </p>

            <p>
                Browse hotels, compare prices, view essential details,
                and explore hotel locations through our platform.
            </p>
        </div>
        </div>
    );
}

export default About;
