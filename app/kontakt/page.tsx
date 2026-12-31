import type { Metadata } from 'next';
import { seo } from '@/lib/seo';
import Crumbs from '@/components/Crumbs';
export const metadata: Metadata = seo({
  title: 'Kontakt',
  description: 'Kontakt z redakcją lecimynawakacje.pl: adres e-mail i dane wydawcy. Napisz w sprawie treści, współpracy lub danych osobowych.',
  path: '/kontakt/',
});
export default function Contact() {
  return (
    <div className="wrap" style={{ maxWidth: 820 }}>
      <Crumbs items={[{ name: 'Kontakt' }]} />
      <section className="section-sm prose">
        <h1>Kontakt</h1>
        <p className="lead" style={{ marginTop: 16 }}>Napisz do nas: <a href="mailto:kontakt@lecimynawakacje.pl">kontakt@lecimynawakacje.pl</a></p>
        <p>Pod tym adresem przyjmujemy uwagi do treści, propozycje współpracy i pytania o dane osobowe.</p>
        <h2>Masz pytanie o rezerwację?</h2>
        <p>Nie sprzedajemy wycieczek i nie mamy dostępu do rezerwacji. W sprawie zmiany terminu, płatności, dokumentów lub reklamacji skontaktuj się z serwisem albo biurem podróży, w którym rezerwujesz wyjazd. Dane kontaktowe znajdziesz w potwierdzeniu rezerwacji.</p>
        <h2>Wydawca</h2>
        <p>Gjafaland ehf.<br />Aðalstræti 24<br />400 Ísafjörður<br />Islandia</p>
      </section>
    </div>
  );
}
