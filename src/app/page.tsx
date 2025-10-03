

import Header from '@/components/Header';
import ProfileCard from '@/components/ProfileCard';
import SkillsList from '@/components/SkillsList';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>
      <Header />
      <ProfileCard />
      <SkillsList />
      <Footer />
    </main>
  );
}
