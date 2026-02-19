export default function AnimatedBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none bg-white">
            {/* Blob 1: Hot Orange - Bottom Left */}
            <div
                className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full animate-blob-1"
                style={{
                    background: 'radial-gradient(circle, rgba(245,130,32,0.55) 0%, rgba(255,160,70,0.25) 40%, transparent 70%)',
                    bottom: '-15%',
                    left: '-5%',
                }}
            />

            {/* Blob 2: Golden Yellow - Center */}
            <div
                className="absolute w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full animate-blob-2"
                style={{
                    background: 'radial-gradient(circle, rgba(255,195,60,0.4) 0%, rgba(255,220,120,0.15) 45%, transparent 70%)',
                    top: '10%',
                    left: '20%',
                }}
            />

            {/* Blob 3: Warm Cream - Top Right */}
            <div
                className="absolute w-[500px] h-[500px] md:w-[650px] md:h-[650px] rounded-full animate-blob-3"
                style={{
                    background: 'radial-gradient(circle, rgba(255,225,170,0.4) 0%, rgba(255,240,210,0.15) 50%, transparent 70%)',
                    top: '-5%',
                    right: '0%',
                }}
            />

            {/* Blob 4: Cyan Hint - Bottom Right */}
            <div
                className="absolute w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full animate-blob-4"
                style={{
                    background: 'radial-gradient(circle, rgba(170,225,240,0.3) 0%, rgba(200,240,250,0.1) 50%, transparent 70%)',
                    bottom: '5%',
                    right: '5%',
                }}
            />
        </div>
    );
}
