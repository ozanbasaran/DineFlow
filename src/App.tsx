
import React from 'react';
import { Menu, X, QrCode, ShoppingCart, BarChart3, Package, Users, TrendingUp, ArrowRight, Star, CheckCircle } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = React.useState(false);

  const scrollToContact = () => {
    const contactSection = document.getElementById('iletisim');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFormSubmitted(true);
    // Reset the message after 5 seconds
    setTimeout(() => {
      setIsFormSubmitted(false);
    }, 5000);
  };

  const services = [
    {
      icon: QrCode,
      title: "QR Menü Sistemi",
      description: "Müşterileriniz telefonlarıyla QR kodu okutarak dijital menünüze kolayca erişebilir. Temassız, hızlı ve modern çözüm.",
      features: ["Temassız menü deneyimi", "Anlık menü güncellemeleri", "Çoklu dil desteği", "Mobil uyumlu tasarım"]
    },
    {
      icon: ShoppingCart,
      title: "Online Sipariş Entegrasyonu",
      description: "Restoran POS sisteminizle entegre online sipariş platformu. Siparişleri tek yerden yönetin ve verimliliği artırın.",
      features: ["POS entegrasyonu", "Gerçek zamanlı sipariş takibi", "Ödeme sistemi entegrasyonu", "Müşteri bilgilendirme"]
    },
    {
      icon: BarChart3,
      title: "Detaylı Analiz ve Raporlama",
      description: "Kar-zarar analizi, en çok satan ürünler, menü optimizasyonu ve daha fazlası. Veriye dayalı kararlar alın.",
      features: ["Kar-zarar analizi", "Satış performans raporları", "Menü optimizasyon önerileri", "Müşteri davranış analizi"]
    },
    {
      icon: Package,
      title: "Stok Takip Sistemi",
      description: "Malzeme stoklarınızı gerçek zamanlı takip edin. Stok uyarıları ve otomatik sipariş önerileri ile hiç stokta kalmayın.",
      features: ["Gerçek zamanlı stok takibi", "Otomatik uyarı sistemi", "Tedarikçi yönetimi", "Maliyet optimizasyonu"]
    }
  ];

  const stats = [
    { number: "500+", label: "Mutlu Müşteri" },
    { number: "1M+", label: "İşlenen Sipariş" },
    { number: "99.9%", label: "Sistem Uptime" },
    { number: "24/7", label: "Teknik Destek" }
  ];

  const testimonials = [
    {
      name: "Ahmet Yılmaz",
      role: "Restoran Sahibi",
      content: "QR menü sistemi sayesinde müşteri memnuniyetimiz %40 arttı. Sipariş süremiz yarıya indi.",
      rating: 5
    },
    {
      name: "Fatma Demir",
      role: "Kafe Zinciri Müdürü",
      content: "Stok takip sistemi ile maliyetlerimizi %25 düşürdük. Artık hiç stokta kalmıyoruz.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <QrCode className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">DineFlow</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#anasayfa" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Anasayfa</a>
              <a href="#hizmetler" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Hizmetler</a>
              <a href="#hakkimizda" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Hakkımızda</a>
              <a href="#iletisim" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">İletişim</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={scrollToContact}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Demo Talep Et
              </button>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-2">
              <a href="#anasayfa" className="block py-2 text-gray-700 hover:text-blue-600">Anasayfa</a>
              <a href="#hizmetler" className="block py-2 text-gray-700 hover:text-blue-600">Hizmetler</a>
              <a href="#hakkimizda" className="block py-2 text-gray-700 hover:text-blue-600">Hakkımızda</a>
              <a href="#iletisim" className="block py-2 text-gray-700 hover:text-blue-600">İletişim</a>
              <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg mt-2">
                Demo Talep Et
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="anasayfa" className="pt-16 bg-gradient-to-br from-blue-50 via-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Restoranınızı
                <span className="text-blue-600"> Dijital Çağa</span> Taşıyın
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                QR menü, online sipariş sistemi, detaylı analiz ve stok takibi ile restoranınızın verimliliğini artırın. 
                Türkiye'nin en güvenilir restoran teknoloji çözümü.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={scrollToContact}
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 font-semibold flex items-center justify-center"
                >
                  Ücretsiz Demo Al
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button 
                  onClick={scrollToContact}
                  className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors font-semibold"
                >
                  Daha Fazla Bilgi
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-8 text-white transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <QrCode className="h-16 w-16 mb-4" />
                  <h3 className="text-2xl font-bold mb-2">QR Menü Demo</h3>
                  <p className="text-white/90">Müşterileriniz QR kodu okutarak menünüze anında erişebilir</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="hizmetler" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Hizmetlerimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Restoranınızın ihtiyaç duyduğu tüm teknolojik çözümleri tek platformda sunuyoruz
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <service.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <CheckCircle className="h-5 w-5 text-emerald-500 mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Müşterilerimiz Ne Diyor?
            </h2>
            <p className="text-xl text-gray-600">
              Binlerce restoran sahibinin güvenini kazandık
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-2xl p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="hakkimizda" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
                Neden DineFlow?
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Türkiye'nin restoran sektöründeki dijital dönüşüm lideri olarak, 
                işletmenizin başarısı için en son teknolojileri kullanıyoruz.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Uzman Ekip</h3>
                    <p className="text-gray-600">Restoran sektöründe 10+ yıl deneyimli ekibimiz</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 p-2 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Sürekli Gelişim</h3>
                    <p className="text-gray-600">Müşteri geri bildirimlerine göre sürekli güncellenen sistem</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Garantili Hizmet</h3>
                    <p className="text-gray-600">%99.9 uptime garantisi ve 24/7 teknik destek</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Dijital Dönüşüm Avantajları</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                    <span>%40 daha hızlı sipariş alma</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                    <span>%25 maliyet tasarrufu</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                    <span>%60 artan müşteri memnuniyeti</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                    <span>Gerçek zamanlı işletme analizi</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="iletisim" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              İletişime Geçin
            </h2>
            <p className="text-xl text-gray-600">
              Restoranınız için en uygun çözümü birlikte bulalım
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8">
              {isFormSubmitted ? (
                <div className="text-center py-8">
                  <div className="bg-emerald-100 border border-emerald-400 text-emerald-700 px-6 py-4 rounded-lg mb-4">
                    <CheckCircle className="h-8 w-8 mx-auto mb-2" />
                    <h3 className="text-lg font-semibold mb-2">Mesajınız Alındı!</h3>
                    <p>Ekibimiz sizinle en kısa sürede iletişime geçecektir. Teşekkür ederiz!</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Adınızı ve soyadınızı girin"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">E-posta</label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="E-posta adresinizi girin"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                  <input 
                    type="tel" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Telefon numaranızı girin"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mesaj</label>
                  <textarea 
                    rows={4}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Nasıl yardımcı olabiliriz?"
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Mesaj Gönder
                </button>
              </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <QrCode className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold">DineFlow</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Türkiye'nin en güvenilir restoran teknoloji çözümü. 
                İşletmenizi dijital çağa taşıyoruz.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Hızlı Bağlantılar</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#anasayfa" className="hover:text-white transition-colors">Anasayfa</a></li>
                <li><a href="#hizmetler" className="hover:text-white transition-colors">Hizmetler</a></li>
                <li><a href="#hakkimizda" className="hover:text-white transition-colors">Hakkımızda</a></li>
                <li><a href="#iletisim" className="hover:text-white transition-colors">İletişim</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Hizmetler</h3>
              <ul className="space-y-2 text-gray-400">
                <li>QR Menü Sistemi</li>
                <li>Online Sipariş</li>
                <li>Analiz ve Raporlama</li>
                <li>Stok Takibi</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 DineFlow. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;