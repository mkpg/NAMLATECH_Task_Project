import { Helmet } from 'react-helmet-async';
function Contact() {
    return (
        <div><Helmet>
    <title>Contact Us | HotelsHere</title>
    <meta
        name="description"
        content="Find contact information and get in touch with HotelsHere."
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
                Contact Us
            </h1>

            <p>
                Have questions or feedback about HotelsHere?
            </p>

            <p>
                We welcome your suggestions and feedback
                to help improve the platform.
            </p>

            <p style={{ color: '#8b7350', fontWeight: 'bold' }}>
                Email: Contact information not currently available.
            </p>
        </div>
    </div>
    );
}

export default Contact;
