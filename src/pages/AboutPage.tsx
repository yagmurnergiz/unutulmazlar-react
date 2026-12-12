import Link from "@/lib/Link";
import SiteFooter from "@/components/ui/SiteFooter";
import { useMeta } from "@/lib/useMeta";

export default function AboutPage() {
  useMeta({
    title: "About",
    description: "What UNUTULMAZLAR is, how the archive is researched, how the physical formats are chosen, and how music and images are licensed.",
    canonical: "/about",
  });
  return (
    <>
      <div className="page">
        <h1 className="page-title t-display">About</h1>
        <p className="page-lede">
          UNUTULMAZLAR is an interactive museum of Türkiye&apos;s musical memory: Anadolu rock and arabesk, tango and Turkish classical music, folk and pop, each through one song, the record that carried it, the person who made it and the years around it.
        </p>
        <div className="prose">
          <h2>How to move through it</h2>
          <ul>
            <li>Left and right choose a memory. The records sit on a rail; use the arrow keys, drag, swipe or the arrows at either side.</li>
            <li>Scrolling down enters the record at the centre. It meets its sleeve, is set on the machine that plays it, and the needle drops.</li>
            <li>Scrolling back up plays all of it in reverse and returns you to the rail.</li>
          </ul>

          <h2>The physical record is the time machine</h2>
          <p>
            Each song appears on the medium it first reached listeners on. Long-players turn at 33⅓ on a turntable, seven-inch singles at 45, and the shellac 78 of the early 1930s is played on a portable gramophone of the period. Where the first format of a recording has not been established, a period-typical object stands in and the page says so.
          </p>

          <h2>How the archive is researched</h2>
          <ul>
            <li>Every factual statement is checked against a published source, and the record keeps that source with it.</li>
            <li>Where sources disagree, both are given: Çeşme&apos;s release date, the year Mazi was recorded.</li>
            <li>Release dates are the original ones, not reissue or compilation dates.</li>
            <li>Figures, honours and dates appear only when a source states them. A record without verified figures shows none.</li>
            <li>Statements resting on a secondary source are marked “Pending verification” until a primary source is found. Quotations are published only with a source.</li>
          </ul>

          <h2>Music and lyrics</h2>
          <p>
            Each record plays the recording supplied for it, from the moment the needle drops. Where no recording has been supplied yet, a short synthesised tone study stands in and the player says it is a placeholder. Lyrics are credited but not reproduced without a licence.
          </p>

          <h2>Images</h2>
          <p>
            Sleeves in the archive are our own designs, not the original artwork. Portraits appear only when the photograph is licensed; until then the frame is left empty with a note.
          </p>

          <h2>Credits</h2>
          <p>
            Research, design and development: the UNUTULMAZLAR team. Typefaces: Archivo by Omnibus-Type and Newsreader by Production Type, both under the SIL Open Font License. 3D, audio and sleeves are generated in the browser.
          </p>
          <p>
            <Link href="/archive">Open the archive</Link>
          </p>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
