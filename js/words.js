// Common words per language (lowercase, no punctuation)
const WORDS = {};

// Turkish
WORDS.tr = `
ve bir bu da de için ile çok daha ama gibi olarak kadar sonra şimdi her ne var yok ben sen o biz siz onlar
zaman gün yıl ay hafta saat dakika sabah akşam gece bugün yarın dün hemen artık yine bile hep asla belki
insan çocuk kadın adam anne baba kardeş arkadaş aile ev oda kapı pencere masa sandalye yatak mutfak bahçe
okul ders kitap defter kalem öğretmen öğrenci sınav soru cevap bilgi fikir düşünce dil kelime cümle yazı
şehir köy ülke dünya yol sokak cadde araba otobüs tren uçak gemi deniz göl nehir dağ orman ağaç çiçek
su ateş hava toprak güneş ay yıldız bulut yağmur kar rüzgar sıcak soğuk ılık serin yaz kış bahar güz
iş para fiyat pazar market dükkan ekmek peynir zeytin çay kahve süt şeker tuz yemek meyve elma armut
kırmızı mavi yeşil sarı beyaz siyah mor turuncu pembe kahverengi gri renk ışık karanlık ses müzik şarkı
büyük küçük uzun kısa yeni eski güzel iyi kötü kolay zor hızlı yavaş açık kapalı doğru yanlış önemli
gelmek gitmek yapmak etmek olmak almak vermek bakmak görmek bilmek istemek demek söylemek konuşmak
yazmak okumak dinlemek anlamak sevmek yaşamak çalışmak oturmak kalkmak koşmak yürümek beklemek bulmak
başlamak bitirmek açmak kapatmak düşünmek hatırlamak unutmak denemek öğrenmek öğretmek sormak cevaplamak
geldi gitti yaptı oldu aldı verdi baktı gördü dedi buldu başladı bitti kaldı geçti çıktı girdi
geliyor gidiyor yapıyor oluyor biliyor istiyor düşünüyor çalışıyor bekliyor konuşuyor yazıyor okuyor
burada orada şurada nerede neden nasıl hangi kim kaç ne zaman çünkü eğer fakat ancak yalnız sadece
önce şöyle böyle öyle birlikte beraber karşı arasında üzerinde altında içinde dışında yanında
el ayak baş göz kulak ağız burun yüz saç kalp kol parmak sırt omuz diz vücut sağlık hasta doktor
kedi köpek kuş balık at inek koyun tavuk arı kelebek tavşan kaplumbağa salyangoz aslan kaplan ayı
bilgisayar telefon ekran klavye fare internet program dosya klasör proje kod sayfa resim fotoğraf video
hikaye masal roman şiir haber gazete dergi film oyun spor futbol basketbol yüzme koşu maç takım
sevgi mutluluk üzüntü korku umut hayal rüya merak heyecan sabır cesaret güven dostluk barış özgürlük
kısım parça bütün yarım çeyrek ilk son orta sağ sol ileri geri yukarı aşağı yakın uzak dolu boş
birçok bazı hiç tüm bütün hepsi biraz fazla az pek oldukça gerçekten aslında genellikle bazen sık
soru sorun çözüm yöntem sonuç neden amaç hedef plan karar seçim fırsat şans deneyim başarı hata
`.trim().split(/\s+/);

// English
WORDS.en = `
the be to of and a in that have it for not on with he as you do at this but his by from they we say her she
or an will my one all would there their what so up out if about who get which go me when make can like time
no just him know take people into year your good some could them see other than then now look only come its
over think also back after use two how our work first well way even new want because any these give day most
us great small large long little own old right big high different early young important few public bad same
able last late hard next open free sure easy clear full simple strong short light dark warm cold fresh quick
slow happy quiet ready true real whole best better find tell ask seem feel try leave call keep let begin help
show hear play run move live believe hold bring write sit stand lose pay meet learn change lead watch follow
stop speak read spend grow walk win offer remember love consider appear buy wait serve send build stay fall
reach raise pass sell decide return explain hope develop carry break receive agree support produce eat cover
catch draw choose cause point house world school hand part place case week company system program question
number night home water room mother area money story fact month lot study book eye job word business issue
side kind head service friend father power hour game line end member car city name team minute idea body
face level office door health person art history result morning reason moment air teacher education foot
music market sense plan interest experience effect class field travel window garden river mountain forest
tree flower sea island road street bridge train ship plane color paper letter picture phone computer screen
keyboard mouse file folder page code video photo song dream heart mind voice smile summer winter spring
autumn rain snow wind cloud sun moon star fire earth stone bread cheese apple coffee tea milk sugar salt
dinner lunch breakfast table chair bed kitchen floor wall red blue green yellow white black always never
often sometimes usually maybe still already again soon today tomorrow yesterday here where why every each
both between under above inside outside near far before during without around through cat dog bird fish
horse rabbit fox turtle snail falcon hedgehog cheetah
`.trim().split(/\s+/);
