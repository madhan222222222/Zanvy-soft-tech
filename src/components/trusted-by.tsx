
import Image from "next/image";

const techLogos = [
    { name: 'Java', logo: '/images/j.png', dataAiHint: 'Java logo' },
    { name: 'Python', logo: '/images/p.jpg', dataAiHint: 'Python logo' },
    { name: 'JavaScript', logo: '/images/jss.png', dataAiHint: 'JavaScript logo' },
    { name: 'React', logo: '/images/re.png', dataAiHint: 'React logo' },
    { name: 'SQL', logo: '/images/mg.jpg', dataAiHint: 'SQL logo' },
    { name: 'AI', logo: '/images/madan.webp', dataAiHint: 'AI logo' },
    { name: 'Angular', logo: '/images/an.png', dataAiHint: 'Angular logo' },
];

const accreditationLogos = [
    { name: 'Udyam', logo: '/images/msme.jpg', dataAiHint: 'Udyam logo' },
    { name: 'MSME', logo: '/images/ncs.jpg', dataAiHint: 'MSME logo' },
]

export default function TrustedBy() {
    return (
        <section id="trusted-by" className="w-full py-12 md:py-16">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-12 text-center">
                    <div>
                        <h2 className="text-lg font-semibold uppercase tracking-wider text-muted-foreground">
                            Technologies We Teach
                        </h2>
                        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:gap-x-12">
                            {techLogos.map(p => (
                            <div key={p.name} className="flex flex-col items-center gap-2 text-xl font-semibold text-muted-foreground">
                                <Image src={p.logo} alt={`${p.name} logo`} width={140} height={70} data-ai-hint={p.dataAiHint} className="object-contain rounded-md border bg-card p-2 shadow-sm transition-transform duration-300 ease-in-out hover:scale-105" />
                            </div>
                            ))}
                        </div>
                    </div>
                     <div>
                        <h2 className="text-lg font-semibold uppercase tracking-wider text-muted-foreground">
                            Our Accreditations
                        </h2>
                         <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:gap-x-12">
                            {accreditationLogos.map(p => (
                            <div key={p.name} className="flex flex-col items-center gap-2 text-xl font-semibold text-muted-foreground">
                                <Image src={p.logo} alt={`${p.name} logo`} width={140} height={70} data-ai-hint={p.dataAiHint} className="object-contain rounded-md border bg-card p-2 shadow-sm transition-transform duration-300 ease-in-out hover:scale-105" />
                            </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
