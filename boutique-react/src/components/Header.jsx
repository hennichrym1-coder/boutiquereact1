export default function Header() {
  return (
    <header className="header">
      <a href="/" className="logo">Ma Boutique</a>

      <nav className="nav">
        <a href="/">Accueil</a>
        <a href="/produits">Produits</a>
        <a href="/panier">Panier</a>
      </nav>
    </header>
  );
}