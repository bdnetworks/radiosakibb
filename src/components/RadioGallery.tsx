import Image from 'next/image';

const galleryImages = [
    { src: 'https://picsum.photos/400/600', alt: 'DJ at work', hint: 'male DJ', className: 'row-span-2' },
    { src: 'https://picsum.photos/800/400', alt: 'Podcast interview', hint: 'podcast interview', className: 'col-span-2' },
    { src: 'https://picsum.photos/600/400', alt: 'Studio equipment', hint: 'radio studio' },
    { src: 'https://picsum.photos/400/400', alt: 'On-air light', hint: 'on-air sign' },
    { src: 'https://picsum.photos/400/600', alt: 'Team members', hint: 'radio team', className: 'row-span-2' },
    { src: 'https://picsum.photos/400/400', alt: 'Listener enjoying music', hint: 'person headphones' },
    { src: 'https://picsum.photos/800/400', alt: 'Live concert', hint: 'live concert', className: 'col-span-2' },
];

export default function RadioGallery() {
    return (
        <section className="py-12">
            <h2 className="text-3xl font-headline font-bold text-primary mb-8 text-center">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
                {galleryImages.map((image, index) => (
                    <div key={index} className={`relative rounded-lg overflow-hidden group ${image.className || ''}`}>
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
