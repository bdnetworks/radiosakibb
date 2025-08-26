import Image from 'next/image';

const galleryImages = [
    { src: 'https://picsum.photos/600/400', alt: 'Studio setup', hint: 'radio studio' },
    { src: 'https://picsum.photos/600/400', alt: 'Live event', hint: 'live concert' },
    { src: 'https://picsum.photos/600/400', alt: 'Team photo', hint: 'team photo' },
    { src: 'https://picsum.photos/600/400', alt: 'Listener meet-up', hint: 'community event' },
    { src: 'https://picsum.photos/600/400', alt: 'Guest interview', hint: 'podcast interview' },
    { src: 'https://picsum.photos/600/400', alt: 'Behind the scenes', hint: 'behind the scenes' },
];

export default function RadioGallery() {
    return (
        <section className="py-12">
            <h2 className="text-3xl font-headline font-bold text-primary mb-8 text-center">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {galleryImages.map((image, index) => (
                    <div key={index} className="relative aspect-video rounded-lg overflow-hidden group">
                        <Image 
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                            data-ai-hint={image.hint}
                        />
                         <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                    </div>
                ))}
            </div>
        </section>
    )
}
