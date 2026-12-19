import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import { LeadershipTeam } from "@/components/LeadershipTeam";

const Leadership = () => {
  return (
    <div className="min-h-screen">
      <Seo
        title="Our Team | GO ACADEMIX"
        description="Meet the school owners and operators building GO ACADEMIX, the all-in-one software platform for Healthcare certificate schools."
        path="/team"
      />
      <Header />
      <main className="pt-24">
        <LeadershipTeam />
      </main>
      <Footer />
    </div>
  );
};

export default Leadership;
