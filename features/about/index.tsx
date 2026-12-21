import { AppleNotesWindow } from '@/components/layouts';
import { Pop, Reveal, SplitText } from '@/components/motion';
import { assets } from '@/lib/assets';
import { notes, notesGroups } from './data';
import Image from 'next/image';

const About = () => (
    <Reveal className="flex-1" scale={0.97} y={24}>
        <AppleNotesWindow
            groups={notesGroups}
            account={{
                name: 'Merryvelliane',
                avatar: assets.profilePictures.potoo,
            }}
            listTitle="About Merryvelliane"
            notes={notes}
            email="merryvelliane@gmail.com"
        >
            <div className="flex flex-col gap-y-10">
                <section id="about" className="scroll flex flex-col gap-y-6">
                    <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:gap-x-4">
                        <Pop delay={0.3} rotate={-12} className="shrink-0">
                            <Image
                                src={assets.profilePictures.potoo}
                                alt="Merryvelliane"
                                width={328}
                                height={336}
                                className="h-28 w-28 rounded-xl"
                                loading="eager"
                            />
                        </Pop>
                        <div className="mt-4 flex flex-col gap-y-2 md:mt-0">
                            <p className="text-sm tracking-widest text-muted-foreground uppercase">
                                Fullstack Developer
                            </p>
                            <h1 className="font-apple text-4xl leading-snug font-bold md:text-5xl">
                                <SplitText delay={0.5}>
                                    {"Hey, I'm Merryvelliane."}
                                </SplitText>
                            </h1>
                        </div>
                    </div>
                    {notes[0].summary}
                </section>
                {notes.slice(1).map((note) => (
                    <Reveal key={note.id}>
                        <section id={note.id} className="scroll">
                            <h2 className="font-apple text-2xl font-semibold">
                                {note.title}
                            </h2>
                            <div className="mt-4">{note.summary}</div>
                        </section>
                    </Reveal>
                ))}
            </div>
        </AppleNotesWindow>
    </Reveal>
);

export default About;
