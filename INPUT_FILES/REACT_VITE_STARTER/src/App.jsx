import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Menu />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}
