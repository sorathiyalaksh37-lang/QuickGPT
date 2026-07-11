import ImageKit from "imagekit";

let imagekit;

try {
    if (process.env.IMAGEKIT_PUBLIC_KEY && process.env.IMAGEKIT_PRIVATE_KEY && process.env.IMAGEKIT_URL_ENDPOINT) {
        imagekit = new ImageKit({
            publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
            privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
            urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
        });
        console.log('✅ ImageKit initialized');
    } else {
        console.warn('⚠️ ImageKit credentials not configured, using fallback');
        imagekit = null;
    }
} catch (error) {
    console.error('❌ ImageKit initialization failed:', error.message);
    imagekit = null;
}

export default imagekit;