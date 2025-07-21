import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Cookie, ShoppingBag, CreditCard, Smartphone } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Cookie className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold text-neutral">EasySnack</h1>
            </div>
            <Button onClick={handleLogin} className="bg-primary hover:bg-primary/90">
              Se connecter
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Snacks sur campus,<br />
            <span className="text-accent">sans faire la queue !</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Commandez vos snacks préférés à distance et récupérez-les directement au distributeur
          </p>
          <Button 
            onClick={handleLogin}
            className="bg-white text-primary px-8 py-4 text-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            <ShoppingBag className="mr-2 h-5 w-5" />
            Commencer à commander
          </Button>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral text-center mb-12">
            Comment ça marche ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-neutral mb-2">1. Commandez</h3>
                <p className="text-gray-600">
                  Choisissez vos snacks préférés depuis l'app et ajoutez-les à votre panier
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-neutral mb-2">2. Payez</h3>
                <p className="text-gray-600">
                  Payez en ligne de façon sécurisée avec votre carte étudiante ou bancaire
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cookie className="h-8 w-8 text-neutral" />
                </div>
                <h3 className="text-xl font-semibold text-neutral mb-2">3. Récupérez</h3>
                <p className="text-gray-600">
                  Scannez le QR code au distributeur et récupérez votre commande !
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Cookie className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">EasySnack</h3>
              </div>
              <p className="text-gray-300">
                La solution de commande de snacks pour les étudiants. Pratique, rapide, sans queue !
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Liens rapides</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Produits</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Campus</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Bâtiment Sciences - Niveau 1</li>
                <li>Distributeur A-3</li>
                <li>Ouvert 24h/24</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-300">
                <li>support@easysnack.fr</li>
                <li>01 23 45 67 89</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 EasySnack. Tous droits réservés. Fait avec ❤️ par l'équipe campus.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
