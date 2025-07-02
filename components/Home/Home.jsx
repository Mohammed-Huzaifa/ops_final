export default function Home({ }) {
    return (
        <div>
            <h1>Home page</h1>
            <video 
                src="/ogbgcenter.mp4" 
                controls 
                autoPlay 
                muted 
                loop
                style={{ width: '100%', maxWidth: '800px', margin: '20px 0' }}
            >
                Your browser does not support the video tag.
            </video>
        </div>
    )
}