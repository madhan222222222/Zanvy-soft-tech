
import Image from "next/image";

const logos = [
    { name: 'Java', logo: 'https://placehold.co/140x70.png', dataAiHint: 'Java logo' },
    { name: 'Python', logo: 'https://placehold.co/140x70.png', dataAiHint: 'Python logo' },
    { name: 'JavaScript', logo: 'https://placehold.co/140x70.png', dataAiHint: 'JavaScript logo' },
    { name: 'React', logo: 'https://placehold.co/140x70.png', dataAiHint: 'React logo' },
    { name: 'SQL', logo: 'https://placehold.co/140x70.png', dataAiHint: 'SQL logo' },
    { name: 'AI', logo: 'https://placehold.co/140x70.png', dataAiHint: 'AI logo' },
    { name: 'Angular', logo: 'https://placehold.co/140x70.png', dataAiHint: 'Angular logo' },
];

export default function TrustedBy() {
    return (
        <section id="trusted-by" className="w-full py-12 md:py-16">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="text-lg font-semibold uppercase tracking-wider text-muted-foreground">
                        Technologies We Teach
                    </h2>
                     <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:gap-x-12">
                        {logos.map(p => (
                        <div key={p.name} className="flex flex-col items-center gap-2 text-xl font-semibold text-muted-foreground">
                            <Image src={p.logo} alt={`${p.name} logo`} width={140} height={70} data-ai-hint={p.dataAiHint} className="object-contain rounded-md border bg-card p-2 shadow-sm transition-transform duration-300 ease-in-out hover:scale-105" />
                        </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
