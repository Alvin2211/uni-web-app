/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites(){
        return [
            {
                source: '/api/login',
                destination: 'http://localhost:5000/api/login' 
            }
        ];  
    }
};

export default nextConfig;
