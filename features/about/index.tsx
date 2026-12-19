import { AppleNotesWindow } from '@/components/layouts';
import { assets } from '@/lib/assets';
import { notes, notesGroups } from './data';
import Image from 'next/image';

const About = () => (
    <AppleNotesWindow
        groups={notesGroups}
        account={{ name: 'Khen Cahyo', avatar: assets.profilePictures.khen }}
        listTitle="About Khen Cahyo"
        notes={notes}
        email="khencahyo02@gmail.com"
    >
        <div className="flex flex-col gap-y-10">
            <section id="about" className="scroll flex flex-col gap-y-6">
                <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:gap-x-4">
                    <Image
                        src={assets.profilePictures.khen}
                        alt="Khen Profile Picture"
                        width={328}
                        height={336}
                        className="h-28 w-28 rounded-xl"
                        loading="eager"
                    />
                    <div className="mt-4 flex flex-col gap-y-2 md:mt-0">
                        <p className="text-sm tracking-widest text-muted-foreground uppercase">
                            Fullstack Developer
                        </p>
                        <h1 className="font-apple text-4xl font-bold leading-snug md:text-5xl">
                            Hey, I&apos;m Khen Cahyo.
                        </h1>
                    </div>
                </div>
                {notes[0].summary}
            </section>
            {notes.slice(1).map((note) => (
                <section key={note.id} id={note.id} className="scroll">
                    <h2 className="font-apple text-2xl font-semibold">
                        {note.title}
                    </h2>
                    <div className="mt-4">{note.summary}</div>
                </section>
            ))}
        </div>
    </AppleNotesWindow>
);

export default About;
