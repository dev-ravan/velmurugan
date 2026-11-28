import Navbar from "@/components/Navbar";
import { Hero, About, Experience, Projects, Skills, Education, Contact, Footer } from "@/components/Sections";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><About /><Experience /><Projects /><Skills /><Education /><Contact />
      </main>
      <Footer />
    </>
  );
}
